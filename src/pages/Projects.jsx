import React, { useState } from 'react';
import { 
  Container, 
  Box, 
  Typography, 
  Grid, 
  Chip, 
  Button, 
  Tabs, 
  Tab, 
  useTheme, 
  useMediaQuery,
  Stack
} from '@mui/material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Components
import SectionTitle from '../components/UI/SectionTitle';
import ProjectCard from '../components/ProjectCard/ProjectCard';

// Icons
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import WebIcon from '@mui/icons-material/Web';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import DataObjectIcon from '@mui/icons-material/DataObject';

const Projects = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [activeTab, setActiveTab] = useState('all');
  const [visibleProjects, setVisibleProjects] = useState(6);

  const projects = [
    {
      id: 1,
      title: 'E-commerce Platform',
      description: 'A full-featured e-commerce platform with product management, shopping cart, and secure payment processing.',
      image: 'https://via.placeholder.com/600x400/1a237e/ffffff?text=E-commerce',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'web',
      featured: true,
      link: '/projects/ecommerce-platform'
    },
    {
      id: 2,
      title: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication and real-time transaction processing.',
      image: 'https://via.placeholder.com/600x400/0d47a1/ffffff?text=Banking+App',
      tags: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
      category: 'mobile',
      featured: true,
      link: '/projects/banking-app'
    },
    {
      id: 3,
      title: 'Healthcare Portal',
      description: 'Comprehensive patient management system with appointment scheduling and telemedicine capabilities.',
      image: 'https://via.placeholder.com/600x400/1565c0/ffffff?text=Healthcare',
      tags: ['Angular', 'NestJS', 'MongoDB', 'WebRTC'],
      category: 'web',
      featured: false,
      link: '/projects/healthcare-portal'
    },
    {
      id: 4,
      title: 'Fitness Tracker App',
      description: 'Mobile application for tracking workouts, nutrition, and health metrics with personalized recommendations.',
      image: 'https://via.placeholder.com/600x400/0277bd/ffffff?text=Fitness+App',
      tags: ['Flutter', 'Firebase', 'Google Fit API'],
      category: 'mobile',
      featured: false,
      link: '/projects/fitness-tracker'
    },
    {
      id: 5,
      title: 'Restaurant Management System',
      description: 'End-to-end solution for restaurant operations including order management, inventory, and analytics.',
      image: 'https://via.placeholder.com/600x400/00838f/ffffff?text=Restaurant',
      tags: ['Vue.js', 'Laravel', 'MySQL', 'Docker'],
      category: 'web',
      featured: true,
      link: '/projects/restaurant-system'
    },
    {
      id: 6,
      title: 'UI/UX Design System',
      description: 'Comprehensive design system with reusable components, patterns, and guidelines for consistent UI/UX.',
      image: 'https://via.placeholder.com/600x400/00695c/ffffff?text=Design+System',
      tags: ['Figma', 'Storybook', 'React'],
      category: 'design',
      featured: false,
      link: '/projects/design-system'
    },
    {
      id: 7,
      title: 'API Gateway',
      description: 'High-performance API gateway for managing, securing, and monitoring microservices architecture.',
      image: 'https://via.placeholder.com/600x400/2e7d32/ffffff?text=API+Gateway',
      tags: ['Node.js', 'Express', 'Kong', 'Redis'],
      category: 'api',
      featured: false,
      link: '/projects/api-gateway'
    },
    {
      id: 8,
      title: 'E-learning Platform',
      description: 'Interactive online learning platform with video courses, quizzes, and progress tracking.',
      image: 'https://via.placeholder.com/600x400/558b2f/ffffff?text=E-learning',
      tags: ['React', 'Django', 'PostgreSQL', 'AWS S3'],
      category: 'web',
      featured: false,
      link: '/projects/elearning-platform'
    },
    {
      id: 9,
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for tracking social media metrics and engagement across multiple platforms.',
      image: 'https://via.placeholder.com/600x400/ef6c00/ffffff?text=Dashboard',
      tags: ['React', 'D3.js', 'Node.js', 'MongoDB'],
      category: 'web',
      featured: false,
      link: '/projects/social-dashboard'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', icon: <AllInclusiveIcon /> },
    { id: 'web', label: 'Web Applications', icon: <WebIcon /> },
    { id: 'mobile', label: 'Mobile Apps', icon: <PhoneIphoneIcon /> },
    { id: 'design', label: 'UI/UX Design', icon: <DesignServicesIcon /> },
    { id: 'api', label: 'API Development', icon: <DataObjectIcon /> },
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeTab);

  const loadMoreProjects = () => {
    setVisibleProjects(prev => Math.min(prev + 3, filteredProjects.length));
  };

  return (
    <Box sx={{ py: 8 }}>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 12,
          mb: 8,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 800,
                mb: 3,
                lineHeight: 1.2,
              }}
            >
              Our Portfolio
            </Typography>
            <Typography
              variant="h6"
              sx={{
                maxWidth: '700px',
                mx: 'auto',
                opacity: 0.9,
                fontWeight: 400,
                fontSize: { xs: '1.1rem', md: '1.25rem' },
              }}
            >
              Explore our latest work and see how we've helped businesses transform their ideas into reality.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mb: 10 }}>
        <SectionTitle
          subtitle="Our Work"
          title="Featured Projects"
          description="We take pride in delivering high-quality solutions that drive real business results. Here are some of our recent projects."
          align="center"
        />

        {/* Category Tabs */}
        <Box sx={{ mb: 6, overflowX: 'auto', '&::-webkit-scrollbar': { display: 'none' } }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => {
              setActiveTab(newValue);
              setVisibleProjects(6);
            }}
            variant={isMobile ? 'scrollable' : 'standard'}
            scrollButtons={isMobile ? 'auto' : false}
            allowScrollButtonsMobile
            sx={{
              '& .MuiTabs-indicator': {
                height: 4,
                borderRadius: '4px 4px 0 0',
              },
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                minHeight: 60,
                '&.Mui-selected': {
                  color: 'primary.main',
                },
              },
            }}
          >
            {categories.map((category) => (
              <Tab
                key={category.id}
                value={category.id}
                label={category.label}
                icon={category.icon}
                iconPosition="start"
                sx={{ minHeight: 60 }}
              />
            ))}
          </Tabs>
        </Box>

        {/* Projects Grid */}
        <Grid container spacing={4}>
          {filteredProjects.slice(0, visibleProjects).map((project, index) => (
            <Grid item xs={12} sm={6} lg={4} key={project.id}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: Math.floor(index / 3) * 0.1 }}
                style={{ height: '100%' }}
              >
                <ProjectCard
                  image={project.image}
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  to={project.link}
                  featured={project.featured}
                />
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Load More Button */}
        {visibleProjects < filteredProjects.length && (
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              onClick={loadMoreProjects}
              sx={{
                px: 6,
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
              }}
            >
              Load More Projects
            </Button>
          </Box>
        )}
      </Container>

      {/* CTA Section */}
      <Box 
        sx={{
          bgcolor: 'background.paper',
          py: 8,
          borderTop: '1px solid',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <SectionTitle
            title="Have a project in mind?"
            description="Let's discuss how we can help you bring your ideas to life with our expert development team."
            align="center"
          />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                color="primary"
                size="large"
                sx={{
                  px: 6,
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                Start a Project
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                component={Link}
                to="/services"
                variant="outlined"
                color="primary"
                size="large"
                sx={{
                  px: 6,
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                View Our Services
              </Button>
            </motion.div>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default Projects;
