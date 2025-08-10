import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  Avatar, 
  Chip, 
  Divider, 
  Button, 
  useTheme,
  Tabs,
  Tab,
  Paper,
  IconButton
} from '@mui/material';
import { 
  EmojiEvents, 
  School, 
  Work, 
  Star,
  Share,
  PlayCircle,
  LinkedIn,
  Twitter,
  ExpandMore,
  ArrowForward
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const stories = [
  {
    name: "Dr. Thando Mbeki",
    degree: "BSc Medicine (Wits University)",
    current: "Cardiologist, Chris Hani Baragwanath Hospital",
    quote: "My BSc opened doors to specialize in a field I'm passionate about and make a real difference in people's lives every day.",
    avatar: "/avatars/thando.jpg",
    field: "Medicine",
    achievements: [
      "Young Researcher Award 2022",
      "Published 15 peer-reviewed papers",
      "Head of Cardiac Unit at 35"
    ],
    video: "/videos/thando-interview.mp4",
    social: {
      linkedin: "https://linkedin.com/in/thandombeki",
      twitter: "https://twitter.com/drthando"
    },
    tips: [
      "Take anatomy seriously from day one",
      "Shadow doctors in different specialties early",
      "Research experience is as important as grades"
    ]
  },
  {
    name: "Lerato Moloi",
    degree: "BA Communications (University of Johannesburg)",
    current: "Digital Marketing Director, Nando's SA",
    quote: "The critical thinking and communication skills from my BA help me daily in developing campaigns that resonate across cultures.",
    avatar: "/avatars/lerato.jpg",
    field: "Marketing",
    achievements: [
      "Marketer of the Year 2021",
      "Grew digital engagement by 300%",
      "Featured in Forbes Africa 30 Under 30"
    ],
    video: "/videos/lerato-interview.mp4",
    social: {
      linkedin: "https://linkedin.com/in/leratobmoloi",
      twitter: "https://twitter.com/leratomojo"
    },
    tips: [
      "Internships matter more than you think",
      "Build your personal brand alongside your studies",
      "Learn data analysis - it's the future of marketing"
    ]
  },
  {
    name: "Sipho Khumalo",
    degree: "BEng Electrical (University of Cape Town)",
    current: "Renewable Energy Specialist, Eskom",
    quote: "My engineering degree gave me the tools to help solve South Africa's energy challenges in sustainable ways.",
    avatar: "/avatars/sipho.jpg",
    field: "Engineering",
    achievements: [
      "Lead engineer on 3 major solar projects",
      "Developed new grid integration techniques",
      "Recipient of Eskom Innovation Award"
    ],
    video: "/videos/sipho-interview.mp4",
    social: {
      linkedin: "https://linkedin.com/in/siphokhumaloeng",
      twitter: "https://twitter.com/siphokenergy"
    },
    tips: [
      "Master the fundamentals before specializing",
      "Get practical experience through student projects",
      "Stay updated on global energy trends"
    ]
  },
  {
    name: "Nomsa Dlamini",
    degree: "BCom Accounting (University of Pretoria)",
    current: "CFO, MTN South Africa",
    quote: "The structured thinking from my accounting degree helps me see business challenges from multiple perspectives.",
    avatar: "/avatars/nomsa.jpg",
    field: "Finance",
    achievements: [
      "Youngest CFO in JSE Top 40 history",
      "Implemented cost-saving measures saving R120m annually",
      "CA(SA) with honors"
    ],
    video: "/videos/nomsa-interview.mp4",
    social: {
      linkedin: "https://linkedin.com/in/nomsadlamini",
      twitter: "https://twitter.com/nomsacfo"
    },
    tips: [
      "Start your SAICA articles early",
      "Develop both technical and people skills",
      "Understand how business operations connect to finances"
    ]
  }
];

const fields = [
  { label: "All Fields", value: "all" },
  { label: "Medicine & Health", value: "medicine" },
  { label: "Business & Finance", value: "business" },
  { label: "Engineering & Tech", value: "engineering" },
  { label: "Arts & Humanities", value: "arts" }
];

export default function SuccessStories() {
  const theme = useTheme();
  const [tabValue, setTabValue] = useState(0);
  const [expandedStory, setExpandedStory] = useState(null);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const toggleExpandStory = (index) => {
    setExpandedStory(expandedStory === index ? null : index);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1400, mx: 'auto' }}>
      <Typography 
        variant="h3" 
        gutterBottom
        sx={{ 
          fontWeight: 700,
          mb: 3,
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <EmojiEvents sx={{ mr: 2, color: theme.palette.warning.main }} />
        Graduate Success Stories
        <Star sx={{ ml: 2, color: theme.palette.warning.light }} />
      </Typography>

      <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 800 }}>
        Real graduates share how their degrees launched their careers and the lessons they learned along the way
      </Typography>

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
          {fields.map((field, index) => (
            <Tab 
              key={index} 
              label={field.label} 
              sx={{ fontWeight: 600, textTransform: 'none' }}
            />
          ))}
        </Tabs>
      </Paper>

      <Grid container spacing={4}>
        {stories.map((story, index) => (
          <Grid item xs={12} md={6} key={index}>
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <Card sx={{ 
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderLeft: `4px solid ${theme.palette.primary.main}`
              }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                    <Avatar 
                      src={story.avatar} 
                      sx={{ 
                        width: 80, 
                        height: 80, 
                        mr: 3,
                        border: `3px solid ${theme.palette.primary.light}` 
                      }} 
                    />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {story.name}
                      </Typography>
                      <Typography variant="subtitle1" color="primary" sx={{ mb: 1 }}>
                        {story.degree}
                      </Typography>
                      <Chip 
                        label={story.field} 
                        size="small" 
                        sx={{ 
                          bgcolor: theme.palette.background.default,
                          fontWeight: 500
                        }} 
                      />
                    </Box>
                  </Box>

                  <Typography paragraph sx={{ 
                    fontStyle: 'italic', 
                    fontSize: '1.1rem',
                    position: 'relative',
                    pl: 2,
                    '&:before': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      height: '100%',
                      width: 3,
                      bgcolor: theme.palette.primary.light
                    }
                  }}>
                    "{story.quote}"
                  </Typography>

                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    mb: 2,
                    p: 1.5,
                    bgcolor: theme.palette.grey[100],
                    borderRadius: 1
                  }}>
                    <Work sx={{ mr: 1.5, color: theme.palette.primary.main }} />
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {story.current}
                    </Typography>
                  </Box>

                  {expandedStory === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                    >
                      <Divider sx={{ my: 2 }} />

                      <Typography variant="h6" sx={{ mb: 1.5 }}>
                        Notable Achievements
                      </Typography>
                      <Box component="ul" sx={{ 
                        pl: 2, 
                        mb: 3,
                        '& li': {
                          mb: 1,
                          color: theme.palette.text.secondary
                        }
                      }}>
                        {story.achievements.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </Box>

                      <Typography variant="h6" sx={{ mb: 1.5 }}>
                        Career Tips for Students
                      </Typography>
                      <Box component="ul" sx={{ 
                        pl: 2, 
                        mb: 3,
                        '& li': {
                          mb: 1,
                          color: theme.palette.text.secondary
                        }
                      }}>
                        {story.tips.map((tip, i) => (
                          <li key={i}>{tip}</li>
                        ))}
                      </Box>

                      <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<PlayCircle />}
                          component="a"
                          href={story.video}
                          target="_blank"
                        >
                          Watch Interview
                        </Button>
                        <IconButton
                          component="a"
                          href={story.social.linkedin}
                          target="_blank"
                          sx={{ 
                            color: theme.palette.info.main,
                            border: `1px solid ${theme.palette.info.light}`
                          }}
                        >
                          <LinkedIn />
                        </IconButton>
                        <IconButton
                          component="a"
                          href={story.social.twitter}
                          target="_blank"
                          sx={{ 
                            color: theme.palette.info.main,
                            border: `1px solid ${theme.palette.info.light}`
                          }}
                        >
                          <Twitter />
                        </IconButton>
                      </Box>
                    </motion.div>
                  )}

                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Button
                      onClick={() => toggleExpandStory(index)}
                      endIcon={<ExpandMore sx={{ 
                        transform: expandedStory === index ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.3s'
                      }} />}
                      sx={{ fontWeight: 600 }}
                    >
                      {expandedStory === index ? 'Show Less' : 'Read Full Story'}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ 
        textAlign: 'center', 
        mt: 6,
        p: 4,
        bgcolor: theme.palette.primary.light,
        borderRadius: 3
      }}>
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
          Inspired by these stories?
        </Typography>
        <Typography variant="body1" sx={{ mb: 3, maxWidth: 700, mx: 'auto' }}>
          Start planning your own success story with our personalized degree pathway planner
        </Typography>
        <Button
          variant="contained"
          size="large"
          endIcon={<ArrowForward />}
          sx={{
            px: 5,
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            fontSize: '1.1rem'
          }}
        >
          Find Your Ideal Degree
        </Button>
      </Box>
    </Box>
  );
}