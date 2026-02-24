import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Grid, 
  Typography, 
  Tabs, 
  Tab, 
  useTheme, 
  useMediaQuery,
  Button,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import { motion } from 'framer-motion';
import { ExpandMore as ExpandMoreIcon, CheckCircle as CheckCircleIcon } from '@mui/icons-material';
import SectionTitle from '../../components/UI/SectionTitle';
import services from '../../data/services';

const ServiceList = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [activeTab, setActiveTab] = useState('all');
  const [expanded, setExpanded] = useState(0);

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'development', label: 'Development' },
    { id: 'design', label: 'Design' },
    { id: 'security', label: 'Security' },
    { id: 'infrastructure', label: 'Infrastructure' },
    { id: 'analytics', label: 'Analytics' }
  ];

  const filteredServices = activeTab === 'all' 
    ? services 
    : services.filter(service => service.category === activeTab);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.6,
        ease: 'easeOut'
      }
    })
  };

  const ServiceCard = ({ service, index }) => (
    <Grid item xs={12} md={6} lg={4}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
        custom={index}
        style={{ height: '100%' }}
      >
        <Paper 
          elevation={2}
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: '12px',
            overflow: 'hidden',
            transition: 'transform 0.3s, box-shadow 0.3s',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: theme.shadows[8],
            },
          }}
        >
          <Box 
            sx={{
              p: 4,
              bgcolor: 'primary.main',
              color: 'white',
              minHeight: '180px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
              '&:after': {
                content: '""',
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)',
                zIndex: 1,
              }
            }}
          >
            <Box 
              sx={{ 
                fontSize: '3rem', 
                mb: 2,
                zIndex: 2,
                display: 'flex',
                justifyContent: 'center'
              }}
            >
              {service.icon}
            </Box>
            <Typography 
              variant="h4" 
              component="h3" 
              sx={{ 
                fontWeight: 700, 
                mb: 1,
                zIndex: 2,
                fontSize: '1.5rem'
              }}
            >
              {service.title}
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                opacity: 0.9,
                zIndex: 2,
                fontSize: '0.95rem'
              }}
            >
              {service.description}
            </Typography>
          </Box>
          
          <Box sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <Typography 
              variant="subtitle2" 
              sx={{ 
                fontWeight: 600, 
                mb: 2, 
                color: 'text.primary',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
              Key Features:
            </Typography>
            
            <List dense disablePadding sx={{ mb: 'auto' }}>
              {service.features.map((feature, i) => (
                <ListItem key={i} disableGutters>
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <Box 
                      sx={{ 
                        width: 6, 
                        height: 6, 
                        borderRadius: '50%', 
                        bgcolor: 'primary.main' 
                      }} 
                    />
                  </ListItemIcon>
                  <ListItemText 
                    primary={feature} 
                    primaryTypographyProps={{ 
                      variant: 'body2',
                      color: 'text.secondary'
                    }} 
                  />
                </ListItem>
              ))}
            </List>
            
            <Button 
              variant="outlined" 
              color="primary" 
              fullWidth 
              sx={{ 
                mt: 3,
                alignSelf: 'flex-end',
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: '8px',
                py: 1,
                '&:hover': {
                  bgcolor: 'primary.light',
                  color: 'primary.contrastText',
                }
              }}
            >
              Learn More
            </Button>
          </Box>
        </Paper>
      </motion.div>
    </Grid>
  );

  const MobileServiceAccordion = ({ service, index }) => (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeInUp}
      custom={index}
      style={{ width: '100%', marginBottom: '16px' }}
    >
      <Accordion 
        expanded={expanded === index}
        onChange={handleAccordionChange(index)}
        elevation={2}
        sx={{
          borderRadius: '12px !important',
          overflow: 'hidden',
          '&:before': {
            display: 'none',
          },
          '&.Mui-expanded': {
            margin: '16px 0',
          },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`panel${index}bh-content`}
          id={`panel${index}bh-header`}
          sx={{
            bgcolor: expanded === index ? 'primary.main' : 'background.paper',
            color: expanded === index ? 'white' : 'text.primary',
            minHeight: '80px !important',
            '& .MuiAccordionSummary-content': {
              alignItems: 'center',
              '&.Mui-expanded': {
                margin: '12px 0',
              },
            },
            '& .MuiSvgIcon-root': {
              color: expanded === index ? 'white' : 'inherit',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <Box sx={{ 
              mr: 2, 
              fontSize: '2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '50px',
              height: '50px',
              borderRadius: '12px',
              bgcolor: expanded === index ? 'rgba(255,255,255,0.2)' : 'primary.light',
              color: expanded === index ? 'white' : 'primary.main',
            }}>
              {service.icon}
            </Box>
            <Typography sx={{ fontWeight: 600, fontSize: '1.1rem' }}>
              {service.title}
            </Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          <Box sx={{ p: 3 }}>
            <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
              {service.description}
            </Typography>
            
            <Typography 
              variant="subtitle2" 
              sx={{ 
                fontWeight: 600, 
                mb: 2, 
                color: 'text.primary',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
              Key Features:
            </Typography>
            
            <List dense disablePadding sx={{ mb: 3 }}>
              {service.features.map((feature, i) => (
                <ListItem key={i} disableGutters>
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <Box 
                      sx={{ 
                        width: 6, 
                        height: 6, 
                        borderRadius: '50%', 
                        bgcolor: 'primary.main' 
                      }} 
                    />
                  </ListItemIcon>
                  <ListItemText 
                    primary={feature} 
                    primaryTypographyProps={{ 
                      variant: 'body2',
                      color: 'text.secondary'
                    }} 
                  />
                </ListItem>
              ))}
            </List>
            
            <Button 
              variant="outlined" 
              color="primary" 
              fullWidth 
              sx={{ 
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: '8px',
                py: 1,
              }}
            >
              Learn More
            </Button>
          </Box>
        </AccordionDetails>
      </Accordion>
    </motion.div>
  );

  return (
    <Box component="section" sx={{ py: 10, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <SectionTitle
          subtitle="Our Services"
          title="What We Offer"
          description="We provide comprehensive digital solutions to help your business grow in the digital landscape."
          align="center"
          sx={{ mb: 6 }}
        />

        {/* Category Tabs */}
        <Box 
          sx={{ 
            mb: 6,
            display: 'flex',
            justifyContent: 'center',
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant={isMobile ? 'scrollable' : 'standard'}
            scrollButtons={isMobile ? 'auto' : false}
            allowScrollButtonsMobile
            textColor="primary"
            indicatorColor="primary"
            sx={{
              '& .MuiTabs-flexContainer': {
                gap: isMobile ? 0 : 2,
              },
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                minWidth: 'auto',
                px: isMobile ? 2 : 3,
                '&.Mui-selected': {
                  color: 'primary.main',
                },
              },
            }}
          >
            {categories.map((category) => (
              <Tab 
                key={category.id} 
                label={category.label} 
                value={category.id} 
                sx={{
                  minHeight: '60px',
                }}
              />
            ))}
          </Tabs>
        </Box>

        {/* Services Grid */}
        {!isMobile ? (
          <Grid container spacing={4}>
            {filteredServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </Grid>
        ) : (
          <Box>
            {filteredServices.map((service, index) => (
              <MobileServiceAccordion key={service.id} service={service} index={index} />
            ))}
          </Box>
        )}

        {/* CTA */}
        <Box 
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          sx={{
            mt: 10,
            p: 4,
            borderRadius: '12px',
            bgcolor: 'primary.main',
            color: 'white',
            textAlign: 'center',
            backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Typography variant="h4" component="h3" sx={{ mb: 2, fontWeight: 700 }}>
            Ready to start your project?
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, maxWidth: '700px', mx: 'auto', opacity: 0.9 }}>
            Let's discuss how we can help you achieve your business goals with our expert team and innovative solutions.
          </Typography>
          <Button 
            variant="contained" 
            color="secondary" 
            size="large"
            sx={{
              px: 6,
              py: 1.5,
              fontWeight: 600,
              textTransform: 'none',
              borderRadius: '8px',
              '&:hover': {
                bgcolor: 'secondary.dark',
              }
            }}
          >
            Get a Free Consultation
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default ServiceList;
