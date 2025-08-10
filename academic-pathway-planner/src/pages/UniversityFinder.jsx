import { useState, useEffect } from 'react';
import { 
  Grid, Card, CardContent, Typography, Box, 
  TextField, Button, Chip, Divider, List,
  ListItem, ListItemText, Avatar, Link
} from '@mui/material';
import { Search, School, ArrowForward } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const UniversityFinder = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [universities, setUniversities] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/universities');
        const data = await response.json();
        setUniversities(data);
      } catch (error) {
        console.error('Error fetching universities:', error);
      }
    };
    fetchUniversities();
  }, []);

  const filteredUniversities = universities.filter(uni =>
  uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  uni.programs.some(program =>  // Changed from careers to programs
    program.career?.name.toLowerCase().includes(searchTerm.toLowerCase())
  ));

  return (
    <Box sx={{ pb: 10 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        South African Universities
      </Typography>
      
      <Box sx={{ display: 'flex', mb: 4 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search universities..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            endAdornment: (
              <Button variant="contained" color="primary">
                <Search />
              </Button>
            ),
          }}
        />
      </Box>

      <Grid container spacing={3}>
        {filteredUniversities.map((university) => (
          <Grid xs={12} sm={6} md={4} key={university._id}>
            <Card 
              sx={{ 
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: 3
                }
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  {university.logo && (
                    <Avatar 
                      src={university.logo} 
                      alt={university.name}
                      sx={{ width: 56, height: 56, mr: 2 }}
                    />
                  )}
                  <Typography variant="h6" component="div">
                    {university.name}
                  </Typography>
                </Box>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {university.location}
                </Typography>
                
                <Divider sx={{ my: 2 }} />
                
                <Typography variant="subtitle1" gutterBottom>
                  Offered Programs:
                </Typography>
                
                <List dense>
        {university.programs.slice(0, 3).map((program, index) => (
          <ListItem key={index} disablePadding>
            <ListItemText
              primary={program.programName || program.career?.name || 'Unknown Program'}
              secondary={`Min: ${program.minPercentage}%`}
            />
          </ListItem>
        ))}
        {university.programs.length > 3 && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            +{university.programs.length - 3} more programs
          </Typography>
        )}
      </List>
              </CardContent>
              
              <Box sx={{ p: 2 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate(`/universities/${university._id}`)}
                >
                  View Details
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default UniversityFinder;