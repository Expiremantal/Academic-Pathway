import { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography, Paper, Divider, IconButton } from '@mui/material';
import { Google } from '@mui/icons-material';
import { motion } from 'framer-motion';
import JourneyImage from './Journey to Graduation.png'; // Make sure the path is correct

const AuthPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const { login, signup, googleLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password);
      }
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        bgcolor: 'background.default',
        p: 2,
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          gap: 4,
          maxWidth: 900
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center' }}
        >
          <img 
            src={JourneyImage} 
            alt="Academic Pathway" 
            style={{ 
              width: '100%', 
              maxWidth: 400, 
              height: 'auto',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
            }} 
          />
          <Typography 
            variant="h5" 
            sx={{ 
              mt: 2, 
              fontWeight: 600,
              color: '#2C3E50'
            }}
          >
            Your Journey to Graduation Starts Here
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 4,
              width: '100%',
              maxWidth: 400,
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              borderRadius: '16px',
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(5px)'
            }}
          >
            <Typography 
              variant="h4" 
              component="h1" 
              textAlign="center"
              sx={{ 
                fontWeight: 700,
                color: '#1ABC9C',
                mb: 1
              }}
            >
              {isLogin ? 'Welcome Back!' : 'Get Started'}
            </Typography>
            
            <Typography 
              variant="body1" 
              textAlign="center" 
              sx={{ mb: 2, color: 'text.secondary' }}
            >
              {isLogin ? 'Sign in to continue your journey' : 'Create an account to begin'}
            </Typography>
            
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Typography color="error" textAlign="center">
                  {error}
                </Typography>
              </motion.div>
            )}
            
            <form onSubmit={handleSubmit}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  margin="normal"
                  required
                  sx={{ mb: 2 }}
                />
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  margin="normal"
                  required
                  sx={{ mb: 2 }}
                />
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  sx={{ 
                    mt: 2,
                    py: 1.5,
                    borderRadius: '12px',
                    background: 'linear-gradient(45deg, #1ABC9C 30%, #16A085 90%)',
                    boxShadow: '0 3px 5px 2px rgba(22, 160, 133, .3)'
                  }}
                >
                  {isLogin ? 'Login' : 'Register'}
                </Button>
              </motion.div>
            </form>
            
            <Divider sx={{ my: 2 }}>
              <Typography variant="body2" color="text.secondary">
                OR
              </Typography>
            </Divider>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <IconButton
                onClick={handleGoogleLogin}
                sx={{
                  alignSelf: 'center',
                  bgcolor: 'background.paper',
                  '&:hover': { bgcolor: 'action.hover' },
                  border: '1px solid #ddd',
                  p: 2
                }}
              >
                <Google color="primary" sx={{ fontSize: 28 }} />
              </IconButton>
            </motion.div>
            
            <Typography textAlign="center" sx={{ mt: 2 }}>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <Button
                onClick={() => setIsLogin(!isLogin)}
                size="small"
                sx={{ 
                  textTransform: 'none',
                  color: '#1ABC9C',
                  fontWeight: 600
                }}
              >
                {isLogin ? 'Register here' : 'Login here'}
              </Button>
            </Typography>
          </Paper>
        </motion.div>
      </Box>
    </Box>
  );
};

export default AuthPage;