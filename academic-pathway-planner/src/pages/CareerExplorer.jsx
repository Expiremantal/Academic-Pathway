import { useState, useEffect } from 'react';
import { 
  Grid, Card, CardContent, Typography, Box, Button, Chip, 
  TextField, Slider, Divider, List, ListItem, ListItemText,
  Alert, CircularProgress, Link, Paper, Tooltip, IconButton,
  Accordion, AccordionSummary, AccordionDetails, Badge
} from '@mui/material';
import { 
  Search, School, ExpandMore, Info, Star, 
  StarBorder, FilterList, Sort
} from '@mui/icons-material';
import { Language, LocationOn, CheckCircle } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

const CareerExplorer = () => {
  const [selectedSubjects, setSelectedSubjects] = useState({});
  const [suggestedCareers, setSuggestedCareers] = useState([]);
  const [careerPaths, setCareerPaths] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [filters, setFilters] = useState({
    qualifiedOnly: false,
    highDemand: false,
    publicSector: false,
    privateSector: false
  });

  const navigate = useNavigate();

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Load favorites from localStorage
        const savedFavorites = localStorage.getItem('careerFavorites');
        if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
        
        // Fetch career paths with additional fields
        const careersResponse = await fetch(`${API_URL}/careers`);
        if (!careersResponse.ok) throw new Error('Failed to fetch careers');
        const careersData = await careersResponse.json();
        
        // Fetch universities with their requirements
        const unisResponse = await fetch(`${API_URL}/universities`);
        if (!unisResponse.ok) throw new Error('Failed to fetch universities');
        const unisData = await unisResponse.json();
        
        setCareerPaths(careersData);
        setUniversities(unisData);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Save favorites to localStorage when they change
  useEffect(() => {
    localStorage.setItem('careerFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleSubjectToggle = (subject) => {
    setSelectedSubjects(prev => {
      const newSelection = {...prev};
      if (newSelection[subject]) {
        delete newSelection[subject];
      } else {
        newSelection[subject] = 50; // Default percentage
      }
      return newSelection;
    });
  };

  const handlePercentageChange = (subject, value) => {
    setSelectedSubjects(prev => ({
      ...prev,
      [subject]: value
    }));
  };

  const toggleFavorite = (careerId) => {
    setFavorites(prev => 
      prev.includes(careerId) 
        ? prev.filter(id => id !== careerId) 
        : [...prev, careerId]
    );
  };

  const findSuggestedCareers = () => {
    console.log('Selected Subjects:', selectedSubjects);
    if (Object.keys(selectedSubjects).length === 0) {
      setSuggestedCareers([]);
      return;
    }

    const results = careerPaths
    .map(career => {
      console.log(`Checking career: ${career.name}`);
      console.log('Career requirements:', career.generalRequirements);
      // Skip if no generalRequirements exist
      if (!career.generalRequirements || !Array.isArray(career.generalRequirements)) {
        return null;
      }
        // Check if all required subjects are selected
        const hasAllRequirements = (career.generalRequirements || [])
  .every(req => {
    const selectedSubjectKeys = Object.keys(selectedSubjects);
    return selectedSubjectKeys.some(sel => 
      sel.trim().toLowerCase().includes(req.name.trim().toLowerCase()) || 
      req.name.trim().toLowerCase().includes(sel.trim().toLowerCase())
    );
  });

        if (!hasAllRequirements) return null;

        // Calculate subject scores
        const subjectScores = career.generalRequirements.map(req => {
          const matchedKey = Object.keys(selectedSubjects).find(
            sel => sel.trim().toLowerCase() === req.name.trim().toLowerCase()
          );
          return {
            subject: req.name,
            yourScore: matchedKey ? selectedSubjects[matchedKey] : 0,
            requiredScore: req.minPercentage,
            isMet: matchedKey ? selectedSubjects[matchedKey] >= req.minPercentage : false
          };
        });

        const averagePercentage = subjectScores.reduce(
          (sum, score) => sum + score.yourScore, 0) / subjectScores.length;
        
        const minPercentage = Math.min(
          ...career.generalRequirements.map(r => r.minPercentage)
        );

        // Find universities offering this career
        const careerUniversities = universities
          .filter(uni => uni.programs.some(p => p.career?._id === career._id))
          .map(uni => {
            const program = uni.programs.find(p => p.career?._id === career._id);
            return {
              ...uni,
              programDetails: program,
              isQualified: averagePercentage >= program.minPercentage,
              gap: program.minPercentage - averagePercentage
            };
          });

        return {
          ...career,
          averagePercentage,
          minPercentage,
          subjectScores,
          universities: careerUniversities,
          isQualified: averagePercentage >= minPercentage && 
                      subjectScores.every(score => score.isMet),
          isFavorite: favorites.includes(career._id)
        };
      })
      .filter(Boolean) // Remove null entries
      .filter(career => {
        // Apply filters
        if (filters.qualifiedOnly && !career.isQualified) return false;
        if (filters.highDemand && career.demandLevel !== 'High') return false;
        if (filters.publicSector && career.sector === 'Private') return false;
        if (filters.privateSector && career.sector === 'Public') return false;
        return true;
      })
      .sort((a, b) => {
        // Apply sorting
        switch (sortBy) {
          case 'alphabetical':
            return a.name.localeCompare(b.name);
          case 'demand':
            const demandOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
            return demandOrder[a.demandLevel] - demandOrder[b.demandLevel];
          case 'salary':
            return (b.averageSalary?.experienced || 0) - (a.averageSalary?.experienced || 0);
          case 'favorites':
            return (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0);
          default: // relevance
            return (b.isQualified ? 1 : 0) - (a.isQualified ? 1 : 0) || 
                   b.averagePercentage - a.averagePercentage;
        }
      });
  console.log('Filtered results:', results.filter(Boolean));
  setSuggestedCareers(results.filter(Boolean));
    setSuggestedCareers(results);
  };

  const SubjectCard = ({ subject }) => (
    <Card variant="outlined" sx={{ width: 300 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography>{subject}</Typography>
          <Chip
            label={selectedSubjects[subject] ? "Selected" : "Not Selected"}
            color={selectedSubjects[subject] ? "primary" : "default"}
            onClick={() => handleSubjectToggle(subject)}
          />
        </Box>
        {selectedSubjects[subject] && (
          <>
            <Typography gutterBottom>
              Percentage: {selectedSubjects[subject]}%
            </Typography>
            <Slider
              value={selectedSubjects[subject]}
              onChange={(e, newValue) => handlePercentageChange(subject, newValue)}
              aria-labelledby="continuous-slider"
              min={0}
              max={100}
              valueLabelDisplay="auto"
              sx={{ color: selectedSubjects[subject] >= 60 ? 'success.main' : 
                    selectedSubjects[subject] >= 40 ? 'warning.main' : 'error.main' }}
            />
          </>
        )}
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
        <Typography variant="body1" ml={2}>Loading career information...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ my: 3 }}>
        Failed to load career data: {error}
        <Button onClick={() => window.location.reload()} sx={{ ml: 2 }}>Retry</Button>
      </Alert>
    );
  }

  return (
    <Box sx={{ pb: 7 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 2 }}>
        South African Career Explorer
        <Tooltip title="Select your subjects and percentages to discover suitable career paths">
          <IconButton>
            <Info />
          </IconButton>
        </Tooltip>
      </Typography>
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Select Your Subjects and Enter Your Percentage
          </Typography>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
            {[
              'Mathematics', 'Physics', 'Chemistry', 'Biology',
              'English', 'History', 'Geography', 'Computer Science',
              'Economics', 'Business Studies', 'Art', 'Music'
            ].map(subject => (
              <SubjectCard key={subject} subject={subject} />
            ))}
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button 
              variant="contained" 
              onClick={findSuggestedCareers}
              disabled={Object.keys(selectedSubjects).length === 0}
              sx={{ minWidth: 200 }}
            >
              Find Suitable Careers
            </Button>
            
            <Typography variant="body2" color="text.secondary">
              {Object.keys(selectedSubjects).length} subjects selected
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {suggestedCareers.length > 0 && (
        <>
          <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6">
                {suggestedCareers.length} career paths found
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button 
                  variant="outlined" 
                  startIcon={<FilterList />}
                  onClick={() => setFilters(prev => ({ ...prev, qualifiedOnly: !prev.qualifiedOnly }))}
                  color={filters.qualifiedOnly ? "primary" : "default"}
                >
                  Qualified Only
                </Button>
                
                <Button 
                  variant="outlined" 
                  startIcon={<Sort />}
                  onClick={(e) => {
                    const options = ['relevance', 'alphabetical', 'demand', 'salary', 'favorites'];
                    const currentIndex = options.indexOf(sortBy);
                    setSortBy(options[(currentIndex + 1) % options.length]);
                  }}
                >
                  Sort: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}
                </Button>
              </Box>
            </Box>
            
            <Box sx={{ display: 'flex', gap: 2, mt: 2, flexWrap: 'wrap' }}>
              <Chip
                label="High Demand"
                variant={filters.highDemand ? "filled" : "outlined"}
                color="success"
                onClick={() => setFilters(prev => ({ ...prev, highDemand: !prev.highDemand }))}
                sx={{ mr: 1 }}
              />
              <Chip
                label="Public Sector"
                variant={filters.publicSector ? "filled" : "outlined"}
                onClick={() => setFilters(prev => ({ ...prev, publicSector: !prev.publicSector }))}
              />
              <Chip
                label="Private Sector"
                variant={filters.privateSector ? "filled" : "outlined"}
                onClick={() => setFilters(prev => ({ ...prev, privateSector: !prev.privateSector }))}
              />
            </Box>
          </Paper>

          <Grid container spacing={3}>
            {suggestedCareers.map((career) => (
              <Grid item xs={14} md={8} key={career._id}>
                <Card sx={{ 
                  borderLeft: career.isQualified ? '5px solid green' : '5px solid #ccc',
                  position: 'relative'
                }}>
                  <IconButton
                    sx={{ position: 'absolute', top: 1, right: 8, zIndex: 0 }}
                    onClick={() => toggleFavorite(career._id)}
                  >
                    {career.isFavorite ? (
                      <Star color="primary" />
                    ) : (
                      <StarBorder />
                    )}
                  </IconButton>
                  
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Typography variant="h5" component="div">
                        {career.name}
                        {career.demandLevel === 'High' && (
                          <Tooltip title="High demand career in South Africa">
                            <Chip 
                              label="High Demand" 
                              size="small" 
                              color="success" 
                              sx={{ ml: 2 }} 
                            />
                          </Tooltip>
                        )}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography variant="subtitle1" color="text.secondary">
                          {career.sector}   Sector
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {career.description}
                    </Typography>
                    
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 2,
                      p: 1,
                      backgroundColor: career.isQualified ? 'rgba(0, 200, 0, 0.1)' : 'rgba(200, 0, 0, 0.1)',
                      borderRadius: 1
                    }}>
                      <Typography variant="h6">
                        {career.isQualified ? (
                          <span style={{ color: 'green' }}> Qualified</span>
                        ) : (
                          <span style={{ color: 'red' }}> Below Requirements</span>
                        )}
                      </Typography>
                      
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="body2">
                          <strong>Your average:</strong> {career.averagePercentage.toFixed(1)}%
                        </Typography>
                        <Typography variant="body2">
                          <strong>Required:</strong> {career.minPercentage}%
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Accordion>
                      <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography>Subject Requirements</Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <List dense>
                          {career.subjectScores.map((score, i) => (
                            <ListItem key={i} sx={{ 
                              backgroundColor: score.isMet ? 'rgba(0, 200, 0, 0.05)' : 'rgba(200, 0, 0, 0.05)'
                            }}>
                              <ListItemText
                                primary={`${score.subject}: ${score.yourScore}%`}
                                secondary={`Minimum required: ${score.requiredScore}%`}
                                primaryTypographyProps={{
                                  fontWeight: 500,
                                  color: score.isMet ? 'text.primary' : 'error.main'
                                }}
                              />
                              {score.isMet ? (
                                <Chip label="Met" size="small" color="success" />
                              ) : (
                                <Chip 
                                  label={`Need ${score.requiredScore - score.yourScore}% more`} 
                                  size="small" 
                                  color="error" 
                                />
                              )}
                            </ListItem>
                          ))}
                        </List>
                      </AccordionDetails>
                    </Accordion>
                    
                    <Accordion sx={{ mt: 1 }}>
                      <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography>
                          University Options ({career.universities.length})
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        {career.universities.length > 0 ? (
                          <List dense>
  {career.universities.map((uni, i) => (
    <ListItem 
      key={i} 
      sx={{ 
        backgroundColor: uni.isQualified ? 'rgba(0, 200, 0, 0.05)' : 'rgba(200, 0, 0, 0.05)',
        cursor: 'pointer',
        '&:hover': {
          backgroundColor: uni.isQualified ? 'rgba(0, 200, 0, 0.1)' : 'rgba(200, 0, 0, 0.1)'
        }
      }}
      onClick={() => navigate(`/universities/${uni._id}?program=${uni.programDetails._id}`)}
      secondaryAction={
        <IconButton edge="end" onClick={(e) => {
          e.stopPropagation();
          window.open(uni.website, '_blank');
        }}>
          <Language />
        </IconButton>
      }
    >
      <School 
        color={uni.isQualified ? "primary" : "disabled"} 
        sx={{ mr: 2 }} 
      />
      <ListItemText
        primary={
          <Typography sx={{ fontWeight: 500 }}>
            {uni.name}
            {uni.nsfasApproved && (
              <Chip 
                label="NSFAS" 
                size="small" 
                color="success" 
                sx={{ ml: 1, height: 20 }} 
              />
            )}
          </Typography>
        }
        secondary={
          <>
            <Box component="span" display="block">
              <LocationOn fontSize="inherit" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
              {uni.location}, {uni.province}
            </Box>
            <Box component="span" display="block" sx={{ mt: 0.5 }}>
              <Chip 
                label={`Min ${uni.programDetails.minPercentage}%`} 
                size="small" 
                variant="outlined"
                sx={{ mr: 1 }}
              />
              {uni.isQualified ? (
                <Chip 
                  label="Qualified" 
                  size="small" 
                  color="success"
                  icon={<CheckCircle fontSize="small" />}
                />
              ) : (
                <Chip 
                  label={`Need +${Math.max(0, uni.gap).toFixed(1)}%`} 
                  size="small" 
                  color="error"
                  variant="outlined"
                />
              )}
            </Box>
          </>
        }
      />
    </ListItem>
  ))}
</List>
                        ) : (
                          <Alert severity="warning">
                            No universities found offering this career path
                          </Alert>
                        )}
                      </AccordionDetails>
                    </Accordion>
                    
                    {career.averageSalary && (
                      <Accordion sx={{ mt: 1 }}>
                        <AccordionSummary expandIcon={<ExpandMore />}>
                          <Typography>Estimated Salary Range</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography variant="body2">
                              Entry Level: R{career.averageSalary.entryLevel?.toLocaleString() || 'N/A'}
                            </Typography>
                            <Typography variant="body2">
                              Experienced: R{career.averageSalary.experienced?.toLocaleString() || 'N/A'}
                            </Typography>
                          </Box>
                        </AccordionDetails>
                      </Accordion>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </Box>
  );
};

export default CareerExplorer;