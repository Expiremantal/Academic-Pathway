// src/pages/pathways/FundingPage.jsx
import { useState, useEffect } from 'react';
import { 
  Box, Typography, Accordion, AccordionSummary, AccordionDetails, 
  List, ListItem, ListItemText, Link, Chip, CircularProgress
} from '@mui/material';
import { ExpandMore, MonetizationOn, Launch } from '@mui/icons-material';

const FundingPage = () => {
  const [categories, setCategories] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBursaries = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/bursaries');
        const data = await response.json();
        
        if (data.success) {
          setCategories(data.data || {});
        } else {
          throw new Error(data.message || 'Failed to fetch bursaries');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBursaries();
  }, []);

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
      <CircularProgress />
    </Box>
  );

  if (error) return (
    <Typography color="error" sx={{ p: 3 }}>
      Error: {error}
    </Typography>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        <MonetizationOn sx={{ verticalAlign: 'middle', mr: 1 }} />
        Bursary Opportunities
      </Typography>

      {Object.keys(categories).length > 0 ? (
        Object.entries(categories).map(([mainCategory, categoryData]) => (
          <Accordion key={mainCategory} defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography sx={{ fontWeight: 600 }}>
                {mainCategory}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              {Object.entries(categoryData.subCategories).map(([subCategory, bursaries]) => (
                <Accordion key={subCategory} sx={{ mb: 2 }}>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography sx={{ fontWeight: 500 }}>
                      {subCategory} ({bursaries.length})
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    {bursaries.map((bursary) => (
                      <Box key={bursary.id} sx={{ mb: 3, p: 2, border: '1px solid #eee', borderRadius: 1 }}>
                        <Typography variant="h6" sx={{ mb: 1 }}>
                          <Link 
                            href={bursary.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            sx={{ display: 'flex', alignItems: 'center' }}
                          >
                            {bursary.name} <Launch sx={{ fontSize: 16, ml: 1 }} />
                          </Link>
                        </Typography>
                        
                        <Typography paragraph sx={{ mb: 2 }}>
                          {bursary.description}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                          <Chip label={`Coverage: ${bursary.coverage}`} size="small" />
                          {bursary.deadline && (
                            <Chip 
                              label={`Deadline: ${new Date(bursary.deadline).toLocaleDateString()}`} 
                              size="small" 
                              color="warning"
                            />
                          )}
                        </Box>

                        <Typography variant="subtitle2">Requirements:</Typography>
                        <List dense>
                          {bursary.requirements.map((req, i) => (
                            <ListItem key={i} sx={{ py: 0 }}>
                              <ListItemText primary={`• ${req}`} />
                            </ListItem>
                          ))}
                        </List>
                      </Box>
                    ))}
                  </AccordionDetails>
                </Accordion>
              ))}
            </AccordionDetails>
          </Accordion>
        ))
      ) : (
        <Typography sx={{ p: 2 }}>No bursaries available</Typography>
      )}
    </Box>
  );
};

export default FundingPage;