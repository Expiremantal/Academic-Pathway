import { 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  Chip, 
  useTheme, 
  Button, 
  Divider, 
  Tabs,
  Tab,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Link
} from '@mui/material';
import { 
  Assignment, 
  CalendarMonth, 
  Book, 
  School, 
  Quiz, 
  AccessTime, 
  ExpandMore,
  Download,
  Event,
  Schedule,
  NoteAlt,
  Checklist
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import React, { useState } from 'react';

const MatricRewritePlanner = () => {
  const theme = useTheme();
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Exam dates - these would ideally come from a database
  const examDates = {
    june: [
      { subject: "Mathematics", date: "2025-06-05", paper: "Paper 1" },
      { subject: "Physical Sciences", date: "2025-06-07", paper: "Paper 1" },
      { subject: "English Home Language", date: "2025-06-09", paper: "Paper 1" },
      { subject: "Life Sciences", date: "2025-06-12", paper: "Paper 1" },
      { subject: "Mathematics", date: "2025-06-14", paper: "Paper 2" },
      { subject: "Physical Sciences", date: "2025-06-16", paper: "Paper 2" },
    ],
    november: [
      { subject: "Mathematics", date: "2025-10-30", paper: "Paper 1" },
      { subject: "Physical Sciences", date: "2025-11-01", paper: "Paper 1" },
      { subject: "English Home Language", date: "2025-11-03", paper: "Paper 1" },
      { subject: "Life Sciences", date: "2025-11-06", paper: "Paper 1" },
      { subject: "Mathematics", date: "2025-11-08", paper: "Paper 2" },
      { subject: "Physical Sciences", date: "2025-11-10", paper: "Paper 2" },
    ]
  };

  const studyResources = [
    {
      category: "Mathematics",
      resources: [
        { name: "Grade 12 Mathematics Study Guide", type: "PDF", url: "#" },
        { name: "Algebra Revision Workbook", type: "PDF", url: "#" },
        { name: "2022 November Exam Paper", type: "PDF", url: "#" },
        { name: "Trigonometry Video Series", type: "Video", url: "#" }
      ]
    },
    {
      category: "Physical Sciences",
      resources: [
        { name: "Physics Formula Sheet", type: "PDF", url: "#" },
        { name: "Chemistry Reactions Handbook", type: "PDF", url: "#" },
        { name: "2021 June Exam Paper", type: "PDF", url: "#" },
        { name: "Electricity Concepts Explained", type: "Video", url: "#" }
      ]
    }
  ];

  const rewriteOptions = [
    {
      type: "June Exams",
      description: "Rewrite specific subjects in June while continuing with your current studies",
      pros: [
        "Get subjects out of the way earlier",
        "Less pressure than November exams",
        "Can focus on fewer subjects at a time"
      ],
      cons: [
        "Shorter preparation time",
        "May clash with current studies",
        "Limited subject availability"
      ],
      bestFor: "Students who only need to improve 1-2 subjects"
    },
    {
      type: "November Exams",
      description: "Full matric rewrite in November - all subjects",
      pros: [
        "More comprehensive preparation time",
        "All subjects available",
        "No conflict with current studies"
      ],
      cons: [
        "Longer wait for results",
        "More subjects to prepare for simultaneously",
        "Higher pressure as it's your final chance"
      ],
      bestFor: "Students needing to improve multiple subjects or their entire matric"
    }
  ];

  const studyPlan = [
    { week: "1-2", focus: "Diagnostic assessment & planning", tasks: [
      "Identify weak areas through past papers",
      "Create study schedule",
      "Gather all study materials"
    ]},
    { week: "3-5", focus: "Content mastery", tasks: [
      "Work through syllabus systematically",
      "Make summary notes",
      "Practice basic problems"
    ]},
    { week: "6-8", focus: "Exam application", tasks: [
      "Practice past papers under timed conditions",
      "Focus on exam techniques",
      "Join study groups for difficult concepts"
    ]},
    { week: "9-10", focus: "Final revision", tasks: [
      "Intensive past paper practice",
      "Review all summaries",
      "Focus on most challenging topics"
    ]}
  ];

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1200, mx: 'auto' }}>
      {/* Header Section */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography 
          variant="h3" 
          component="h1" 
          gutterBottom
          sx={{ 
            fontWeight: 700,
            mb: 2,
            color: theme.palette.primary.dark,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Assignment fontSize="large" sx={{ mr: 2 }} />
          Matric Rewrite Planner
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Comprehensive strategy to help you succeed in your matric rewrite exams
        </Typography>
      </Box>

      {/* Quick Info Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', borderLeft: `4px solid ${theme.palette.primary.main}` }}>
            <CardContent>
              <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                <CalendarMonth color="primary" sx={{ mr: 1 }} /> Exam Dates
              </Typography>
              <Typography variant="body2">
                View important dates for June and November rewrite exams
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', borderLeft: `4px solid ${theme.palette.secondary.main}` }}>
            <CardContent>
              <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                <Book color="secondary" sx={{ mr: 1 }} /> Study Resources
              </Typography>
              <Typography variant="body2">
                Access past papers, study guides and revision materials
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', borderLeft: `4px solid ${theme.palette.success.main}` }}>
            <CardContent>
              <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                <School color="success" sx={{ mr: 1 }} /> Rewrite Options
              </Typography>
              <Typography variant="body2">
                Compare June vs November rewrite approaches
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', borderLeft: `4px solid ${theme.palette.warning.main}` }}>
            <CardContent>
              <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                <AccessTime color="warning" sx={{ mr: 1 }} /> Study Plan
              </Typography>
              <Typography variant="body2">
                10-week study plan template for effective preparation
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Content Tabs */}
      <Paper sx={{ mb: 4, borderRadius: 2 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: theme.palette.primary.main,
              height: 4
            }
          }}
        >
          <Tab label="Exam Dates" icon={<Event />} iconPosition="start" />
          <Tab label="Study Resources" icon={<NoteAlt />} iconPosition="start" />
          <Tab label="Rewrite Options" icon={<Checklist />} iconPosition="start" />
          <Tab label="Study Plan" icon={<Schedule />} iconPosition="start" />
        </Tabs>
      </Paper>

      {/* Tab Content */}
      <Box sx={{ mb: 6 }}>
        {tabValue === 0 && (
          <Box>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <CalendarMonth sx={{ mr: 1 }} /> 2025 Matric Rewrite Exam Dates
            </Typography>
            <Typography paragraph>
              Plan your study schedule around these official exam dates. Remember to register before the closing dates.
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card sx={{ borderLeft: `4px solid ${theme.palette.primary.main}` }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, color: theme.palette.primary.dark }}>
                      June Examination Series
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      Registration closes: 31 March 2025
                    </Typography>
                    <List dense>
                      {examDates.june.map((exam, index) => (
                        <ListItem key={index} divider>
                          <ListItemIcon>
                            <Quiz color="primary" />
                          </ListItemIcon>
                          <ListItemText
                            primary={`${exam.subject} - ${exam.paper}`}
                            secondary={new Date(exam.date).toLocaleDateString('en-ZA', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ borderLeft: `4px solid ${theme.palette.secondary.main}` }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, color: theme.palette.secondary.dark }}>
                      November Examination Series
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      Registration closes: 31 August 2025
                    </Typography>
                    <List dense>
                      {examDates.november.map((exam, index) => (
                        <ListItem key={index} divider>
                          <ListItemIcon>
                            <Quiz color="secondary" />
                          </ListItemIcon>
                          <ListItemText
                            primary={`${exam.subject} - ${exam.paper}`}
                            secondary={new Date(exam.date).toLocaleDateString('en-ZA', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Box sx={{ mt: 3, p: 3, bgcolor: theme.palette.warning.light, borderRadius: 2 }}>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                <strong>Important:</strong> Dates are subject to change by the Department of Basic Education. 
                Always verify dates with your examination center before finalizing your study plan.
              </Typography>
            </Box>
          </Box>
        )}

        {tabValue === 1 && (
          <Box>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <Book sx={{ mr: 1 }} /> Study Resources
            </Typography>
            <Typography paragraph>
              Access high-quality study materials to help you prepare effectively for your rewrite exams.
            </Typography>

            {studyResources.map((subject, index) => (
              <Accordion key={index} defaultExpanded={index === 0} sx={{ mb: 2 }}>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">{subject.category}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <List>
                    {subject.resources.map((resource, resIndex) => (
                      <ListItem key={resIndex} divider>
                        <ListItemIcon>
                          {resource.type === "PDF" ? <Download /> : <Quiz />}
                        </ListItemIcon>
                        <ListItemText
                          primary={resource.name}
                          secondary={resource.type}
                        />
                        <Button 
                          variant="outlined" 
                          size="small" 
                          component="a" 
                          href={resource.url}
                          sx={{ ml: 2 }}
                        >
                          Download
                        </Button>
                      </ListItem>
                    ))}
                  </List>
                </AccordionDetails>
              </Accordion>
            ))}

            <Box sx={{ mt: 3, p: 3, bgcolor: theme.palette.info.light, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                Additional Resources
              </Typography>
              <Typography paragraph>
                For more resources, visit the <Link href="https://www.education.gov.za" target="_blank">Department of Basic Education</Link> website or your provincial education department portal.
              </Typography>
              <Button 
                variant="contained" 
                color="info" 
                href="https://www.education.gov.za" 
                target="_blank"
                startIcon={<School />}
              >
                DBE Resources
              </Button>
            </Box>
          </Box>
        )}

        {tabValue === 2 && (
          <Box>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <Checklist sx={{ mr: 1 }} /> Rewrite Options
            </Typography>
            <Typography paragraph>
              Understand the differences between June and November rewrite options to choose what works best for you.
            </Typography>

            <Grid container spacing={3}>
              {rewriteOptions.map((option, index) => (
                <Grid item xs={12} md={6} key={index}>
                  <Card sx={{ 
                    height: '100%',
                    borderLeft: `4px solid ${
                      index === 0 ? theme.palette.primary.main : theme.palette.secondary.main
                    }`
                  }}>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 2 }}>
                        {option.type}
                      </Typography>
                      <Typography paragraph>
                        {option.description}
                      </Typography>

                      <Typography variant="subtitle2" sx={{ mt: 2, fontWeight: 600 }}>
                        Advantages:
                      </Typography>
                      <List dense>
                        {option.pros.map((pro, i) => (
                          <ListItem key={i} sx={{ py: 0 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <Box sx={{ 
                                width: 8, 
                                height: 8, 
                                bgcolor: 'success.main', 
                                borderRadius: '50%' 
                              }} />
                            </ListItemIcon>
                            <ListItemText primary={pro} />
                          </ListItem>
                        ))}
                      </List>

                      <Typography variant="subtitle2" sx={{ mt: 1, fontWeight: 600 }}>
                        Disadvantages:
                      </Typography>
                      <List dense>
                        {option.cons.map((con, i) => (
                          <ListItem key={i} sx={{ py: 0 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <Box sx={{ 
                                width: 8, 
                                height: 8, 
                                bgcolor: 'error.main', 
                                borderRadius: '50%' 
                              }} />
                            </ListItemIcon>
                            <ListItemText primary={con} />
                          </ListItem>
                        ))}
                      </List>

                      <Box sx={{ 
                        mt: 2, 
                        p: 2, 
                        bgcolor: theme.palette.grey[100], 
                        borderRadius: 1
                      }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Best for:
                        </Typography>
                        <Typography>{option.bestFor}</Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ mt: 3, p: 3, bgcolor: theme.palette.success.light, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                Need Help Deciding?
              </Typography>
              <Typography paragraph sx={{ mb: 2 }}>
                Take our quick quiz to determine which rewrite option suits your situation best.
              </Typography>
              <Button 
                variant="contained" 
                color="success" 
                component={RouterLink} 
                to="/rewrite-quiz"
                startIcon={<Quiz />}
              >
                Take Rewrite Quiz
              </Button>
            </Box>
          </Box>
        )}

        {tabValue === 3 && (
          <Box>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <Schedule sx={{ mr: 1 }} /> 10-Week Study Plan
            </Typography>
            <Typography paragraph>
              A structured approach to help you cover all necessary material before your exams.
            </Typography>

            <Grid container spacing={3}>
              {studyPlan.map((week, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card sx={{ height: '100%' }}>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 1 }}>
                        Week {week.week}
                      </Typography>
                      <Typography variant="subtitle2" color="primary" sx={{ mb: 2 }}>
                        Focus: {week.focus}
                      </Typography>
                      <List dense>
                        {week.tasks.map((task, i) => (
                          <ListItem key={i} sx={{ py: 0, pl: 0 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <Box sx={{ 
                                width: 6, 
                                height: 6, 
                                bgcolor: 'primary.main', 
                                borderRadius: '50%' 
                              }} />
                            </ListItemIcon>
                            <ListItemText primary={task} />
                          </ListItem>
                        ))}
                      </List>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom>
                Study Tips
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Paper sx={{ p: 2, bgcolor: theme.palette.grey[50] }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Effective Study Techniques
                    </Typography>
                    <List dense>
                      <ListItem sx={{ py: 0 }}>
                        <ListItemText primary="• Active recall: Test yourself regularly" />
                      </ListItem>
                      <ListItem sx={{ py: 0 }}>
                        <ListItemText primary="• Spaced repetition: Review material over increasing intervals" />
                      </ListItem>
                      <ListItem sx={{ py: 0 }}>
                        <ListItemText primary="• Pomodoro technique: 25-minute focused sessions" />
                      </ListItem>
                    </List>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Paper sx={{ p: 2, bgcolor: theme.palette.grey[50] }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Exam Preparation
                    </Typography>
                    <List dense>
                      <ListItem sx={{ py: 0 }}>
                        <ListItemText primary="• Practice with timed past papers" />
                      </ListItem>
                      <ListItem sx={{ py: 0 }}>
                        <ListItemText primary="• Learn mark allocation patterns" />
                      </ListItem>
                      <ListItem sx={{ py: 0 }}>
                        <ListItemText primary="• Understand command words in questions" />
                      </ListItem>
                    </List>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          </Box>
        )}
      </Box>

      {/* Final CTA */}
      <Box sx={{ 
        textAlign: 'center', 
        mt: 4,
        p: 4,
        bgcolor: theme.palette.primary.light,
        borderRadius: 3
      }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
          Ready to Start Your Rewrite Journey?
        </Typography>
        <Typography paragraph sx={{ maxWidth: 700, mx: 'auto' }}>
          Download our complete rewrite planner package with customizable templates, 
          study schedules, and resource lists.
        </Typography>
        <Button 
          variant="contained" 
          size="large" 
          startIcon={<Download />}
          sx={{ 
            px: 4,
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600
          }}
        >
          Download Full Planner
        </Button>
      </Box>
    </Box>
  );
};

export default MatricRewritePlanner;