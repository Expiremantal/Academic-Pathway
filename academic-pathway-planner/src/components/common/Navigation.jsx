import { BottomNavigation, BottomNavigationAction, Paper, Box, Avatar } from '@mui/material';
import { Home, School, Explore, CalendarToday, Psychology } from '@mui/icons-material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../auth/AuthContext';
import { Person, ExitToApp } from '@mui/icons-material';

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const value = location.pathname === '/' ? 'home' : location.pathname.split('/')[1];
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login'); // Redirect to login page after logout
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Base navigation items that are always visible
  const baseNavItems = [
    { label: "Home", value: "home", icon: <Home />, path: "/" },
    { label: "Careers", value: "careers", icon: <School />, path: "/careers" },
    { label: "Universities", value: "universities", icon: <Explore />, path: "/universities" },
    { label: "Calendar", value: "calendar", icon: <CalendarToday />, path: "/calendar" },
    { label: "Pathways", value: "pathways", icon: <Psychology />, path: "/pathways" }
  ];

  // Conditional navigation items based on auth state
  const authNavItems = currentUser
    ? [
        { 
          label: "Profile", 
          value: "profile", 
          icon: currentUser.photoURL 
            ? <Avatar src={currentUser.photoURL} sx={{ width: 24, height: 24 }} />
            : <Person />, 
          path: "/profile" 
        },
        { 
          label: "Logout", 
          value: "logout", 
          icon: <ExitToApp />, 
          onClick: handleLogout 
        }
      ]
    : [
        { 
          label: "Login", 
          value: "login", 
          icon: <Person />, 
          path: "/login" 
        }
      ];

  // Combine all navigation items
  const navItems = [...baseNavItems, ...authNavItems];

  return (
    <>
      {/* Spacer to prevent content from being hidden behind the fixed navigation */}
      <Box sx={{ height: '70px', display: { xs: 'block', sm: 'none' } }} />
      
      <Paper 
        sx={{ 
          position: 'fixed', 
          bottom: 0, 
          left: 0, 
          right: 0,
          zIndex: 1000, 
          borderRadius: '16px 16px 0 0',
          boxShadow: '0 -4px 20px rgba(0,0,0,0.1)',
          maxWidth: '600px', 
          mx: 'auto', 
          overflow: 'hidden'
        }} 
        elevation={3}
        component={motion.div}
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <BottomNavigation
          showLabels
          value={value}
          sx={{ 
            justifyContent: 'space-around',
            bgcolor: 'background.paper',
            borderRadius: '16px 16px 0 0',
            height: '70px' 
          }}
        >
          {navItems.map((item) => (
            <BottomNavigationAction
              key={item.value}
              label={
                <motion.span
                  animate={{ 
                    color: value === item.value ? '#1ABC9C' : '#2C3E50',
                    fontWeight: value === item.value ? 600 : 400
                  }}
                  style={{
                    fontSize: '0.75rem',
                    marginTop: '4px'
                  }}
                >
                  {item.label}
                </motion.span>
              }
              value={item.value}
              icon={
                <motion.div
                  animate={{ 
                    scale: value === item.value ? 1.2 : 1,
                    color: value === item.value ? '#1ABC9C' : '#2C3E50'
                  }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  style={{
                    marginBottom: '-4px'
                  }}
                >
                  {item.icon}
                </motion.div>
              }
              component={item.path ? Link : 'div'}
              to={item.path || undefined}
              onClick={item.onClick || undefined}
              sx={{
                minWidth: 'auto',
                px: 1,
                '&.Mui-selected': {
                  color: '#1ABC9C'
                }
              }}
            />
          ))}
        </BottomNavigation>
      </Paper>
    </>
  );
};

export default Navigation;