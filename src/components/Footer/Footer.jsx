import React from 'react';
import { Box, Container, Grid, Typography, Link as MuiLink, Divider, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Company',
      links: [
        { text: 'About Us', to: '/about' },
        { text: 'Services', to: '/services' },
        { text: 'Projects', to: '/projects' },
        { text: 'Contact', to: '/contact' },
      ],
    },
    {
      title: 'Services',
      links: [
        { text: 'Web Development', to: '/services#web' },
        { text: 'Mobile Apps', to: '/services#mobile' },
        { text: 'IT Services', to: '/services#it' },
        { text: 'Cybersecurity', to: '/services#security' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { text: 'Privacy Policy', to: '/privacy' },
        { text: 'Terms of Service', to: '/terms' },
        { text: 'Cookie Policy', to: '/cookies' },
      ],
    },
  ];

  const socialLinks = [
    { icon: 'bi bi-facebook', url: 'https://facebook.com' },
    { icon: 'bi bi-twitter', url: 'https://twitter.com' },
    { icon: 'bi bi-linkedin', url: 'https://linkedin.com' },
    { icon: 'bi bi-instagram', url: 'https://instagram.com' },
    { icon: 'bi bi-github', url: 'https://github.com' },
    { icon: 'bi bi-youtube', url: 'https://youtube.com' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#1a1a2e', // Dark navy background
        borderTop: '3px solid',
        borderColor: '#f39c12', // Golden accent
        pt: 8,
        pb: 4,
        position: 'relative',
        '&:before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
          zIndex: -1,
        }
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                fontWeight: 'bold',
                color: '#f39c12', // Golden color for brand
                textDecoration: 'none',
                display: 'block',
                mb: 2,
                fontSize: '1.5rem',
                '&:hover': {
                  color: '#e67e22', // Darker golden on hover
                },
              }}
            >
              Developer Alliance
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, color: '#b8c6db' }}>
              Delivering innovative technology solutions to help businesses thrive in the digital age.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              {socialLinks.map((social, index) => (
                <IconButton
                  key={index}
                  component="a"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    backgroundColor: 'rgba(243, 156, 18, 0.1)',
                    color: '#f39c12',
                    border: '1px solid #f39c12',
                    width: 40,
                    height: 40,
                    '&:hover': {
                      backgroundColor: '#f39c12',
                      color: '#1a1a2e',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <i className={social.icon} style={{ fontSize: '1.2rem' }}></i>
                </IconButton>
              ))}
            </Box>
          </Grid>

          {footerLinks.map((column) => (
            <Grid item xs={12} sm={6} md={2} key={column.title}>
              <Typography
                variant="subtitle2"
                component="h3"
                sx={{
                  fontWeight: 'bold',
                  mb: 2,
                  color: '#f39c12', // Golden color for section titles
                  fontSize: '1rem',
                }}
              >
                {column.title}
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                {column.links.map((link) => (
                  <li key={link.text}>
                    <MuiLink
                      component={Link}
                      to={link.to}
                      sx={{
                        display: 'inline-block',
                        color: '#b8c6db',
                        textDecoration: 'none',
                        mb: 1,
                        transition: 'all 0.3s',
                        '&:hover': {
                          color: '#f39c12',
                          transform: 'translateX(3px)',
                        },
                      }}
                    >
                      {link.text}
                    </MuiLink>
                  </li>
                ))}
              </Box>
            </Grid>
          ))}

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 'bold', mb: 2, color: '#f39c12' }}>
              Contact Us
            </Typography>
            <Box sx={{ color: '#b8c6db' }}>
              <Typography variant="body2" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <i className="bi bi-geo-alt" style={{ marginRight: '8px', color: '#f39c12' }}></i>
                123 Tech Street, Silicon Valley
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <i className="bi bi-envelope" style={{ marginRight: '8px', color: '#f39c12' }}></i>
                Email: info@developeralliance.com
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <i className="bi bi-telephone" style={{ marginRight: '8px', color: '#f39c12' }}></i>
                Phone: (123) 456-7890
              </Typography>
            </Box>
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 4, borderColor: 'rgba(243, 156, 18, 0.3)' }} />
        
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ color: '#b8c6db' }}>
            © {currentYear} Developer Alliance. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <MuiLink
              component={Link}
              to="/privacy"
              variant="body2"
              sx={{
                color: '#b8c6db',
                textDecoration: 'none',
                transition: 'all 0.3s',
                '&:hover': {
                  color: '#f39c12',
                },
              }}
            >
              Privacy Policy
            </MuiLink>
            <MuiLink
              component={Link}
              to="/terms"
              variant="body2"
              sx={{
                color: '#b8c6db',
                textDecoration: 'none',
                transition: 'all 0.3s',
                '&:hover': {
                  color: '#f39c12',
                },
              }}
            >
              Terms of Service
            </MuiLink>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
