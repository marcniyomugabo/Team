import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Link,
  Typography,
  Divider,
  IconButton,
  useTheme,
  useMediaQuery,
  Stack,
} from '@mui/material';
import {
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  LinkedIn as LinkedInIcon,
  Instagram as InstagramIcon,
  GitHub as GitHubIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';
import Logo from './Logo';

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const socialLinks = [
    { icon: <FacebookIcon />, name: 'Facebook', url: 'https://facebook.com' },
    { icon: <TwitterIcon />, name: 'Twitter', url: 'https://twitter.com' },
    { icon: <LinkedInIcon />, name: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: <InstagramIcon />, name: 'Instagram', url: 'https://instagram.com' },
    { icon: <GitHubIcon />, name: 'GitHub', url: 'https://github.com' },
  ];

  const quickLinks = [
    { name: 'Home', url: '/' },
    { name: 'About Us', url: '/about' },
    { name: 'Services', url: '/services' },
    { name: 'Portfolio', url: '/portfolio' },
    { name: 'Blog', url: '/blog' },
    { name: 'Contact', url: '/contact' },
  ];

  const services = [
    'Web Development',
    'Mobile Apps',
    'UI/UX Design',
    'Cloud Solutions',
    'DevOps',
    'Maintenance & Support',
  ];

  const contactInfo = [
    { icon: <EmailIcon />, text: 'info@developeralliance.com' },
    { icon: <PhoneIcon />, text: '+1 (555) 123-4567' },
    {
      icon: <LocationIcon />,
      text: '123 Tech Street, Silicon Valley, CA 94025, USA',
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'background.paper',
        color: 'text.secondary',
        borderTop: `1px solid ${theme.palette.divider}`,
        pt: 8,
        pb: 4,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Box mb={2}>
              <Logo />
            </Box>
            <Typography variant="body1" color="text.secondary" paragraph>
              Developer Alliance is a leading technology company specializing in 
              web and mobile application development, cloud solutions, and digital 
              transformation services.
            </Typography>
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              {socialLinks.map((social, index) => (
                <IconButton
                  key={index}
                  component="a"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="inherit"
                  aria-label={social.name}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={4} md={2}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  component={RouterLink}
                  to={link.url}
                  color="inherit"
                  underline="hover"
                  sx={{ display: 'block' }}
                >
                  {link.name}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Services */}
          <Grid item xs={12} sm={4} md={2}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Services
            </Typography>
            <Stack spacing={1}>
              {services.map((service, index) => (
                <Typography key={index} variant="body2">
                  {service}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={4} md={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Contact Us
            </Typography>
            <Stack spacing={2}>
              {contactInfo.map((item, index) => (
                <Box key={index} display="flex" alignItems="flex-start">
                  <Box
                    sx={{
                      color: 'primary.main',
                      mr: 2,
                      mt: '2px',
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Box
          display="flex"
          flexDirection={isMobile ? 'column' : 'row'}
          justifyContent="space-between"
          alignItems={isMobile ? 'flex-start' : 'center'}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Developer Alliance. All rights reserved.
          </Typography>
          <Box mt={isMobile ? 2 : 0}>
            <Link
              component={RouterLink}
              to="/privacy-policy"
              color="inherit"
              variant="body2"
              sx={{ mx: 1 }}
              underline="hover"
            >
              Privacy Policy
            </Link>
            <Link
              component={RouterLink}
              to="/terms-of-service"
              color="inherit"
              variant="body2"
              sx={{ mx: 1 }}
              underline="hover"
            >
              Terms of Service
            </Link>
            <Link
              component={RouterLink}
              to="/cookie-policy"
              color="inherit"
              variant="body2"
              sx={{ mx: 1 }}
              underline="hover"
            >
              Cookie Policy
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
