import { useState, useEffect } from 'react';
import { 
  Box, Typography, TextField, Button, 
  Grid, Card, CardContent, Select, 
  MenuItem, InputLabel, FormControl, IconButton,
  List, ListItem, ListItemText, Divider
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';

const CreateUniversity = () => {
  const [formData, setFormData] = useState({
    name: '',
    website: '',
    location: '',
    logo: '',
    programs: []
  });
  
  const [currentProgram, setCurrentProgram] = useState({
    careerId: '',
    minPercentage: 70,
    apsScore: 30,
    subjects: []
  });
  
  const [careers, setCareers] = useState([]);
  const [currentSubject, setCurrentSubject] = useState({
    name: '',
    minPercentage: 50
  });

  useEffect(() => {
    // Fetch careers from your API
    const fetchCareers = async () => {
      const response = await fetch('http://localhost:5000/api/careers');
      const data = await response.json();
      setCareers(data);
    };
    fetchCareers();
  }, []);

  const handleAddProgram = () => {
    if (!currentProgram.careerId) return;
    
    setFormData({
      ...formData,
      programs: [
        ...formData.programs,
        {
          careerId: currentProgram.careerId,
          minPercentage: currentProgram.minPercentage,
          apsScore: currentProgram.apsScore,
          requiredSubjects: [...currentProgram.subjects],
          notes: ''
        }
      ]
    });
    
    // Reset current program
    setCurrentProgram({
      careerId: '',
      minPercentage: 70,
      apsScore: 30,
      subjects: []
    });
  };

  const handleAddSubject = () => {
    if (!currentSubject.name) return;
    
    setCurrentProgram({
      ...currentProgram,
      subjects: [
        ...currentProgram.subjects,
        {
          name: currentSubject.name,
          minPercentage: currentSubject.minPercentage
        }
      ]
    });
    
    setCurrentSubject({
      name: '',
      minPercentage: 50
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/universities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        alert('University created successfully!');
        // Reset form
        setFormData({
          name: '',
          website: '',
          location: '',
          logo: '',
          programs: []
        });
      }
    } catch (error) {
      console.error('Error creating university:', error);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Add New University
      </Typography>
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="University Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Website"
                value={formData.website}
                onChange={(e) => setFormData({...formData, website: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Location"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Logo URL (optional)"
                value={formData.logo}
                onChange={(e) => setFormData({...formData, logo: e.target.value})}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Add Programs
      </Typography>
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Career Program</InputLabel>
                <Select
                  value={currentProgram.careerId}
                  onChange={(e) => setCurrentProgram({...currentProgram, careerId: e.target.value})}
                  label="Career Program"
                >
                  {careers.map((career) => (
                    <MenuItem key={career._id} value={career._id}>
                      {career.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField
                fullWidth
                label="Min %"
                type="number"
                value={currentProgram.minPercentage}
                onChange={(e) => setCurrentProgram({...currentProgram, minPercentage: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField
                fullWidth
                label="APS Score"
                type="number"
                value={currentProgram.apsScore}
                onChange={(e) => setCurrentProgram({...currentProgram, apsScore: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Button 
                fullWidth 
                variant="contained" 
                startIcon={<Add />}
                onClick={handleAddProgram}
                sx={{ height: '56px' }}
              >
                Add Program
              </Button>
            </Grid>
          </Grid>

          <Typography variant="subtitle1" gutterBottom sx={{ mt: 3 }}>
            Required Subjects for Selected Program
          </Typography>
          
          <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Grid item xs={5}>
              <TextField
                fullWidth
                label="Subject Name"
                value={currentSubject.name}
                onChange={(e) => setCurrentSubject({...currentSubject, name: e.target.value})}
              />
            </Grid>
            <Grid item xs={3}>
              <TextField
                fullWidth
                label="Min %"
                type="number"
                value={currentSubject.minPercentage}
                onChange={(e) => setCurrentSubject({...currentSubject, minPercentage: e.target.value})}
              />
            </Grid>
            <Grid item xs={4}>
              <Button 
                fullWidth 
                variant="outlined" 
                startIcon={<Add />}
                onClick={handleAddSubject}
              >
                Add Subject
              </Button>
            </Grid>
          </Grid>

          {currentProgram.subjects.length > 0 && (
            <List dense>
              {currentProgram.subjects.map((subject, index) => (
                <ListItem 
                  key={index}
                  secondaryAction={
                    <IconButton edge="end" onClick={() => {
                      const updatedSubjects = [...currentProgram.subjects];
                      updatedSubjects.splice(index, 1);
                      setCurrentProgram({...currentProgram, subjects: updatedSubjects});
                    }}>
                      <Delete />
                    </IconButton>
                  }
                >
                  <ListItemText
                    primary={subject.name}
                    secondary={`Minimum ${subject.minPercentage}%`}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>

      {formData.programs.length > 0 && (
        <>
          <Typography variant="h6" gutterBottom>
            Added Programs
          </Typography>
          <List>
            {formData.programs.map((program, index) => {
              const career = careers.find(c => c._id === program.careerId);
              return (
                <Card key={index} sx={{ mb: 2 }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="subtitle1">
                        {career?.name || 'Unknown Program'}
                      </Typography>
                      <IconButton onClick={() => {
                        const updatedPrograms = [...formData.programs];
                        updatedPrograms.splice(index, 1);
                        setFormData({...formData, programs: updatedPrograms});
                      }}>
                        <Delete />
                      </IconButton>
                    </Box>
                    <Typography variant="body2">
                      Minimum Average: {program.minPercentage}%
                    </Typography>
                    <Typography variant="body2">
                      APS Score Requirement: {program.apsScore}
                    </Typography>
                    {program.requiredSubjects.length > 0 && (
                      <>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Required Subjects:
                        </Typography>
                        <ul>
                          {program.requiredSubjects.map((subject, i) => (
                            <li key={i}>
                              {subject.name} (Min {subject.minPercentage}%)
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </List>
        </>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button 
          variant="contained" 
          size="large"
          onClick={handleSubmit}
          disabled={!formData.name || !formData.website || formData.programs.length === 0}
        >
          Create University
        </Button>
      </Box>
    </Box>
  );
};

export default CreateUniversity;