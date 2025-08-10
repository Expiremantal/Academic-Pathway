// src/pages/CareerPathways.jsx
import { 
  Box, 
  Typography, 
  Accordion, 
  AccordionSummary, 
  AccordionDetails, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  Chip, 
  Divider, 
  Grid, 
  Stepper, 
  Step, 
  StepLabel, 
  ButtonGroup, 
  Button
} from '@mui/material';
import { 
  ExpandMore,
  School,
  Science,
  Business,
  Public,
  Computer,
  History,
  Psychology,
  EmojiEvents,
  Calculate,
  MonetizationOn
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const degreeTypes = [
  {
    type: 'BA',
    name: 'Bachelor of Arts',
    focus: 'Humanities, Arts, Social Sciences',
    duration: '3-4 years',
    careers: ['Journalism', 'Psychology', 'History', 'Languages'],
    icon: <History color="primary" />
  },
  {
    type: 'BSc',
    name: 'Bachelor of Science',
    focus: 'Natural Sciences, Technology, Mathematics',
    duration: '3-4 years',
    careers: ['Engineering', 'Medicine', 'Computer Science', 'Physics'],
    icon: <Science color="primary" />,
    saDemand: 'High', 
  avgStartingSalary: 'R320k',
  topUniversities: ['UCT', 'Wits', 'Stellenbosch']
  },
  {
    type: 'BCom',
    name: 'Bachelor of Commerce',
    focus: 'Business, Economics, Finance',
    duration: '3 years',
    careers: ['Accounting', 'Business Management', 'Economics', 'Marketing'],
    icon: <Business color="primary" />
  },
  {
    type: 'BEng',
    name: 'Bachelor of Engineering',
    focus: 'Engineering Disciplines',
    duration: '4 years',
    careers: ['Civil Engineering', 'Electrical Engineering', 'Mechanical Engineering'],
    icon: <Computer color="primary" />
  }
];

const universityTypes = [
  {
    type: 'Traditional',
    description: 'Research-focused universities offering theoretical and academic programs',
    examples: ['University of Cape Town', 'University of the Witwatersrand'],
    icon: <School color="primary" />
  },
  {
    type: 'University of Technology',
    description: 'Career-oriented institutions with practical, hands-on training',
    examples: ['Cape Peninsula University of Technology', 'Tshwane University of Technology'],
    icon: <Public color="primary" />,
    keyFeatures: ['Work-integrated learning', 'Industry partnerships'],
  typicalPrograms: ['NDip', 'BTech'],
  }
];

const NQFLevelsStepper = () => (
  <Paper sx={{ p: 3, my: 3 }}>
    <Typography variant="h6" gutterBottom>
      South African Qualification Framework (NQF)
    </Typography>
    <Stepper alternativeLabel sx={{ mb: 2 }}>
      {[
        { level: 5, label: 'Higher Cert' },
        { level: 6, label: 'Diploma' },
        { level: 7, label: 'Bachelor\'s' },
        { level: 8, label: 'Honours' },
        { level: 9, label: 'Master\'s' }
      ].map((step) => (
        <Step key={step.level}>
          <StepLabel>
            NQF {step.level}
            <Typography variant="caption" display="block">{step.label}</Typography>
          </StepLabel>
        </Step>
      ))}
    </Stepper>
    <Typography variant="body2" color="text.secondary">
      * Most undergraduate degrees are NQF Level 7
    </Typography>
  </Paper>
);

const QuickToolsNavigation = () => (
  <Box sx={{ mb: 3 }}>
    <Typography variant="h6" gutterBottom sx={{ fontWeight: 500 }}>
      Quick Tools
    </Typography>
    <ButtonGroup fullWidth variant="outlined">
      {[
        { icon: <Calculate />, label: 'Requirements Calculator', path: '/pathways/calculator' },
        { icon: <EmojiEvents />, label: 'Success Stories', path: '/pathways/success' },
        { icon: <MonetizationOn />, label: 'Funding Guide', path: '/pathways/funding' }
      ].map((item) => (
        <Button 
          key={item.path}
          startIcon={item.icon}
          component={Link}
          to={item.path}
          sx={{ flex: 1 }}
        >
          {item.label}
        </Button>
      ))}
    </ButtonGroup>
  </Box>
);

const CareerPathways = () => {
  return (
    <Box sx={{ pb: 10, px: 2 }}>
      <Typography variant="h3" gutterBottom sx={{ mt: 2, fontWeight: 600 }}>
        Understanding Career Pathways
      </Typography>
      
      <Typography variant="body1" paragraph>
        Choosing the right degree and university type is crucial for your future career. 
        This guide explains South African degree options and how they lead to different professions.
      </Typography>
      
      <Accordion defaultExpanded sx={{ my: 2 }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="h5" sx={{ fontWeight: 500 }}>
            Degree Types Explained
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <TableContainer component={Paper} elevation={2}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Degree</TableCell>
                  <TableCell>Focus Area</TableCell>
                  <TableCell>Duration</TableCell>
                  <TableCell>Example Careers</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {degreeTypes.map((degree) => (
                  <TableRow key={degree.type}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {degree.icon}
                        <Box sx={{ ml: 1 }}>
                          <Typography fontWeight={500}>{degree.type}</Typography>
                          <Typography variant="caption">{degree.name}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{degree.focus}</TableCell>
                    <TableCell>{degree.duration}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {degree.careers.map(career => (
                          <Chip key={career} label={career} size="small" />
                        ))}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </AccordionDetails>
      </Accordion>
      
      <Accordion sx={{ my: 2 }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="h5" sx={{ fontWeight: 500 }}>
            University Types in South Africa
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={3}>
            {universityTypes.map((uniType) => (
              <Grid item xs={12} md={6} key={uniType.type}>
                <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    {uniType.icon}
                    <Typography variant="h6" sx={{ ml: 1, fontWeight: 500 }}>
                      {uniType.type} Universities
                    </Typography>
                  </Box>
                  <Typography paragraph>{uniType.description}</Typography>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle2">Examples:</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                    {uniType.examples.map(example => (
                      <Chip 
                        key={example} 
                        label={example} 
                        size="small" 
                        variant="outlined" 
                      />
                    ))}
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </AccordionDetails>
      </Accordion>

      <NQFLevelsStepper /> 
      
      <QuickToolsNavigation />

            <Paper sx={{ p: 3, my: 3, borderLeft: '4px solid #1ABC9C' }}>
  <Typography variant="h6" gutterBottom>
    Did You Know? South African Context
  </Typography>
  <ul style={{ paddingLeft: 20 }}>
    <li><Typography>BSc graduates have 78% employment rate within 1 year (DHET 2023)</Typography></li>
    <li><Typography>Universities of Technology account for 40% of all enrollments</Typography></li>
    <li><Typography>BA degrees lead to diverse careers in SA's growing creative economy</Typography></li>
  </ul>
</Paper>

      <Paper elevation={2} sx={{ p: 3, mt: 3, backgroundColor: 'primary.light' }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 500 }}>
          Need Help Choosing?
        </Typography>
        <Typography paragraph>
          Take our <strong>Career Match Quiz</strong> to discover which degree aligns best with your interests and skills.
        </Typography>
      </Paper>
    </Box>
  );
};

export default CareerPathways;