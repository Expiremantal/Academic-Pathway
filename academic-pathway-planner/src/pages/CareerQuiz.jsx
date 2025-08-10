import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Stepper,
  Step,
  StepLabel,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Paper,
  Chip,
  Divider,
  CircularProgress,
  useTheme
} from '@mui/material';
import { 
  Quiz, 
  School, 
  Psychology, 
  Science, 
  Computer, 
  DesignServices,
  Share
} from '@mui/icons-material';

const CareerQuiz = () => {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const questions = [
    {
      id: 1,
      question: "Which of these activities do you enjoy most?",
      options: [
        { value: "science", label: "Conducting experiments or solving complex problems", icon: <Science /> },
        { value: "technology", label: "Working with computers or building tech solutions", icon: <Computer /> },
        { value: "creative", label: "Designing or creating artistic works", icon: <DesignServices /> },
        { value: "helping", label: "Assisting or teaching others", icon: <Psychology /> }
      ]
    },
    {
      id: 2,
      question: "What type of work environment do you prefer?",
      options: [
        { value: "lab", label: "Laboratory or research facility" },
        { value: "office", label: "Corporate office setting" },
        { value: "flexible", label: "Remote or flexible location" },
        { value: "field", label: "Outdoor or hands-on environment" }
      ]
    },
    {
      id: 3,
      question: "What subjects did you enjoy in school?",
      options: [
        { value: "math_science", label: "Math and Science" },
        { value: "tech", label: "Computer and Technology" },
        { value: "arts", label: "Arts and Design" },
        { value: "social", label: "Social Sciences" }
      ]
    },
    {
      id: 4,
      question: "How do you approach problem-solving?",
      options: [
        { value: "analytical", label: "Systematic and logical approach" },
        { value: "technical", label: "Find a technological solution" },
        { value: "innovative", label: "Creative and out-of-the-box thinking" },
        { value: "collaborative", label: "Discuss with others to find solutions" }
      ]
    },
    {
      id: 5,
      question: "Which skills do you feel most confident about?",
      options: [
        { value: "analytical", label: "Analytical and logical thinking" },
        { value: "technical", label: "Technical and computer skills" },
        { value: "communication", label: "Communication and interpersonal skills" },
        { value: "creative", label: "Creative problem solving" }
      ]
    }
  ];

  const careerMatches = {
    science: [
      { name: "Biomedical Scientist", match: 92 },
      { name: "Chemical Engineer", match: 88 },
      { name: "Environmental Scientist", match: 85 }
    ],
    technology: [
      { name: "Software Developer", match: 95 },
      { name: "Data Scientist", match: 90 },
      { name: "Cybersecurity Analyst", match: 87 }
    ],
    creative: [
      { name: "Graphic Designer", match: 93 },
      { name: "Architect", match: 85 },
      { name: "Creative Director", match: 82 }
    ],
    helping: [
      { name: "Teacher", match: 94 },
      { name: "Psychologist", match: 89 },
      { name: "Social Worker", match: 86 }
    ],
    lab: [
      { name: "Research Scientist", match: 91 },
      { name: "Lab Technician", match: 87 },
      { name: "Pharmacologist", match: 84 }
    ],
    office: [
      { name: "Business Analyst", match: 90 },
      { name: "Human Resources Manager", match: 85 },
      { name: "Accountant", match: 83 }
    ],
    field: [
      { name: "Geologist", match: 89 },
      { name: "Agricultural Scientist", match: 86 },
      { name: "Wildlife Biologist", match: 82 }
    ],
    analytical: [
      { name: "Financial Analyst", match: 93 },
      { name: "Operations Research Analyst", match: 88 },
      { name: "Statistician", match: 85 }
    ],
    technical: [
      { name: "IT Specialist", match: 94 },
      { name: "Systems Engineer", match: 89 },
      { name: "Network Administrator", match: 86 }
    ]
  };

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleAnswer = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const calculateResults = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Count occurrences of each answer value
      const answerCounts = {};
      Object.values(answers).forEach(answer => {
        answerCounts[answer] = (answerCounts[answer] || 0) + 1;
      });

      // Convert counts to percentages
      const totalAnswers = Object.values(answers).length;
      const answerPercentages = {};
      Object.keys(answerCounts).forEach(key => {
        answerPercentages[key] = Math.round((answerCounts[key] / totalAnswers) * 100);
      });

      // Get all possible careers with their match scores
      const allCareers = [];
      Object.keys(answerPercentages).forEach(category => {
        if (careerMatches[category]) {
          careerMatches[category].forEach(career => {
            const existingIndex = allCareers.findIndex(c => c.name === career.name);
            if (existingIndex >= 0) {
              // Average the match scores if the career appears in multiple categories
              allCareers[existingIndex].match = Math.round(
                (allCareers[existingIndex].match + career.match) / 2
              );
            } else {
              allCareers.push({...career});
            }
          });
        }
      });

      // Sort by highest match
      allCareers.sort((a, b) => b.match - a.match);

      // Get top 3 results
      const topResults = allCareers.slice(0, 3);
      
      setResult(topResults.length > 0 ? topResults : careerMatches.science);
      setLoading(false);
    }, 1500);
  };

  const resetQuiz = () => {
    setActiveStep(0);
    setAnswers({});
    setResult(null);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Career Quiz Results',
        text: `Check out my career matches: ${result.map(r => r.name).join(', ')}`,
        url: window.location.href
      }).catch(err => {
        console.log('Error sharing:', err);
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      alert(`Share your results: ${result.map(r => `${r.name} (${r.match}% match)`).join('\n')}`);
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Quiz fontSize="large" color="primary" sx={{ mr: 2 }} />
          <Typography variant="h4" component="h1">
            Career Match Quiz
          </Typography>
        </Box>
        
        <Typography paragraph>
          Take our 5-minute quiz to discover careers that align with your interests and skills.
          Answer honestly for the most accurate results!
        </Typography>

        {!result ? (
          <>
            <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
              {questions.map((q) => (
                <Step key={q.id}>
                  <StepLabel>Question {q.id}</StepLabel>
                </Step>
              ))}
            </Stepper>

            <Divider sx={{ mb: 4 }} />

            {activeStep < questions.length ? (
              <FormControl component="fieldset" sx={{ width: '100%' }}>
                <FormLabel component="legend" sx={{ mb: 2, fontWeight: 600 }}>
                  {questions[activeStep].question}
                </FormLabel>
                <RadioGroup
                  value={answers[questions[activeStep].id] || ''}
                  onChange={(e) => handleAnswer(questions[activeStep].id, e.target.value)}
                >
                  {questions[activeStep].options.map((option) => (
                    <Paper 
                      key={option.value} 
                      elevation={1} 
                      sx={{ 
                        p: 2, 
                        mb: 2,
                        border: answers[questions[activeStep].id] === option.value ? 
                          `2px solid ${theme.palette.primary.main}` : 
                          '1px solid #e0e0e0',
                        '&:hover': {
                          borderColor: theme.palette.primary.light
                        }
                      }}
                    >
                      <FormControlLabel
                        value={option.value}
                        control={<Radio />}
                        label={
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            {option.icon && <Box sx={{ mr: 1 }}>{option.icon}</Box>}
                            {option.label}
                          </Box>
                        }
                        sx={{ width: '100%', m: 0 }}
                      />
                    </Paper>
                  ))}
                </RadioGroup>
              </FormControl>
            ) : (
              <Box sx={{ textAlign: 'center', p: 4 }}>
                <Typography variant="h6" gutterBottom>
                  Ready to see your results?
                </Typography>
                <Typography paragraph>
                  Based on your answers, we'll match you with careers that fit your profile.
                </Typography>
                <Button 
                  variant="contained" 
                  size="large"
                  onClick={calculateResults}
                  disabled={Object.keys(answers).length < questions.length}
                  startIcon={loading ? <CircularProgress size={20} /> : null}
                >
                  {loading ? 'Calculating...' : 'Calculate My Matches'}
                </Button>
              </Box>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
              >
                Back
              </Button>
              {activeStep < questions.length && (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  disabled={!answers[questions[activeStep].id]}
                >
                  {activeStep === questions.length - 1 ? 'Finish' : 'Next'}
                </Button>
              )}
            </Box>
          </>
        ) : (
          <Box>
            <Typography variant="h5" gutterBottom>
              Your Career Matches
            </Typography>
            <Typography paragraph>
              Based on your answers, here are careers that align with your interests and skills:
            </Typography>
            
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
                <CircularProgress />
              </Box>
            ) : (
              <>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 3 }}>
                  {result.map((career, index) => (
                    <Paper 
                      key={career.name} 
                      elevation={2} 
                      sx={{ 
                        p: 3,
                        borderLeft: `4px solid ${theme.palette.primary.main}`,
                        position: 'relative'
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="h6" component="h3">
                          {career.name}
                        </Typography>
                        <Chip 
                          label={`${career.match}% Match`} 
                          color={
                            career.match > 90 ? 'success' : 
                            career.match > 80 ? 'primary' : 'secondary'
                          }
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        Suggested degrees: 
                        {career.name.includes("Scientist") ? " BSc in relevant science field" : 
                         career.name.includes("Developer") ? " BSc in Computer Science" : 
                         career.name.includes("Designer") ? " BFA in Design" : " Bachelor's in relevant field"}
                      </Typography>
                      <Button 
                        variant="outlined" 
                        size="small" 
                        sx={{ mt: 2 }}
                        startIcon={<School />}
                      >
                        View Degree Programs
                      </Button>
                    </Paper>
                  ))}
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Button 
                    variant="contained" 
                    onClick={resetQuiz}
                    sx={{ mr: 2 }}
                  >
                    Retake Quiz
                  </Button>
                  <Button 
                    variant="outlined"
                    startIcon={<Share />}
                    onClick={handleShare}
                  >
                    Share Results
                  </Button>
                </Box>
              </>
            )}
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default CareerQuiz;