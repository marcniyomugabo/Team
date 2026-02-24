import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Box, useMediaQuery, useTheme, CssBaseline } from '@mui/material';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import ScrollToTop from '../common/ScrollToTop';
import { styled } from '@mui/material/styles';

const drawerWidth = 260;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: 0,
    ...(open && {
      transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
      marginLeft: 0,
    }),
    [theme.breakpoints.down('md')]: {
      padding: theme.spacing(2),
    },
  })
);

const Layout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Close mobile menu when route changes
  useEffect(() => {
    if (mobileOpen) {
      setMobileOpen(false);
    }
  }, [location]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
      <CssBaseline />
      <Header onMenuClick={handleDrawerToggle} />
      
      <Box sx={{ display: 'flex', flexGrow: 1 }}>
        {!isMobile && <Sidebar open={mobileOpen} onClose={handleDrawerToggle} />}
        
        <Main
          open={mobileOpen}
          sx={{
            width: '100%',
            p: 0,
            bgcolor: 'background.default',
            minHeight: 'calc(100vh - 64px)',
            mt: '64px',
          }}
        >
          <ScrollToTop />
          <Box sx={{ 
            minHeight: '100%',
            p: { xs: 2, md: 3 },
            maxWidth: '100%',
            mx: 'auto',
            width: '100%'
          }}>
            <Outlet />
          </Box>
        </Main>
      </Box>
      
      <Footer />
    </Box>
  );
};

export default Layout;