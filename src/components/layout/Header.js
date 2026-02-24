import React, { useState, useContext, useEffect } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  AppBar, 
  Toolbar, 
  IconButton, 
  Button, 
  Box, 
  Typography, 
  useTheme, 
  useMediaQuery, 
  Container, 
  List, 
  ListItem, 
  ListItemText, 
  ListItemButton, 
  Collapse, 
  Drawer, 
  Divider,
  Slide,
  useScrollTrigger
} from '@mui/material';
import { 
  Menu as MenuIcon, 
  Close as CloseIcon, 
  ExpandMore as ExpandMoreIcon, 
  ExpandLess as ExpandLessIcon 
} from '@mui/icons-material';
import { AuthContext } from '../../contexts/AuthContext';

function HideOnScroll({ children }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const navItems = [
  { 
    text: 'Home', 
    path: '/',
  },
  { 
    text: 'About', 
    path: '/about',
    dropdown: [
      { text: 'Our Story', path: '/about/story' },
      { text: 'Our Team', path: '/about/team' },
      { text: 'Mission & Vision', path: '/about/mission' }
    ]
  },
  { 
    text: 'Services', 
    path: '/services',
    dropdown: [
      { text: 'Web Development', path: '/services/web' },
      { text: 'Mobile Apps', path: '/services/mobile' },
      { text: 'UI/UX Design', path: '/services/design' }
    ]
  },
  { 
    text: 'Projects', 
    path: '/projects',
  },
  { 
    text: 'Contact', 
    path: '/contact',
  }
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleDropdownToggle = (item) => {
    setOpenDropdown(openDropdown === item ? null : item);
  };

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const drawer = (
    <Box sx={{ 
      width: '100%',
      height: '100%',
      bgcolor: 'background.paper',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <Box sx={{ 
        p: 2, 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderBottom: `1px solid ${theme.palette.divider}`
      }}>
        <Typography variant="h6" component={RouterLink} to="/" sx={{ 
          textDecoration: 'none',
          color: 'primary.main',
          fontWeight: 'bold',
          '&:hover': {
            opacity: 0.9
          }
        }}>
          TeamWork
        </Typography>
        <IconButton onClick={handleDrawerToggle}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Box sx={{ overflowY: 'auto', flexGrow: 1 }}>
        <List>
          {navItems.map((item) => (
            <React.Fragment key={item.text}>
              <ListItem 
                disablePadding 
                onClick={() => item.dropdown ? handleDropdownToggle(item.text) : setMobileOpen(false)}
                sx={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  alignItems: 'stretch'
                }}
              >
                <ListItemButton
                  component={!item.dropdown ? RouterLink : 'div'}
                  to={!item.dropdown ? item.path : undefined}
                  selected={location.pathname === item.path}
                  sx={{
                    '&.Mui-selected': {
                      bgcolor: 'action.selected',
                      '&:hover': {
                        bgcolor: 'action.selected',
                      }
                    }
                  }}
                >
                  <ListItemText 
                    primary={item.text} 
                    primaryTypographyProps={{ 
                      fontWeight: 500,
                      color: location.pathname === item.path ? 'primary.main' : 'text.primary'
                    }} 
                  />
                  {item.dropdown && (
                    openDropdown === item.text ? <ExpandLessIcon /> : <ExpandMoreIcon />
                  )}
                </ListItemButton>
                {item.dropdown && (
                  <Collapse in={openDropdown === item.text} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {item.dropdown.map((subItem) => (
                        <ListItemButton
                          key={subItem.text}
                          component={RouterLink}
                          to={subItem.path}
                          onClick={() => setMobileOpen(false)}
                          sx={{
                            pl: 4,
                            '&.Mui-selected': {
                              bgcolor: 'action.selected',
                              '&:hover': {
                                bgcolor: 'action.selected',
                              }
                            }
                          }}
                          selected={location.pathname === subItem.path}
                        >
                          <ListItemText 
                            primary={subItem.text} 
                            primaryTypographyProps={{ 
                              fontSize: '0.9rem',
                              color: location.pathname === subItem.path ? 'primary.main' : 'text.secondary'
                            }} 
                          />
                        </ListItemButton>
                      ))}
                    </List>
                  </Collapse>
                )}
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      </Box>
    </Box>
  );

  return (
    <>
      <HideOnScroll>
        <AppBar 
          position="fixed" 
          color="inherit" 
          elevation={scrolled ? 4 : 0}
          sx={{ 
            transition: 'all 0.3s ease',
            bgcolor: scrolled ? 'background.paper' : 'background.default',
            py: scrolled ? 0.5 : 1,
            borderBottom: `1px solid ${theme.palette.divider}`
          }}
        >
          <Container maxWidth="xl">
            <Toolbar disableGutters>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                flexGrow: 1,
                justifyContent: 'space-between'
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Button
                    component={RouterLink}
                    to="/"
                    sx={{ 
                      textTransform: 'none',
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                      color: 'primary.main',
                      '&:hover': {
                        backgroundColor: 'transparent',
                        opacity: 0.9,
                      },
                      p: 1,
                      mr: 2
                    }}
                  >
                    TeamWork
                  </Button>

                  {!isMobile && (
                    <Box sx={{ display: 'flex', ml: 4 }}>
                      {navItems.map((item) => (
                        <Box
                          key={item.text}
                          sx={{ 
                            position: 'relative',
                            '&:hover .dropdown-menu': {
                              display: 'block',
                              opacity: 1,
                              visibility: 'visible',
                              transform: 'translateY(0)'
                            }
                          }}
                        >
                          <Button
                            component={RouterLink}
                            to={item.path}
                            endIcon={item.dropdown ? <ExpandMoreIcon /> : null}
                            sx={{
                              color: location.pathname.startsWith(item.path) ? 'primary.main' : 'text.primary',
                              fontWeight: 500,
                              px: 2,
                              py: 1.5,
                              '&:hover': {
                                color: 'primary.main',
                                backgroundColor: 'transparent',
                              }
                            }}
                          >
                            {item.text}
                          </Button>
                          
                          {item.dropdown && (
                            <Box 
                              className="dropdown-menu"
                              sx={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                minWidth: 220,
                                bgcolor: 'background.paper',
                                borderRadius: 1,
                                boxShadow: 3,
                                mt: 0.5,
                                py: 1,
                                display: 'none',
                                opacity: 0,
                                visibility: 'hidden',
                                transform: 'translateY(10px)',
                                transition: 'all 0.3s ease',
                                zIndex: theme.zIndex.appBar + 1,
                                '&:before': {
                                  content: '""',
                                  position: 'absolute',
                                  top: -8,
                                  left: 20,
                                  width: 0,
                                  height: 0,
                                  borderLeft: '8px solid transparent',
                                  borderRight: '8px solid transparent',
                                  borderBottom: '8px solid',
                                  borderBottomColor: 'background.paper',
                                  filter: 'drop-shadow(0 -2px 2px rgba(0,0,0,0.1))'
                                }
                              }}
                            >
                              {item.dropdown.map((subItem) => (
                                <Button
                                  key={subItem.text}
                                  component={RouterLink}
                                  to={subItem.path}
                                  fullWidth
                                  sx={{
                                    justifyContent: 'flex-start',
                                    px: 3,
                                    py: 1.5,
                                    color: location.pathname === subItem.path ? 'primary.main' : 'text.secondary',
                                    '&:hover': {
                                      color: 'primary.main',
                                      bgcolor: 'action.hover'
                                    }
                                  }}
                                >
                                  {subItem.text}
                                </Button>
                              ))}
                            </Box>
                          )}
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Button
                    variant="contained"
                    color="primary"
                    component={RouterLink}
                    to="/contact"
                    sx={{
                      ml: 2,
                      px: 3,
                      py: 1,
                      fontWeight: 600,
                      textTransform: 'none',
                      borderRadius: 2,
                      boxShadow: 'none',
                      '&:hover': {
                        boxShadow: theme.shadows[3]
                      }
                    }}
                  >
                    Get Started
                  </Button>
                  {isMobile && (
                    <IconButton
                      color="inherit"
                      aria-label="open drawer"
                      edge="end"
                      onClick={handleDrawerToggle}
                      sx={{ 
                        ml: 1,
                        color: 'text.primary'
                      }}
                    >
                      <MenuIcon />
                    </IconButton>
                  )}
                </Box>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScroll>
      <Toolbar /> {/* This pushes content down below the fixed AppBar */}

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: '100%',
            maxWidth: 320
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Header;