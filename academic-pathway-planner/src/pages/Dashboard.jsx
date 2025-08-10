import { Box, Typography, Grid, Card, CardContent, Button, Chip, useTheme, Container } from '@mui/material'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { School, Calculate, Assignment, LibraryBooks, TrendingUp, Quiz } from '@mui/icons-material'
import CareerQuiz from './CareerQuiz'

const Dashboard = () => {
  const theme = useTheme()
  
  const features = [
    {
      title: "Career Explorer",
      description: "Discover careers aligned with your NSC subjects and South Africa's job market",
      icon: <School fontSize="large" />,
      path: "/careers",
      tags: ["NSC", "Occupations", "Bursaries"]
    },
    {
      title: "Requirements Calculator",
      description: "Check if your marks meet entry requirements for tertiary programs",
      icon: <Calculate fontSize="large" />,
      path: "/pathways/calculator",
      tags: ["APS Score", "University Entry", "TVET Colleges"]
    },
    {
      title: "Matric Rewrite Planner",
      description: "Plan your matric rewrite strategy with study resources and exam dates",
      icon: <Assignment fontSize="large" />,
      path: "/rewrites",
      tags: ["June Exams", "November Exams", "Past Papers"]
    },
    {
      title: "SA University Finder",
      description: "Compare programs across all South African universities and TVET colleges",
      icon: <LibraryBooks fontSize="large" />,
      path: "/universities",
      tags: ["NSFAS", "Accommodation", "Applications"]
    },
    {
      title: "Growth Careers",
      description: "See careers with high growth potential in South Africa's economy",
      icon: <TrendingUp fontSize="large" />,
      path: "/growth-careers",
      tags: ["4IR", "Green Economy", "Digital Skills"]
    },
    {
      title: "Career Quiz",
      description: "Take our 5-minute quiz to discover careers matching your personality",
      icon: <Quiz fontSize="large" />,
      path: "/quiz",
      tags: ["Interest Test", "Skills Assessment", "Recommendations"],
      component: <CareerQuiz />
    }
  ]

  return (
    <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 }, py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ 
          textAlign: 'center', 
          mb: 6,
          px: { xs: 0, sm: 2 }
        }}>
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom
            sx={{ 
              fontWeight: 800,
              mb: 2,
              background: 'linear-gradient(135deg, #E74C3C 0%, #3498DB 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: { xs: '2.5rem', sm: '3rem', md: '3.5rem' },
              lineHeight: 1.2
            }}
          >
            South African Learner Portal
          </Typography>
          <Typography 
            variant="h5" 
            color="text.secondary"
            sx={{
              maxWidth: '700px',
              mx: 'auto',
              fontWeight: 400
            }}
          >
            Your pathway from Grade 10 subject choices to career success
          </Typography>
        </Box>
      </motion.div>

      <Grid 
        container 
        spacing={{ xs: 2, sm: 3, md: 4 }}
        sx={{
          justifyContent: 'center',
          mb: 8
        }}
      >
        {features.map((feature, index) => (
          <Grid 
            item 
            xs={12} 
            sm={6} 
            md={4} 
            lg={4} 
            key={index}
            sx={{
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <motion.div
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{
                width: '100%',
                maxWidth: '380px'
              }}
            >
              <Card 
                sx={{ 
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '16px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                  background: theme.palette.background.paper,
                  border: 'none',
                  transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                  '&:hover': {
                    boxShadow: '0 12px 28px rgba(0,0,0,0.12)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <CardContent sx={{ 
                  flexGrow: 1,
                  p: { xs: 2, sm: 3 }
                }}>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    mb: 2.5,
                    color: theme.palette.primary.main
                  }}>
                    <Box sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      bgcolor: theme.palette.primary.light,
                      color: theme.palette.primary.dark,
                      mr: 2
                    }}>
                      {feature.icon}
                    </Box>
                    <Typography 
                      variant="h5" 
                      component="h2" 
                      sx={{ 
                        fontWeight: 700,
                        fontSize: '1.25rem'
                      }}
                    >
                      {feature.title}
                    </Typography>
                  </Box>
                  <Typography 
                    variant="body1" 
                    paragraph 
                    sx={{ 
                      mb: 3,
                      color: theme.palette.text.secondary,
                      fontSize: '0.95rem'
                    }}
                  >
                    {feature.description}
                  </Typography>
                  <Box sx={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: 1,
                    mt: 'auto'
                  }}>
                    {feature.tags.map((tag, i) => (
                      <Chip 
                        key={i}
                        label={tag}
                        size="small"
                        variant="outlined"
                        sx={{ 
                          fontSize: '0.7rem',
                          borderColor: theme.palette.divider,
                          color: theme.palette.text.secondary,
                          bgcolor: theme.palette.background.default,
                          height: '24px'
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
                <Box sx={{ 
                  p: { xs: 2, sm: 3 },
                  pt: 0
                }}>
                  <Button
                    component={Link}
                    to={feature.path}
                    variant="contained"
                    fullWidth
                    sx={{
                      bgcolor: 'primary.main',
                      '&:hover': {
                        bgcolor: 'primary.dark',
                      },
                      py: 1.5,
                      borderRadius: '12px',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      textTransform: 'none',
                      letterSpacing: '0.5px',
                      boxShadow: 'none'
                    }}
                  >
                    Get Started
                  </Button>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Quick Links Section */}
      <Box sx={{ 
        mt: 8,
        textAlign: 'center',
        px: { xs: 0, sm: 2 }
      }}>
        <Typography 
          variant="h4" 
          sx={{ 
            mb: 4, 
            fontWeight: 700,
            color: theme.palette.text.primary
          }}
        >
          Quick Access
        </Typography>
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          flexWrap: 'wrap', 
          gap: 2,
          maxWidth: '800px',
          mx: 'auto'
        }}>
          {[
            { label: "DBE Website", href: "https://www.education.gov.za/" },
            { label: "NSFAS Portal", href: "https://www.nsfas.org.za/" },
            { label: "University Guides", href: "https://www.uj.ac.za/study/faculties/" },
            { label: "Career Help SA", href: "https://www.careerhelp.org.za/" }
          ].map((link, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button 
                variant="outlined" 
                component="a" 
                href={link.href} 
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  borderRadius: '12px',
                  px: 3,
                  py: 1.5,
                  borderWidth: '2px',
                  '&:hover': {
                    borderWidth: '2px'
                  }
                }}
              >
                {link.label}
              </Button>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Container>
  )
}

export default Dashboard