import React from 'react';
import { Container, Box, Typography, Grid, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';

// Components
import SectionTitle from '../components/UI/SectionTitle';
import ServiceCard from '../components/ServiceCard/ServiceCard';

// Icons
import WebIcon from '@mui/icons-material/Web';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import SecurityIcon from '@mui/icons-material/Security';
import CloudIcon from '@mui/icons-material/Cloud';
import CodeIcon from '@mui/icons-material/Code';
import DataObjectIcon from '@mui/icons-material/DataObject';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import StorageIcon from '@mui/icons-material/Storage';
import AnalyticsIcon from '@mui/icons-material/Analytics';

const Services = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const services = [
    {
      id: 'web',
      icon: <WebIcon />,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies like React, Next.js, and Node.js for optimal performance and user experience.',
      features: [
        'Responsive Design',
        'E-commerce Solutions',
        'Content Management Systems',
        'Progressive Web Apps',
        'API Integrations'
      ]
    },
    {
      id: 'mobile',
      icon: <PhoneAndroidIcon />,
      title: 'Mobile App Development',
      description: 'Cross-platform mobile applications for iOS and Android using React Native and Flutter, delivering native-like performance.',
      features: [
        'iOS & Android Apps',
        'Hybrid Mobile Apps',
        'UI/UX Design',
        'App Store Deployment',
        'API Integration'
      ]
    },
    {
      id: 'security',
      icon: <SecurityIcon />,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets and data from threats and vulnerabilities.',
      features: [
        'Security Audits',
        'Penetration Testing',
        'Data Encryption',
        'Security Training',
        'Incident Response'
      ]
    },
    {
      id: 'cloud',
      icon: <CloudIcon />,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and services to power your business applications with high availability.',
      features: [
        'Cloud Migration',
        'Serverless Architecture',
        'Cloud Security',
        'DevOps & CI/CD',
        'Managed Services'
      ]
    },
    {
      id: 'software',
      icon: <CodeIcon />,
      title: 'Custom Software',
      description: 'Tailored software solutions designed to meet your specific business requirements and workflows.',
      features: [
        'Enterprise Software',
        'Workflow Automation',
        'Business Process Management',
        'Custom CRM/ERP',
        'Legacy System Modernization'
      ]
    },
    {
      id: 'api',
      icon: <DataObjectIcon />,
      title: 'API Development',
      description: 'Robust and secure APIs to connect your applications and services with third-party platforms.',
      features: [
        'RESTful APIs',
        'GraphQL',
        'WebSockets',
        'API Documentation',
        'Third-party Integrations'
      ]
    },
    {
      id: 'ui-ux',
      icon: <DesignServicesIcon />,
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interfaces designed to enhance user experience and engagement.',
      features: [
        'User Research',
        'Wireframing & Prototyping',
        'Visual Design',
        'Usability Testing',
        'Design Systems'
      ]
    },
    {
      id: 'data',
      icon: <StorageIcon />,
      title: 'Data Solutions',
      description: 'Data management and analytics solutions to turn your data into actionable insights.',
      features: [
        'Data Warehousing',
        'Business Intelligence',
        'Data Visualization',
        'Big Data',
        'Machine Learning'
      ]
    },
    {
      id: 'analytics',
      icon: <AnalyticsIcon />,
      title: 'Analytics & AI',
      description: 'Advanced analytics and artificial intelligence solutions to drive data-driven decision making.',
      features: [
        'Predictive Analytics',
        'Machine Learning',
        'Natural Language Processing',
        'Computer Vision',
        'Chatbots & Virtual Assistants'
      ]
    }
  ];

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
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 800,
              mb: 3,
              lineHeight: 1.2,
            }}
          >
            Our Services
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
            Comprehensive technology solutions tailored to your business needs
          </Typography>
        </Container>
      </Box>

      {/* Services Grid */}
      <Container maxWidth="lg" sx={{ mb: 10 }}>
        <SectionTitle
          subtitle="What We Offer"
          title="Our Comprehensive Services"
          description="We provide end-to-end technology solutions to help your business grow and succeed in the digital world."
          align="center"
        />

        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} lg={4} key={service.id}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: Math.floor(index / 3) * 0.1 }}
              >
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  to={`/services#${service.id}`}
                >
                  <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                    <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: 'text.primary' }}>
                      Key Features:
                    </Typography>
                    <Box component="ul" sx={{ pl: 2, m: 0 }}>
                      {service.features.map((feature, i) => (
                        <Typography 
                          key={i} 
                          component="li" 
                          variant="body2" 
                          sx={{ mb: 0.5, color: 'text.secondary' }}
                        >
                          {feature}
                        </Typography>
                      ))}
                    </Box>
                  </Box>
                </ServiceCard>
              </motion.div>
            </Grid>
          ))}
        </Grid>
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
            title="Ready to get started?"
            description="Contact us today to discuss your project and how we can help you achieve your business goals."
            align="center"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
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
                fontSize: '1.1rem',
                fontWeight: 600,
              }}
            >
              Get a Free Consultation
            </Button>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default Services;
