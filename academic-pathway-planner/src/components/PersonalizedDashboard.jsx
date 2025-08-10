// src/components/PersonalizedDashboard.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { 
  Box, Typography, Grid, Card, CardContent, 
  Chip, Button, Divider, CircularProgress 
} from '@mui/material';
import { School, Work, TrendingUp, Star } from '@mui/icons-material';

export default function PersonalizedDashboard() {
  const { currentUser } = useAuth();
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      const fetchRecommendations = async () => {
        try {
          // Fetch recommendations based on user's profile
          const response = await fetch(`/api/recommendations/${currentUser.uid}`);
          const data = await response.json();
          setRecommendations(data);
        } catch (error) {
          console.error("Error fetching recommendations:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchRecommendations();
    }
  }, [currentUser]);

  if (loading) return <CircularProgress />;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        <Star sx={{ mr: 1, verticalAlign: 'middle' }} />
        Personalized Recommendations
      </Typography>
      
      {recommendations?.careers?.length > 0 && (
        <>
          <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
            <Work sx={{ mr: 1, verticalAlign: 'middle' }} />
            Recommended Careers
          </Typography>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {recommendations.careers.slice(0, 3).map((career, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6">{career.name}</Typography>
                    <Chip 
                      label={`${career.matchScore}% match`} 
                      color="success" 
                      size="small" 
                      sx={{ mt: 1, mb: 2 }}
                    />
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      {career.description}
                    </Typography>
                    <Button variant="outlined" size="small">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}
      
      {recommendations?.bursaries?.length > 0 && (
        <>
          <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
            <School sx={{ mr: 1, verticalAlign: 'middle' }} />
            Recommended Bursaries
          </Typography>
          <Grid container spacing={3}>
            {recommendations.bursaries.slice(0, 3).map((bursary, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6">{bursary.name}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {bursary.institution}
                    </Typography>
                    <Chip 
                      label={`Closes: ${bursary.deadline}`} 
                      color="warning" 
                      size="small" 
                      sx={{ mt: 1, mb: 2 }}
                    />
                    <Button variant="outlined" size="small">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </Box>
  );
}