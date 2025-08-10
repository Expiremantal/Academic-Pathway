import { useEffect, useState } from 'react';
import { 
  Box, Typography, Card, CardContent, 
  List, ListItem, ListItemText, Divider,
  Chip, Button, Link, Avatar, Grid,
  Accordion, AccordionSummary, AccordionDetails,
  Paper, Stack
} from '@mui/material';
import { 
  Language, ArrowBack,
  ExpandMore, Schedule, Workspaces,
  School, AttachMoney, CalendarToday,
  CheckCircle, Business, Computer,
  Groups, LocationOn, Star
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';

import { useLocation } from 'react-router-dom';


const UniversityDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [university, setUniversity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState('panel1');

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const location = useLocation();
const searchParams = new URLSearchParams(location.search);
const programId = searchParams.get('program');
  
useEffect(() => {
  if (programId) {
    setTimeout(() => {
      const element = document.getElementById(`program-${programId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.style.boxShadow = '0 0 0 3px rgba(25, 118, 210, 0.5)';
        element.style.transition = 'box-shadow 0.3s ease';
        
        setTimeout(() => {
          element.style.boxShadow = 'none';
        }, 2000);
      }
    }, 500);
  }
}, [programId, university]);

  useEffect(() => {
    const fetchUniversity = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/universities/${id}`);
        const data = await response.json();
        setUniversity(data);
      } catch (error) {
        console.error('Error fetching university:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUniversity();
  }, [id]);

  if (loading) return <Typography>Loading...</Typography>;
  if (!university) return <Typography>University not found</Typography>;

  return (
    <Box sx={{ pb: 10, maxWidth: 1200, mx: 'auto', px: 2 }}>
      <Button 
        startIcon={<ArrowBack />} 
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
        variant="outlined"
      >
        Back to Universities
      </Button>

      {/* University Header */}
      <Card sx={{ mb: 4, boxShadow: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            {university.logo && (
              <Avatar 
                src={university.logo} 
                alt={university.name}
                sx={{ width: 80, height: 80, mr: 3 }}
              />
            )}
            <Box>
              <Typography variant="h3" component="h1" sx={{ fontWeight: 600 }}>
                {university.name}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <LocationOn color="action" sx={{ mr: 1 }} />
                <Typography variant="h6" color="text.secondary">
                  {university.location}, {university.province}
                </Typography>
              </Box>
              <Box sx={{ mt: 1, display: 'flex', alignItems: 'center' }}>
                <Language sx={{ mr: 1 }} />
                <Link 
                  href={university.website} 
                  target="_blank"
                  underline="hover"
                  sx={{ fontSize: '1.1rem' }}
                >
                  Official Website
                </Link>
              </Box>
            </Box>
          </Box>
          
          {university.description && (
            <Typography variant="body1" sx={{ mt: 2, fontStyle: 'italic' }}>
              {university.description}
            </Typography>
          )}

          <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            <Chip 
              icon={<School />}
              label={university.type} 
              color="primary"
              variant="outlined"
            />
            <Chip 
              icon={<CheckCircle />}
              label={university.accreditation?.status || 'CHE Accredited'} 
              color={university.accreditation?.status === 'Fully Accredited' ? 'success' : 'warning'}
              variant="outlined"
            />
            <Chip 
              icon={<AttachMoney />}
              label={university.nsfasApproved ? 'NSFAS Approved' : 'No NSFAS'} 
              color={university.nsfasApproved ? 'success' : 'default'}
              variant="outlined"
            />
          </Box>
        </CardContent>
      </Card>

      {/* Programs Section */}
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 500 }}>
        Academic Programs
      </Typography>
      
      <Grid container spacing={3}>
        {university.programs.map((program, index) => (
          <Grid item xs={12} key={index}>
            <Card 
  id={`program-${program._id}`}
  sx={{ 
    boxShadow: 2,
    mb: 3,
    borderLeft: programId === program._id ? '4px solid #1976d2' : 'none',
    transition: 'border-left 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      boxShadow: 4
    }
  }}
  onClick={() => {
    // Update URL without reloading to highlight this program
    window.history.replaceState({}, '', `?program=${program._id}`);
    // Scroll to this program
    const element = document.getElementById(`program-${program._id}`);
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }}
>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <Typography variant="h5" component="h2" sx={{ fontWeight: 550 }}>
                    {program.programName || program.career?.name || 'Unknown Program'}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: { xs: 2, sm: 0 } }}>
                    <Chip 
                      label={`${program.durationYears || 3}-year program`} 
                      icon={<Schedule fontSize="small" />}
                      variant="outlined"
                    />
                    {program.deliveryMode?.map((mode, i) => (
                      <Chip key={i} label={mode} size="small" />
                    ))}
                  </Box>
                </Box>

                {/* Program Description */}
                <Typography variant="body1" sx={{ mt: 2, mb: 3 }}>
                  {program.notes || program.career?.description || 'No description available'}
                </Typography>

                {/* Main Program Details */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  {/* Accreditation */}
                  {program.accreditation && (
                    <Grid item xs={12} sm={6} md={4}>
                      <Paper elevation={0} sx={{ p: 2, border: '1px solid #eee' }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                          <CheckCircle color="primary" sx={{ mr: 1 }} /> Accreditation
                        </Typography>
                        <Typography variant="body2">
                          {program.accreditation.status} {program.accreditation.until && `until ${program.accreditation.until}`}
                        </Typography>
                        {program.accreditation.reviewDate && (
                          <Typography variant="caption" color="text.secondary">
                            Next review: {program.accreditation.reviewDate}
                          </Typography>
                        )}
                      </Paper>
                    </Grid>
                  )}

                  {/* Fees */}
                  {program.fees && (
                    <Grid item xs={12} sm={6} md={4}>
                      <Paper elevation={0} sx={{ p: 2, border: '1px solid #eee' }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                          <AttachMoney color="primary" sx={{ mr: 1 }} /> Fees
                        </Typography>
                        <Typography variant="body2">
                          ZAR {program.fees.localPerYear?.toLocaleString() || 'N/A'} per year
                        </Typography>
                        {program.fees.internationalPerYear && (
                          <Typography variant="body2">
                            International: ZAR {program.fees.internationalPerYear.toLocaleString()}
                          </Typography>
                        )}
                        {program.fees.paymentPlans && (
                          <Chip label="Payment plans available" size="small" sx={{ mt: 1 }} />
                        )}
                      </Paper>
                    </Grid>
                  )}

                  {/* Application Deadlines */}
                  {program.applicationDeadlines && (
                    <Grid item xs={12} sm={6} md={4}>
                      <Paper elevation={0} sx={{ p: 2, border: '1px solid #eee' }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                          <CalendarToday color="primary" sx={{ mr: 1 }} /> Application Deadlines
                        </Typography>
                        <Typography variant="body2">
                          Local: {program.applicationDeadlines.local}
                        </Typography>
                        {program.applicationDeadlines.international && (
                          <Typography variant="body2">
                            International: {program.applicationDeadlines.international}
                          </Typography>
                        )}
                      </Paper>
                    </Grid>
                  )}
                </Grid>

                {/* Requirements Section */}
                <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                      Admission Requirements
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                      <Chip 
                        label={`Minimum Average: ${program.minPercentage}%`}
                        color="primary"
                        variant="outlined"
                      />
                      {program.apsScore && (
                        <Chip 
                          label={`APS Score: ${program.apsScore}`}
                          color="secondary"
                          variant="outlined"
                        />
                      )}
                    </Box>

                    {(program.universitySpecificSubjects || program.career?.generalRequirements) && (
                      <>
                        <Typography variant="subtitle2" gutterBottom sx={{ mt: 1 }}>
                          Required Subjects:
                        </Typography>
                        <List dense>
                          {program.universitySpecificSubjects?.map((subject, i) => (
                            <ListItem key={i} sx={{ py: 0.5 }}>
                              <ListItemText
                                primary={`${subject.name} ${subject.code ? `(${subject.code})` : ''}`}
                                secondary={`Minimum ${subject.minPercentage}%`}
                                primaryTypographyProps={{ fontWeight: 500 }}
                              />
                            </ListItem>
                          ))}
                          {program.career?.generalRequirements?.map((subject, i) => (
                            <ListItem key={`gen-${i}`} sx={{ py: 0.5 }}>
                              <ListItemText
                                primary={`${subject.name}`}
                                secondary={`Minimum ${subject.minPercentage}%`}
                                primaryTypographyProps={{ fontWeight: 500 }}
                              />
                            </ListItem>
                          ))}
                        </List>
                      </>
                    )}

                    {program.additionalRequirements && (
                      <>
                        <Divider sx={{ my: 2 }} />
                        <Typography variant="subtitle2" gutterBottom>
                          Additional Requirements:
                        </Typography>
                        <Typography variant="body2" sx={{ pl: 2 }}>
                          {program.additionalRequirements}
                        </Typography>
                      </>
                    )}
                  </AccordionDetails>
                </Accordion>

                {/* Program Features */}
                <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                      Program Features
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={2}>
                      {/* Specializations */}
                      {program.specializations?.length > 0 && (
                        <Grid item xs={12} sm={6}>
                          <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                            <Business sx={{ mr: 1 }} /> Specializations
                          </Typography>
                          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                            {program.specializations.map((spec, i) => (
                              <Chip key={i} label={spec} size="small" />
                            ))}
                          </Stack>
                        </Grid>
                      )}

                      {/* Scholarships */}
                      {program.scholarships?.length > 0 && (
                        <Grid item xs={12} sm={6}>
                          <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                            <AttachMoney sx={{ mr: 1 }} /> Scholarships
                          </Typography>
                          <List dense>
                            {program.scholarships.map((scholarship, i) => (
                              <ListItem key={i} sx={{ py: 0.5 }}>
                                <ListItemText
                                  primary={scholarship.name}
                                  secondary={`${scholarship.coverage} (${scholarship.requirements})`}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Grid>
                      )}

                      {/* Facilities */}
                      {program.facilities?.length > 0 && (
                        <Grid item xs={12} sm={6}>
                          <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                            <Computer sx={{ mr: 1 }} /> Facilities
                          </Typography>
                          <List dense>
                            {program.facilities.map((facility, i) => (
                              <ListItem key={i} sx={{ py: 0.5 }}>
                                <ListItemText primary={facility} />
                              </ListItem>
                            ))}
                          </List>
                        </Grid>
                      )}

                      {/* Industry Partners */}
                      {program.industryPartners?.length > 0 && (
                        <Grid item xs={12} sm={6}>
                          <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                            <Groups sx={{ mr: 1 }} /> Industry Partners
                          </Typography>
                          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                            {program.industryPartners.map((partner, i) => (
                              <Chip key={i} label={partner} size="small" />
                            ))}
                          </Stack>
                        </Grid>
                      )}
                    </Grid>
                  </AccordionDetails>
                </Accordion>

                {/* Career Paths */}
                <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Workspaces sx={{ mr: 1 }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                        Career Paths
                      </Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    {(program.careerPaths || program.career?.typicalCareerPaths) ? (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {(program.careerPaths || program.career?.typicalCareerPaths).map((path, i) => (
                          <Chip 
                            key={i}
                            label={path}
                            variant="outlined"
                            sx={{ mb: 1 }}
                          />
                        ))}
                      </Box>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        No specific career paths listed for this program
                      </Typography>
                    )}
                  </AccordionDetails>
                </Accordion>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default UniversityDetail;