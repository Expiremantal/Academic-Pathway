import { Box, Typography, Grid, Card, CardContent, Chip, useTheme, Button, Divider, Tooltip } from '@mui/material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Public,
  Code,
  Engineering,
  Spa,
  School,
  Work,
  BarChart,
  Lightbulb,
  Share,
  ArrowForward
} from '@mui/icons-material';

const growthSectors = [
  {
    title: "Digital & Tech Careers",
    description: "South Africa's tech sector is growing at 4.5% annually, with over 50,000 job openings projected by 2025. These careers offer competitive salaries and remote work opportunities.",
    icon: <Code fontSize="large" />,
    careers: [
      { name: "Software Developer", salary: "R480k-R950k", demand: "Very High" },
      { name: "Data Scientist", salary: "R550k-R1.1m", demand: "High" },
      { name: "Cybersecurity Analyst", salary: "R520k-R980k", demand: "Critical" },
      { name: "AI Specialist", salary: "R600k-R1.2m", demand: "Emerging" }
    ],
    tags: ["4IR", "Remote Work", "High Growth"],
    insights: [
      "Coding bootcamps can provide entry pathways without degrees",
      "Specializations in cloud computing are particularly valuable",
      "Johannesburg and Cape Town are major tech hubs"
    ],
    resources: [
      { name: "SA Tech Careers Report 2023", url: "#" },
      { name: "Free Coding Resources", url: "#" }
    ]
  },
  {
    title: "Green Economy",
    description: "With South Africa's commitment to renewable energy and COP26 targets, green jobs are expected to grow by 30% in the next decade across energy, construction, and manufacturing sectors.",
    icon: <Spa fontSize="large" />,
    careers: [
      { name: "Solar Technician", salary: "R220k-R450k", demand: "Growing" },
      { name: "Environmental Engineer", salary: "R400k-R750k", demand: "Steady" },
      { name: "Sustainability Consultant", salary: "R350k-R680k", demand: "Increasing" },
      { name: "Circular Economy Specialist", salary: "R300k-R600k", demand: "Emerging" }
    ],
    tags: ["Renewables", "ESG", "Future Skills"],
    insights: [
      "Government's Just Energy Transition plan creating thousands of jobs",
      "Specialized training programs available through SETAs",
      "Strong growth in Western Cape and Northern Cape renewable projects"
    ],
    resources: [
      { name: "Green Careers Handbook", url: "#" },
      { name: "REI4P Training Programs", url: "#" }
    ]
  },
  {
    title: "Healthcare Innovations",
    description: "Post-pandemic healthcare transformation is driving demand for tech-integrated medical roles, with particular growth in telemedicine and biomedical fields across both public and private sectors.",
    icon: <Engineering fontSize="large" />,
    careers: [
      { name: "Biomedical Engineer", salary: "R380k-R720k", demand: "High" },
      { name: "Telemedicine Specialist", salary: "R420k-R800k", demand: "Rapid Growth" },
      { name: "Genetic Counselor", salary: "R350k-R650k", demand: "Niche" },
      { name: "Health Informatics Specialist", salary: "R450k-R850k", demand: "Increasing" }
    ],
    tags: ["Aging Population", "Tech-Health", "Post-Pandemic"],
    insights: [
      "NHI implementation will create new healthcare roles",
      "Combination of medical and technical skills highly valued",
      "Major hospitals investing in digital health infrastructure"
    ],
    resources: [
      { name: "HPCSA Career Guidelines", url: "#" },
      { name: "Digital Health Courses", url: "#" }
    ]
  },
  {
    title: "African Infrastructure",
    description: "The African Continental Free Trade Area (AfCFTA) and major infrastructure projects are creating demand for professionals with pan-African expertise in urban development and smart technologies.",
    icon: <Public fontSize="large" />,
    careers: [
      { name: "Urban Planner", salary: "R350k-R650k", demand: "Steady" },
      { name: "Civil Engineer", salary: "R400k-R850k", demand: "High" },
      { name: "Smart City Specialist", salary: "R450k-R900k", demand: "Emerging" },
      { name: "Transportation Engineer", salary: "R380k-R750k", demand: "Growing" }
    ],
    tags: ["NEPAD", "AFCFTA", "Urbanization"],
    insights: [
      "Major projects like Durban-Free State-Gauteng corridor creating jobs",
      "French/German language skills provide advantage in international projects",
      "GIS and BIM skills increasingly required"
    ],
    resources: [
      { name: "Infrastructure SA Opportunities", url: "#" },
      { name: "AfCFTA Business Guide", url: "#" }
    ]
  }
];

const GrowthCareersPage = () => {
  const theme = useTheme();

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1400, mx: 'auto' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom
            sx={{ 
              fontWeight: 700,
              mb: 2,
              background: 'linear-gradient(135deg, #1ABC9C 0%, #3498DB 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            South Africa's High-Growth Careers
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
            Explore future-proof careers aligned with national development goals and global trends
          </Typography>
        </Box>
      </motion.div>

      <Box sx={{ bgcolor: theme.palette.background.paper, p: 3, borderRadius: 3, mb: 4, boxShadow: 1 }}>
        <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <BarChart color="primary" sx={{ mr: 1 }} /> Key Growth Indicators
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <TrendingUp color="success" sx={{ mr: 1 }} />
              <Typography>4.5% annual tech sector growth</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Work color="info" sx={{ mr: 1 }} />
              <Typography>300k+ green jobs by 2030</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <School color="secondary" sx={{ mr: 1 }} />
              <Typography>60% require vocational training</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Lightbulb color="warning" sx={{ mr: 1 }} />
              <Typography>R12bn invested in digital skills</Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Grid container spacing={4} sx={{ mb: 6 }}>
        {growthSectors.map((sector, index) => (
          <Grid item xs={12} sm={6} lg={3} key={index}>
            <motion.div
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card 
                sx={{ 
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 3,
                  boxShadow: theme.shadows[4],
                  background: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: theme.shadows[8],
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    mb: 2,
                    color: theme.palette.primary.main
                  }}>
                    <Box sx={{
                      bgcolor: theme.palette.primary.light,
                      p: 1.5,
                      borderRadius: '12px',
                      mr: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {sector.icon}
                    </Box>
                    <Typography 
                      variant="h5" 
                      component="h2" 
                      sx={{ fontWeight: 600 }}
                    >
                      {sector.title}
                    </Typography>
                  </Box>
                  <Typography variant="body1" paragraph sx={{ mb: 2 }}>
                    {sector.description}
                  </Typography>
                  
                  <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                    <Work sx={{ mr: 1, fontSize: 20 }} /> Top Careers:
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    {sector.careers.map((career, i) => (
                      <Tooltip 
                        key={i} 
                        title={`Avg salary: ${career.salary} | Demand: ${career.demand}`} 
                        arrow
                      >
                        <Chip 
                          label={career.name}
                          size="small"
                          sx={{ 
                            mr: 1,
                            mb: 1,
                            bgcolor: theme.palette.background.default,
                            fontWeight: 500,
                            '&:hover': {
                              bgcolor: theme.palette.action.hover
                            }
                          }}
                        />
                      </Tooltip>
                    ))}
                  </Box>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                    <Lightbulb sx={{ mr: 1, fontSize: 20 }} /> Key Insights:
                  </Typography>
                  <Box component="ul" sx={{ 
                    pl: 2, 
                    mb: 2,
                    '& li': {
                      fontSize: '0.875rem',
                      mb: 1,
                      color: theme.palette.text.secondary
                    }
                  }}>
                    {sector.insights.map((insight, i) => (
                      <li key={i}>{insight}</li>
                    ))}
                  </Box>
                  
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    {sector.tags.map((tag, i) => (
                      <Chip 
                        key={i}
                        label={tag}
                        size="small"
                        variant="outlined"
                        sx={{ 
                          fontSize: '0.7rem',
                          borderColor: theme.palette.primary.light,
                          color: theme.palette.primary.dark
                        }}
                      />
                    ))}
                  </Box>
                  
                  <Button
                    component={Link}
                    to={`/career-path/${sector.title.toLowerCase().replace(/ /g, '-')}`}
                    variant="outlined"
                    size="small"
                    endIcon={<ArrowForward />}
                    sx={{ mt: 1 }}
                  >
                    Explore Pathways
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid item xs={12} md={6}>
          <Box sx={{ 
            bgcolor: theme.palette.primary.light,
            p: 4,
            borderRadius: 3,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
              Need help choosing subjects for these careers?
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Our interactive calculator helps you match your current subjects with potential career paths and identifies any gaps you might need to address.
            </Typography>
            <Button
              component={Link}
              to="/pathways/calculator"
              variant="contained"
              size="large"
              sx={{
                bgcolor: 'primary.dark',
                '&:hover': { bgcolor: 'primary.main' },
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontWeight: 600,
                alignSelf: 'flex-start'
              }}
              endIcon={<ArrowForward />}
            >
              Try Our Requirements Calculator
            </Button>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box sx={{ 
            bgcolor: theme.palette.secondary.light,
            p: 4,
            borderRadius: 3,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
              Explore Learning Resources
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Access free and affordable courses, bursary opportunities, and skills development programs tailored to high-growth careers.
            </Typography>
            <Button
              component={Link}
              to="/resources"
              variant="contained"
              color="secondary"
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontWeight: 600,
                alignSelf: 'flex-start'
              }}
              endIcon={<ArrowForward />}
            >
              View Learning Resources
            </Button>
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Button
          variant="outlined"
          size="large"
          startIcon={<Share />}
          sx={{ mr: 2 }}
        >
          Share This Page
        </Button>
        <Button
          component={Link}
          to="/quiz"
          variant="contained"
          size="large"
          endIcon={<ArrowForward />}
        >
          Take Career Matching Quiz
        </Button>
      </Box>
    </Box>
  );
};

export default GrowthCareersPage;