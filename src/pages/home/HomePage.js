import React from 'react';
import { Box, Container, Typography, Button, Grid, useTheme, useMediaQuery } from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Icons
import CodeIcon from '@mui/icons-material/Code';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import SecurityIcon from '@mui/icons-material/Security';
import CloudIcon from '@mui/icons-material/Cloud';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const HeroSection = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  background: 'linear-gradient(135deg, #1a237e 0%, #283593 100%)',
  color: theme.palette.common.white,
  padding: theme.spacing(8, 0),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: 'url("/pattern.png")',
    opacity: 0.1,
    zIndex: 1,
  },
}));

const ServiceCard = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[8],
  },
}));

const services = [
  {
    icon: <CodeIcon sx={{ fontSize: 50, color: 'primary.main' }} />,
    title: 'Web Development',
    description: 'Modern, responsive websites and web applications built with the latest technologies.',
  },
  {
    icon: <PhoneIphoneIcon sx={{ fontSize: 50, color: 'primary.main' }} />,
    title: 'Mobile Apps',
    description: 'Cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.',
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 50, color: 'primary.main' }} />,
    title: 'Cybersecurity',
    description: 'Comprehensive security solutions to protect your digital assets and sensitive data.',
  },
  {
    icon: <CloudIcon sx={{ fontSize: 50, color: 'primary.main' }} />,
    title: 'Cloud Services',
    description: 'Scalable cloud solutions to optimize your business operations and reduce costs.',
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7}>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                transition={{ duration: 0.6 }}
              >
                <Typography
                  variant="h1"
                  component="h1"
                  gutterBottom
                  sx={{
                    fontWeight: 800,
                    lineHeight: 1.2,
                    mb: 3,
                    fontSize: isMobile ? '2.5rem' : '3.5rem',
                  }}
                >
                  Innovative Technology Solutions for Your Business
                </Typography>
                <Typography
                  variant="h5"
                  component="p"
                  sx={{ mb: 4, opacity: 0.9, maxWidth: '600px' }}
                >
                  We deliver cutting-edge software, web, and mobile solutions that drive growth and efficiency for businesses of all sizes.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button
                    component={Link}
                    to="/contact"
                    variant="contained"
                    color="secondary"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                  >
                    Get Started
                  </Button>
                  <Button
                    component={Link}
                    to="/services"
                    variant="outlined"
                    color="inherit"
                    size="large"
                  >
                    Our Services
                  </Button>
                </Box>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={5}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Box
                  component="img"
                  src="/hero-illustration.svg"
                  alt="Hero Illustration"
                  sx={{
                    width: '100%',
                    height: 'auto',
                    maxWidth: '600px',
                    display: 'block',
                    margin: '0 auto',
                  }}
                />
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* Services Section */}
      <Box py={12} bgcolor="background.default">
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Typography
              variant="h2"
              component="h2"
              gutterBottom
              sx={{ fontWeight: 700 }}
            >
              Our Services
            </Typography>
            <Typography
              variant="h6"
              color="textSecondary"
              sx={{ maxWidth: '700px', margin: '0 auto' }}
            >
              We offer a comprehensive range of technology solutions to help your business thrive in the digital age.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {services.map((service, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ServiceCard>
                    <Box mb={2}>{service.icon}</Box>
                    <Typography variant="h5" component="h3" gutterBottom>
                      {service.title}
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                      {service.description}
                    </Typography>
                    <Button
                      component={Link}
                      to="/services"
                      color="primary"
                      size="small"
                      endIcon={<ArrowForwardIcon />}
                      sx={{ mt: 2 }}
                    >
                      Learn More
                    </Button>
                  </ServiceCard>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          <Box textAlign="center" mt={6}>
            <Button
              component={Link}
              to="/services"
              variant="outlined"
              color="primary"
              size="large"
              endIcon={<ArrowForwardIcon />}
            >
              View All Services
            </Button>
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box py={12} bgcolor="primary.main" color="white">
        <Container maxWidth="lg">
          <Box textAlign="center">
            <Typography variant="h3" component="h2" gutterBottom>
              Ready to Start Your Project?
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, maxWidth: '700px', margin: '0 auto' }}>
              Let's discuss how we can help you achieve your business goals with our technology solutions.
            </Typography>
            <Button
              component={Link}
              to="/contact"
              variant="contained"
              color="secondary"
              size="large"
              endIcon={<ArrowForwardIcon />}
            >
              Get a Free Consultation
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
