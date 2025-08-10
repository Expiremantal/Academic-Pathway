import { 
  Box, 
  Typography, 
  List, 
  ListItem, 
  ListItemText, 
  Chip,
  Paper,
  Divider,
  IconButton,
  useTheme,
  Button,
  Stack,
  Avatar,
  Collapse,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel, 
  CircularProgress
} from '@mui/material';
import { 
  Event, 
  School, 
  Warning, 
  CheckCircle,
  CalendarToday,
  ExpandMore,
  ExpandLess,
  Notifications,
  Add,
  Share,
  FilterAlt,
  Close,
  Delete,
  Edit
} from '@mui/icons-material';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { format, parseISO, differenceInDays, isBefore, isAfter } from 'date-fns';

const Calendar = () => {
  const theme = useTheme();
  const [expanded, setExpanded] = useState({});
  const [filter, setFilter] = useState('all');
  const [events, setEvents] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [openDialog, setOpenDialog] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [alertDialog, setAlertDialog] = useState(false);
  const [alertDays, setAlertDays] = useState(7);
  
  // Form state for new/edit event
  const [formData, setFormData] = useState({
    title: '',
    universityId: '',
    date: format(new Date(), 'yyyy-MM-dd'),
    type: '',
    priority: 'medium',
    notes: '',
    category: 'application'
  });

  useEffect(() => {
    // In your fetchData function, update the API response handling:
const fetchData = async () => {
  try {
    // Fetch events
    const eventsResponse = await axios.get('http://localhost:5000/api/calendar-events');
    // Ensure we're working with an array
    setEvents(Array.isArray(eventsResponse.data) ? eventsResponse.data : eventsResponse.data.data || []);
    
    // Fetch universities for dropdown
    const uniResponse = await axios.get('http://localhost:5000/api/universities');
    setUniversities(Array.isArray(uniResponse.data) ? uniResponse.data : uniResponse.data.data || []);
    
    setLoading(false);
  } catch (err) {
    setError(err.response?.data?.message || err.message);
    setLoading(false);
  }
};

// Then update your eventsByMonth calculation to handle empty cases:
const filteredEvents = (filter === 'all' ? events : events.filter(event => event.category === filter)) || [];

// Update your eventsByMonth calculation to include date validation
const eventsByMonth = filteredEvents.reduce((acc, event) => {
  try {
    // Skip if event or event.date is missing
    if (!event || !event.date) return acc;
    
    // Handle both string and Date objects
    const date = typeof event.date === 'string' ? new Date(event.date) : event.date;
    
    // Skip if date is invalid
    if (isNaN(date.getTime())) return acc;
    
    const monthYear = format(date, 'MMMM yyyy');
    if (!acc[monthYear]) acc[monthYear] = [];
    acc[monthYear].push(event);
    return acc;
  } catch (error) {
    console.error('Error processing event date:', event, error);
    return acc;
  }
}, {});
    
    fetchData();
  }, []);

  const handleExpand = (index) => {
    setExpanded(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return theme.palette.error.main;
      case 'high': return theme.palette.warning.main;
      default: return theme.palette.success.main;
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'critical': return <Warning fontSize="small" color="error" />;
      case 'high': return <Warning fontSize="small" color="warning" />;
      default: return <CheckCircle fontSize="small" color="success" />;
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'financial': return '💰';
      case 'exam': return '📝';
      case 'accommodation': return '🏠';
      default: return '📄';
    }
  };

  const daysRemaining = (dateString) => {
    const today = new Date();
    const eventDate = new Date(dateString);
    const days = differenceInDays(eventDate, today);
    return days > 0 ? days : 0;
  };

  const handleOpenDialog = (event = null) => {
    if (event) {
      setCurrentEvent(event);
      setFormData({
        title: event.title,
        universityId: event.universityId,
        date: event.date,
        type: event.type,
        priority: event.priority,
        notes: event.notes,
        category: event.category
      });
    } else {
      setCurrentEvent(null);
      setFormData({
        title: '',
        universityId: '',
        date: format(new Date(), 'yyyy-MM-dd'),
        type: '',
        priority: 'medium',
        notes: '',
        category: 'application'
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      if (currentEvent) {
        // Update existing event
        await axios.put(`http://localhost:5000/api/calendar-events/${currentEvent._id}`, formData);
        setEvents(events.map(e => e._id === currentEvent._id ? { ...e, ...formData } : e));
        setSnackbar({ open: true, message: 'Event updated successfully', severity: 'success' });
      } else {
        // Create new event
        const response = await axios.post('http://localhost:5000/api/calendar-events', formData);
        setEvents([...events, response.data]);
        setSnackbar({ open: true, message: 'Event created successfully', severity: 'success' });
      }
      setOpenDialog(false);
    } catch (err) {
      setSnackbar({ open: true, message: err.response?.data?.message || 'Error saving event', severity: 'error' });
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/calendar-events/${id}`);
      setEvents(events.filter(e => e._id !== id));
      setSnackbar({ open: true, message: 'Event deleted successfully', severity: 'success' });
    } catch (err) {
      setSnackbar({ open: true, message: err.response?.data?.message || 'Error deleting event', severity: 'error' });
    }
  };

  const handleSetAlert = (event) => {
    setCurrentEvent(event);
    setAlertDialog(true);
  };

  const handleSaveAlert = () => {
    // In a real app, this would save to the backend and potentially integrate with a notification service
    setSnackbar({ 
      open: true, 
      message: `Alert set for ${currentEvent.title} - ${alertDays} days before`, 
      severity: 'success' 
    });
    setAlertDialog(false);
  };

  const handleShare = (event) => {
    // In a real app, this would use the Web Share API or similar
    navigator.clipboard.writeText(`${event.title} - ${format(parseISO(event.date), 'MMM d, yyyy')}\n${event.university}\n${event.notes}`);
    setSnackbar({ open: true, message: 'Event details copied to clipboard', severity: 'success' });
  };

  // Filter events based on selected filter
  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(event => event.category === filter);

  // Group events by month
  const eventsByMonth = filteredEvents.reduce((acc, event) => {
    const monthYear = format(parseISO(event.date), 'MMMM yyyy');
    if (!acc[monthYear]) acc[monthYear] = [];
    acc[monthYear].push(event);
    return acc;
  }, {});

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" sx={{ p: 3 }}>
        Error: {error}
      </Typography>
    );
  }

  return (
    <Box sx={{ pb: 10, maxWidth: 800, mx: 'auto', px: { xs: 1, sm: 3 } }}>
      <Paper elevation={3} sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
            <CalendarToday />
          </Avatar>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
            University Application Timeline
          </Typography>
        </Box>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Track all important deadlines for South African universities. Set reminders and never miss a critical date.
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 2, flexWrap: 'wrap' }}>
          <Button 
            variant={filter === 'all' ? 'contained' : 'outlined'} 
            startIcon={<Event />}
            onClick={() => setFilter('all')}
            size="small"
          >
            All Events
          </Button>
          <Button 
            variant={filter === 'application' ? 'contained' : 'outlined'} 
            startIcon={<span>📄</span>}
            onClick={() => setFilter('application')}
            size="small"
          >
            Applications
          </Button>
          <Button 
            variant={filter === 'financial' ? 'contained' : 'outlined'} 
            startIcon={<span>💰</span>}
            onClick={() => setFilter('financial')}
            size="small"
          >
            Financial Aid
          </Button>
          <Button 
            variant={filter === 'exam' ? 'contained' : 'outlined'} 
            startIcon={<span>📝</span>}
            onClick={() => setFilter('exam')}
            size="small"
          >
            Exams
          </Button>
        </Stack>

        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          <Button 
            variant="outlined" 
            startIcon={<Add />} 
            size="small"
            onClick={() => handleOpenDialog()}
          >
            Add Event
          </Button>
          <Button variant="outlined" startIcon={<Notifications />} size="small">
            View Alerts
          </Button>
          <Button variant="outlined" startIcon={<Share />} size="small">
            Share Calendar
          </Button>
        </Stack>
      </Paper>

      {Object.entries(eventsByMonth).map(([monthYear, monthEvents]) => (
        <Paper 
          key={monthYear} 
          elevation={2} 
          sx={{ 
            mb: 3, 
            borderRadius: 3,
            overflow: 'hidden'
          }}
        >
          <Box sx={{ 
            backgroundColor: theme.palette.primary.dark,
            color: theme.palette.primary.contrastText,
            p: 2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {monthYear}
            </Typography>
            <Chip 
              label={`${monthEvents.length} event${monthEvents.length > 1 ? 's' : ''}`} 
              size="small"
              sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.2)' }}
            />
          </Box>
          
          <List disablePadding>
            {monthEvents.map((event, index) => {
              const university = universities.find(u => u._id === event.universityId);
              const uniName = university ? university.name : 'Unknown University';
              
              return (
                <Box key={event._id}>
                  <ListItem 
                    sx={{ 
                      '&:hover': { backgroundColor: 'action.hover' },
                      cursor: 'pointer',
                      py: 2,
                      pr: 1
                    }}
                    onClick={() => handleExpand(event._id)}
                  >
                    <Box sx={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center',
                      mr: 2,
                      minWidth: 48
                    }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        {format(parseISO(event.date), 'd')}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {format(parseISO(event.date), 'EEE')}
                      </Typography>
                    </Box>
                    
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                          <Box sx={{ mr: 1 }}>{getCategoryIcon(event.category)}</Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            {event.title}
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <>
                          <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                            <School fontSize="small" color="action" sx={{ mr: 0.5 }} />
                            <Typography variant="body2" component="span">
                              {uniName}
                            </Typography>
                          </Box>
                          <Box sx={{ mt: 1 }}>
                            <Chip 
                              label={event.type} 
                              size="small" 
                              variant="outlined"
                              sx={{ mr: 1 }}
                            />
                            <Chip 
                              label={`${daysRemaining(event.date)} days remaining`} 
                              size="small"
                              color={daysRemaining(event.date) < 7 ? 'error' : 'default'}
                              icon={getPriorityIcon(event.priority)}
                            />
                          </Box>
                        </>
                      }
                      sx={{ my: 0 }}
                    />
                    
                    <IconButton size="small">
                      {expanded[event._id] ? <ExpandLess /> : <ExpandMore />}
                    </IconButton>
                  </ListItem>
                  
                  <Collapse in={expanded[event._id]} timeout="auto" unmountOnExit>
                    <Box sx={{ 
                      backgroundColor: 'background.default',
                      p: 2,
                      borderLeft: `4px solid ${getPriorityColor(event.priority)}`,
                      borderBottom: `1px solid ${theme.palette.divider}`
                    }}>
                      <Typography variant="body2" paragraph sx={{ whiteSpace: 'pre-wrap' }}>
                        <Box component="span" sx={{ fontWeight: 600 }}>Notes: </Box>
                        {event.notes}
                      </Typography>
                      <Stack direction="row" spacing={1}>
                        <Button 
                          variant="outlined" 
                          size="small" 
                          startIcon={<Notifications />}
                          sx={{ borderRadius: 2 }}
                          onClick={() => handleSetAlert(event)}
                        >
                          Set Reminder
                        </Button>
                        <Button 
                          variant="outlined" 
                          size="small" 
                          startIcon={<Share />}
                          sx={{ borderRadius: 2 }}
                          onClick={() => handleShare(event)}
                        >
                          Share
                        </Button>
                        <Button 
                          variant="outlined" 
                          size="small" 
                          startIcon={<Edit />}
                          sx={{ borderRadius: 2 }}
                          onClick={() => handleOpenDialog(event)}
                        >
                          Edit
                        </Button>
                        <Button 
                          variant="outlined" 
                          size="small" 
                          startIcon={<Delete />}
                          sx={{ borderRadius: 2, color: 'error.main', borderColor: 'error.main' }}
                          onClick={() => handleDelete(event._id)}
                        >
                          Delete
                        </Button>
                      </Stack>
                    </Box>
                  </Collapse>
                  {index < monthEvents.length - 1 && <Divider />}
                </Box>
              );
            })}
          </List>
        </Paper>
      ))}

      {/* Add/Edit Event Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>
          {currentEvent ? 'Edit Event' : 'Add New Event'}
        </DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Event Title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              margin="normal"
              required
            />
            
            <FormControl fullWidth margin="normal" required>
              <InputLabel>University</InputLabel>
              <Select
                name="universityId"
                value={formData.universityId}
                onChange={handleInputChange}
                label="University"
              >
                {universities.map(uni => (
                  <MenuItem key={uni._id} value={uni._id}>{uni.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <TextField
              fullWidth
              label="Event Date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleInputChange}
              margin="normal"
              required
              InputLabelProps={{ shrink: true }}
            />
            
            <TextField
              fullWidth
              label="Event Type"
              name="type"
              value={formData.type}
              onChange={handleInputChange}
              margin="normal"
              required
            />
            
            <FormControl fullWidth margin="normal" required>
              <InputLabel>Priority</InputLabel>
              <Select
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
                label="Priority"
              >
                <MenuItem value="low">Low</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="high">High</MenuItem>
                <MenuItem value="critical">Critical</MenuItem>
              </Select>
            </FormControl>
            
            <FormControl fullWidth margin="normal" required>
              <InputLabel>Category</InputLabel>
              <Select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                label="Category"
              >
                <MenuItem value="application">Application</MenuItem>
                <MenuItem value="financial">Financial Aid</MenuItem>
                <MenuItem value="exam">Exam</MenuItem>
                <MenuItem value="accommodation">Accommodation</MenuItem>
              </Select>
            </FormControl>
            
            <TextField
              fullWidth
              label="Notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              margin="normal"
              multiline
              rows={4}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {currentEvent ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Set Alert Dialog */}
      <Dialog open={alertDialog} onClose={() => setAlertDialog(false)}>
        <DialogTitle>Set Reminder for {currentEvent?.title}</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Typography gutterBottom>
              How many days before the event would you like to be reminded?
            </Typography>
            <TextField
              fullWidth
              type="number"
              value={alertDays}
              onChange={(e) => setAlertDays(e.target.value)}
              label="Days before"
              margin="normal"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAlertDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveAlert} variant="contained">
            Set Reminder
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Calendar;