import { Outlet } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Container, CssBaseline, Fade } from '@mui/material'
import Navigation from '../common/Navigation'
import { motion } from 'framer-motion'

const Layout = () => {
  return (
    <>
      <CssBaseline />
      <AppBar 
        position="static"
        sx={{ 
          background: 'linear-gradient(135deg, #2C3E50 0%, #4CA1AF 100%)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}
      >
        <Toolbar>
          <Typography 
            variant="h6" 
            component={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            sx={{ 
              flexGrow: 1,
              fontWeight: 700,
              letterSpacing: '1px',
              color: 'white'
            }}
          >
            Academic Pathway
          </Typography>
          <Navigation />
        </Toolbar>
      </AppBar>
      <Container 
        maxWidth="xl" 
        sx={{ 
          mt: 4, 
          pb: 10,
          minHeight: 'calc(100vh - 120px)'
        }}
      >
        <Fade in timeout={500}>
          <div>
            <Outlet />
          </div>
        </Fade>
      </Container>
    </>
  )
}
export default Layout;