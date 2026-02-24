import React from 'react';
import { Box, Container, useTheme } from '@mui/material';
import { motion } from 'framer-motion';

// Components
import Hero from '../components/Hero/Hero.jsx';
import SectionTitle from '../components/UI/SectionTitle';
import ServiceCard from '../components/ServiceCard/ServiceCard';
import ProjectCard from '../components/ProjectCard/ProjectCard';

// Icons
import WebIcon from '@mui/icons-material/Web';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import SecurityIcon from '@mui/icons-material/Security';
import CloudIcon from '@mui/icons-material/Cloud';
import CodeIcon from '@mui/icons-material/Code';
import DataObjectIcon from '@mui/icons-material/DataObject';

const Home = () => {
  const theme = useTheme();

  const services = [
    {
      icon: <WebIcon />,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies for optimal performance and user experience.',
      to: '/services#web'
    },
    {
      icon: <PhoneAndroidIcon />,
      title: 'Mobile Apps',
      description: 'Cross-platform mobile applications for iOS and Android using React Native and Flutter.',
      to: '/services#mobile'
    },
    {
      icon: <SecurityIcon />,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets and data from threats.',
      to: '/services#security'
    },
    {
      icon: <CloudIcon />,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and services to power your business applications.',
      to: '/services#cloud'
    },
    {
      icon: <CodeIcon />,
      title: 'Custom Software',
      description: 'Tailored software solutions designed to meet your specific business requirements.',
      to: '/services#software'
    },
    {
      icon: <DataObjectIcon />,
      title: 'API Development',
      description: 'Robust and secure APIs to connect your applications and services.',
      to: '/services#api'
    },
  ];

  const featuredProjects = [
    {
      image: 'https://via.placeholder.com/600x400',
      title: 'E-commerce Platform',
      description: 'A full-featured e-commerce platform with payment integration and inventory management.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      to: '/projects/ecommerce-platform'
    },
    {
      image: 'https://via.placeholder.com/600x400',
      title: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication and real-time transactions.',
      tags: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
      to: '/projects/banking-app',
      featured: true
    },
    {
      image: 'https://via.placeholder.com/600x400',
      title: 'Healthcare Portal',
      description: 'Patient management system with appointment scheduling and telemedicine capabilities.',
      tags: ['Angular', 'NestJS', 'MongoDB', 'WebRTC'],
      to: '/projects/healthcare-portal'
    },
  ];

  return (
    <Box sx={{ overflowX: 'hidden' }}>
      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <Box component="section" sx={{ py: 10, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <SectionTitle
            subtitle="Our Services"
            title="What We Offer"
            description="We provide comprehensive digital solutions to help your business grow in the digital landscape."
          />
          
          <Box
            sx={{
              display: 'grid',
              gap: 4,
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                lg: 'repeat(3, 1fr)',
              },
            }}
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  to={service.to}
                  delay={index}
                />
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Featured Projects */}
      <Box component="section" sx={{ py: 10, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <SectionTitle
            subtitle="Our Work"
            title="Featured Projects"
            description="Explore some of our recent projects and see how we've helped our clients achieve their goals."
          />
          
          <Box
            sx={{
              display: 'grid',
              gap: 4,
              gridTemplateColumns: {
                xs: '1fr',
                md: 'repeat(2, 1fr)',
                lg: 'repeat(3, 1fr)',
              },
            }}
          >
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                style={{ height: '100%' }}
              >
                <ProjectCard
                  image={project.image}
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  to={project.to}
                  featured={project.featured}
                />
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Call to Action */}
      <Box component="section" sx={{ py: 10, bgcolor: 'primary.main', color: 'white' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <SectionTitle
            title="Ready to start your project?"
            color="white"
            sx={{ color: 'white' }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Typography variant="h6" sx={{ mb: 4, color: 'rgba(255,255,255,0.9)' }}>
              Let's discuss how we can help you achieve your goals with our expert team and innovative solutions.
            </Typography>
            <Button
              component={Link}
              to="/contact"
              variant="contained"
              color="secondary"
              size="large"
              sx={{
                px: 6,
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                '&:hover': {
                  backgroundColor: 'secondary.dark',
                },
              }}
            >
              Get Started
            </Button>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
