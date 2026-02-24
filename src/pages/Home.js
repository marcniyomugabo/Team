import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  CardActions,
  Chip,
  Stack,
  Divider,
  Paper,
  alpha,
  useScrollTrigger,
  Zoom,
  Fab,
} from '@mui/material';
import {
  RocketLaunch,
  Code,
  Devices,
  Cloud,
  Security,
  ArrowForward,
  KeyboardArrowUp,
  PlayCircleOutline,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';

// Styled Components
const HeroSection = styled(Box)(({ theme }) => ({
  position: 'relative',
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: theme.palette.common.white,
  padding: theme.spacing(15, 0),
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: 'url("/images/pattern.png")',
    opacity: 0.1,
    zIndex: 1,
  },
}));

const FeatureCard = ({ icon, title, description }) => (
  <Card
    component={motion.div}
    whileHover={{ y: -8, boxShadow: 3 }}
    sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: 3,
      },
    }}
  >
    <CardContent sx={{ flexGrow: 1 }}>
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: '12px',
          bgcolor: 'primary.light',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 2,
          color: 'primary.contrastText',
        }}
      >
        {React.cloneElement(icon, { sx: { fontSize: 32 } })}
      </Box>
      <Typography variant="h6" component="h3" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    </CardContent>
  </Card>
);

const ServiceCard = ({ title, description, icon, color }) => (
  <Card
    component={motion.div}
    whileHover={{ y: -5 }}
    sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      borderLeft: `4px solid ${color}`,
      transition: 'transform 0.3s ease-in-out',
    }}
  >
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            bgcolor: alpha(color, 0.1),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mr: 2,
            color: color,
          }}
        >
          {icon}
        </Box>
        <Typography variant="h6" component="h3">
          {title}
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    </CardContent>
  </Card>
);

const ProjectCard = ({ title, description, image, tags }) => (
  <Card
    component={motion.div}
    whileHover={{ y: -5 }}
    sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      transition: 'transform 0.3s ease-in-out',
    }}
  >
    <CardMedia
      component="img"
      height="200"
      image={image}
      alt={title}
      sx={{
        objectFit: 'cover',
        transition: 'transform 0.5s ease',
        '&:hover': {
          transform: 'scale(1.05)',
        },
      }}
    />
    <CardContent sx={{ flexGrow: 1 }}>
      <Typography variant="h6" component="h3" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        {description}
      </Typography>
      <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: 'wrap', gap: 1 }}>
        {tags.map((tag, index) => (
          <Chip
            key={index}
            label={tag}
            size="small"
            sx={{ fontSize: '0.7rem' }}
          />
        ))}
      </Stack>
    </CardContent>
    <CardActions sx={{ p: 2, pt: 0 }}>
      <Button
        size="small"
        color="primary"
        endIcon={<ArrowForward />}
        component={RouterLink}
        to="/portfolio"
      >
        View Project
      </Button>
    </CardActions>
  </Card>
);

const ScrollTop = (props) => {
  const { children } = props;
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  });

  const handleClick = (event) => {
    const anchor = (event.target.ownerDocument || document).querySelector(
      '#back-to-top-anchor'
    );

    if (anchor) {
      anchor.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <Zoom in={trigger}>
      <Box
        onClick={handleClick}
        role="presentation"
        sx={{ position: 'fixed', bottom: 32, right: 32 }}
      >
        {children}
      </Box>
    </Zoom>
  );
};

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const features = [
    {
      icon: <RocketLaunch />,
      title: 'Fast Development',
      description:
        'We deliver high-quality solutions with agile methodologies and modern technologies.',
    },
    {
      icon: <Code />,
      title: 'Clean Code',
      description:
        'Our code is well-structured, documented, and follows best practices.',
    },
    {
      icon: <Devices />,
      title: 'Responsive Design',
      description:
        'Perfect display on any device, from mobile phones to large desktops.',
    },
    {
      icon: <Cloud />,
      title: 'Cloud Solutions',
      description:
        'Scalable and secure cloud infrastructure for your applications.',
    },
  ];

  const services = [
    {
      title: 'Web Development',
      description:
        'Custom web applications built with modern frameworks like React, Next.js, and Node.js.',
      icon: <Code />,
      color: theme.palette.primary.main,
    },
    {
      title: 'Mobile Apps',
      description:
        'Cross-platform mobile applications using React Native and Flutter.',
      icon: <Devices />,
      color: theme.palette.secondary.main,
    },
    {
      title: 'UI/UX Design',
      description:
        'Beautiful and intuitive user interfaces that enhance user experience.',
      icon: <Security />,
      color: theme.palette.success.main,
    },
  ];

  const projects = [
    {
      title: 'E-commerce Platform',
      description:
        'A full-featured e-commerce platform with payment integration and inventory management.',
      image: '/images/project1.jpg',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    },
    {
      title: 'Task Management App',
      description:
        'A collaborative task management application for teams to track projects and deadlines.',
      image: '/images/project2.jpg',
      tags: ['React', 'Firebase', 'Material-UI'],
    },
    {
      title: 'Health & Fitness Tracker',
      description:
        'A mobile app to track workouts, nutrition, and health metrics with analytics.',
      image: '/images/project3.jpg',
      tags: ['React Native', 'GraphQL', 'AWS'],
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Chip
                  label="Innovative Solutions"
                  color="secondary"
                  sx={{ mb: 2, fontWeight: 'bold' }}
                />
                <Typography
                  variant="h2"
                  component="h1"
                  gutterBottom
                  sx={{
                    fontWeight: 800,
                    color: 'common.white',
                    mb: 3,
                  }}
                >
                  Transforming Ideas Into{' '}
                  <Box
                    component="span"
                    sx={{ color: 'secondary.main', display: 'inline-block' }}
                  >
                    Digital Reality
                  </Box>
                </Typography>
                <Typography
                  variant="h6"
                  component="p"
                  sx={{
                    mb: 4,
                    opacity: 0.9,
                    maxWidth: '90%',
                  }}
                >
                  We create custom software solutions that help businesses grow
                  and succeed in the digital world.
                </Typography>
                <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
                  <Button
                    variant="contained"
                    color="secondary"
                    size="large"
                    component={RouterLink}
                    to="/contact"
                    endIcon={<ArrowForward />}
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="outlined"
                    color="inherit"
                    size="large"
                    startIcon={<PlayCircleOutline />}
                    sx={{
                      color: 'common.white',
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                      '&:hover': {
                        borderColor: 'common.white',
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                      },
                    }}
                  >
                    Watch Demo
                  </Button>
                </Stack>
                <Stack
                  direction="row"
                  spacing={3}
                  alignItems="center"
                  sx={{ mt: 4 }}
                >
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      100+
                    </Typography>
                    <Typography variant="body2">Projects Completed</Typography>
                  </Box>
                  <Divider orientation="vertical" flexItem />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      50+
                    </Typography>
                    <Typography variant="body2">Happy Clients</Typography>
                  </Box>
                  <Divider orientation="vertical" flexItem />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      10+
                    </Typography>
                    <Typography variant="body2">Years Experience</Typography>
                  </Box>
                </Stack>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Box
                  component="img"
                  src="/images/hero-illustration.svg"
                  alt="Hero Illustration"
                  sx={{
                    width: '100%',
                    height: 'auto',
                    maxWidth: '100%',
                  }}
                />
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* Features Section */}
      <Box sx={{ py: 10, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Chip
              label="Why Choose Us"
              color="primary"
              sx={{ mb: 2, fontWeight: 'bold' }}
            />
            <Typography variant="h3" component="h2" gutterBottom>
              We Deliver Excellence
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ maxWidth: '700px', mx: 'auto' }}
            >
              Our team of experts is dedicated to delivering high-quality
              solutions that drive results.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <FeatureCard {...feature} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Services Section */}
      <Box sx={{ py: 10, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Chip
              label="Our Services"
              color="secondary"
              sx={{ mb: 2, fontWeight: 'bold' }}
            />
            <Typography variant="h3" component="h2" gutterBottom>
              What We Offer
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ maxWidth: '700px', mx: 'auto' }}
            >
              We provide a wide range of services to help your business grow in
              the digital world.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {services.map((service, index) => (
              <Grid item xs={12} md={4} key={index}>
                <ServiceCard {...service} />
              </Grid>
            ))}
          </Grid>

          <Box textAlign="center" mt={6}>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              endIcon={<ArrowForward />}
              component={RouterLink}
              to="/services"
            >
              View All Services
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Portfolio Section */}
      <Box sx={{ py: 10, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Chip
              label="Our Work"
              color="primary"
              sx={{ mb: 2, fontWeight: 'bold' }}
            />
            <Typography variant="h3" component="h2" gutterBottom>
              Featured Projects
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ maxWidth: '700px', mx: 'auto' }}
            >
              Take a look at some of our recent projects and see how we've helped
              our clients succeed.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {projects.map((project, index) => (
              <Grid item xs={12} md={4} key={index}>
                <ProjectCard {...project} />
              </Grid>
            ))}
          </Grid>

          <Box textAlign="center" mt={6}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ArrowForward />}
              component={RouterLink}
              to="/portfolio"
            >
              View All Projects
            </Button>
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 10, bgcolor: 'primary.main', color: 'common.white' }}>
        <Container maxWidth="md">
          <Box textAlign="center">
            <Typography variant="h3" component="h2" gutterBottom>
              Ready to Start Your Project?
            </Typography>
            <Typography
              variant="h6"
              sx={{ mb: 4, opacity: 0.9, maxWidth: '700px', mx: 'auto' }}
            >
              Let's discuss how we can help you achieve your goals and take your
              business to the next level.
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              endIcon={<ArrowForward />}
              component={RouterLink}
              to="/contact"
              sx={{
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 'bold',
              }}
            >
              Get in Touch
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Scroll to Top Button */}
      <ScrollTop>
        <Fab color="primary" size="medium" aria-label="scroll back to top">
          <KeyboardArrowUp />
        </Fab>
      </ScrollTop>
    </Box>
  );
};

export default Home;
