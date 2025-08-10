// src/pages/pathways/CalculatorPage.jsx
import { 
  Box, Typography, Paper, TextField, Button, 
  FormControl, InputLabel, Select, MenuItem, Chip,
  Stack, IconButton, CircularProgress, Alert
} from '@mui/material';
import { useState } from 'react';
import UniversityIcon from '@mui/icons-material/Apartment';
import { 
  Calculate, 
  School, 
  CheckCircle, 
  ArrowBack,
  Add,
  Delete,
  Warning
} from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../auth/AuthContext';


export default function CalculatorPage() {
  const { currentUser } = useAuth();
  const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Mathematics', score: '' },
    { id: 2, name: 'Physical Science', score: '' }
  ]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addSubject = () => {
    setSubjects([...subjects, { 
      id: Date.now(), 
      name: '', 
      score: '' 
    }]);
  };

  const removeSubject = (id) => {
    setSubjects(subjects.filter(subject => subject.id !== id));
  };

  const handleCalculate = async () => {
    setError(null);
    setLoading(true);
    
    try {
    // Validate inputs
    const invalidSubjects = subjects.filter(
      sub => !sub.name || !sub.score || isNaN(sub.score) || sub.score < 0 || sub.score > 100
    );
    
    if (invalidSubjects.length > 0) {
      throw new Error('Please enter valid subject names and scores (0-100)');
    }

    // Prepare data for API
    const subjectScores = subjects.reduce((acc, curr) => {
      acc[curr.name] = Number(curr.score);
      return acc;
    }, {});

    // Call backend API using the configured axios instance
    const response = await api.post('/careers/calculate', { subjectScores });
    setResults(response.data);
    
  } catch (err) {
    // Enhanced error handling
    if (err.response) {
      setError(err.response.data.message || `Server error: ${err.response.status}`);
    } else if (err.request) {
      setError('Network error - could not connect to server');
    } else {
      setError(err.message);
    }
    setResults([]);
  } finally {
    setLoading(false);
  }
  };

  useEffect(() => {
    if (currentUser) {
      // Fetch user's subjects from profile
      const fetchProfile = async () => {
        try {
          const response = await fetch(`/api/users/${currentUser.uid}`);
          const data = await response.json();
          // Transform profile subjects into calculator format
          const initialSubjects = data.subjects.map(subject => ({
            id: Date.now() + Math.random(),
            name: subject,
            score: data.scores[subject] || ''
          }));
          setSubjects(initialSubjects.length > 0 ? initialSubjects : [
            { id: 1, name: 'Mathematics', score: '' },
            { id: 2, name: 'Physical Science', score: '' }
          ]);
        } catch (error) {
          console.error("Error fetching profile:", error);
          setSubjects([
            { id: 1, name: 'Mathematics', score: '' },
            { id: 2, name: 'Physical Science', score: '' }
          ]);
        }
      };
      fetchProfile();
    } else {
      setSubjects([
        { id: 1, name: 'Mathematics', score: '' },
        { id: 2, name: 'Physical Science', score: '' }
      ]);
    }
  }, [currentUser]);

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      {/* Header with back button */}
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
        <IconButton 
          component={Link}
          to="/pathways"
          aria-label="back"
          sx={{ color: 'primary.main' }}
        >
          <ArrowBack />
        </IconButton>
        <Typography variant="h4" component="h1">
          <Calculate sx={{ verticalAlign: 'middle', mr: 1 }} />
          Requirements Calculator
        </Typography>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          <Warning sx={{ mr: 1 }} />
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
          Enter Your Subject Scores
        </Typography>
        
        {subjects.map((subject) => (
          <Stack 
            key={subject.id} 
            direction="row" 
            spacing={2} 
            alignItems="center"
            sx={{ mb: 2 }}
          >
            <FormControl fullWidth>
              <InputLabel>Subject</InputLabel>
              <Select
                value={subject.name}
                onChange={(e) => {
                  setSubjects(subjects.map(s => 
                    s.id === subject.id ? { ...s, name: e.target.value } : s
                  ));
                }}
                label="Subject"
              >
                {[
                  'Mathematics', 
                  'Physical Science', 
                  'Life Sciences', 
                  'History', 
                  'Geography',
                  'English',
                  'Accounting'
                ].map((subj) => (
                  <MenuItem key={subj} value={subj}>{subj}</MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <TextField
              label="Score %"
              type="number"
              value={subject.score}
              onChange={(e) => {
                setSubjects(subjects.map(s => 
                  s.id === subject.id ? { ...s, score: e.target.value } : s
                ));
              }}
              sx={{ width: 120 }}
              inputProps={{ min: 0, max: 100 }}
            />
            
            {subjects.length > 2 && (
              <IconButton 
                onClick={() => removeSubject(subject.id)}
                color="error"
              >
                <Delete />
              </IconButton>
            )}
          </Stack>
        ))}
        
        <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
          <Button 
            onClick={addSubject}
            variant="outlined" 
            startIcon={<Add />}
          >
            Add Subject
          </Button>
          
          <Button 
            onClick={handleCalculate}
            variant="contained" 
            startIcon={<CheckCircle />}
            sx={{ flexGrow: 1 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Calculate Options'}
          </Button>
        </Stack>
      </Paper>

      {/* Results Section */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
          Recommended Programs {results.length > 0 && `(${results.length})`}
        </Typography>
        
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : results.length > 0 ? (
  <Stack spacing={2}>
    {results.map((career) => (
      <Paper key={career._id} elevation={2} sx={{ p: 2 }}>
        <Stack direction="row" justifyContent="space-between">
          <Box>
            <Typography fontWeight="bold" variant="h6">
              {career.name}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
              <Chip 
                label={career.demandLevel} 
                size="small"
                color={
                  career.demandLevel === 'High' ? 'error' : 
                  career.demandLevel === 'Medium' ? 'warning' : 'default'
                }
              />
              <Chip label={career.sector} size="small" variant="outlined" />
            </Stack>
          </Box>
          <Button 
            component={Link}
            to={`/careers/${career._id}`}
            size="small"
            variant="outlined"
          >
            Details
          </Button>
        </Stack>

        {/* Requirements */}
        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle2">Requirements:</Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }}>
            {career.generalRequirements.map((req, i) => (
              <Chip
                key={i}
                label={`${req.name} ≥${req.minPercentage}%`}
                size="small"
                color={
                  subjects.some(s => 
                    s.name === req.name && s.score >= req.minPercentage
                  ) ? 'success' : 'default'
                }
                variant="outlined"
              />
            ))}
          </Stack>
        </Box>

        {/* Universities offering this program */}
        {career.offeredAt?.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2">
              Offered at:
            </Typography>
            <Stack spacing={1} sx={{ mt: 1 }}>
              {career.offeredAt.map((uni) => (
                <Paper 
                  key={uni._id} 
                  variant="outlined" 
                  sx={{ p: 1.5, display: 'flex', alignItems: 'center' }}
                >
                  <UniversityIcon color="action" sx={{ mr: 1.5 }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography>{uni.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Min: {uni.programs[0]?.minPercentage}% • 
                      Duration: {uni.programs[0]?.durationYears} years
                    </Typography>
                  </Box>
                  <Button 
                    component={Link}
                    to={`/universities/${uni._id}`}
                    size="small"
                  >
                    View
                  </Button>
                </Paper>
              ))}
            </Stack>
          </Box>
        )}

        {/* Salary info if available */}
        {career.averageSalary && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2">Salary Range:</Typography>
            <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
              <Typography variant="body2">
                Entry: R{career.averageSalary.entryLevel?.toLocaleString() || 'N/A'}
              </Typography>
              <Typography variant="body2">
                Experienced: R{career.averageSalary.experienced?.toLocaleString() || 'N/A'}
              </Typography>
            </Stack>
          </Box>
        )}
      </Paper>
    ))}
  </Stack>) : (
          <Typography color="text.secondary" textAlign="center" py={3}>
            {results.length === 0 && !loading 
              ? 'Enter your subjects and scores to see recommended programs' 
              : 'No matching programs found'}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}