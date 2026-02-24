import React from 'react';
import { Box, Container, Grid, Typography, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';
import SectionTitle from '../../components/UI/SectionTitle';
import missionVision from '../../data/missionVision';

const AboutUsSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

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

  return (
    <Box component="section" sx={{ py: 10, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <SectionTitle
          subtitle="About Us"
          title="Who We Are"
          description="We are a team of passionate technologists dedicated to delivering exceptional digital solutions."
          align="center"
        />

        <Grid container spacing={6} sx={{ mb: 10 }}>
          <Grid item xs={12} md={6}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <Typography variant="h4" component="h3" sx={{ mb: 3, fontWeight: 700, color: 'text.primary' }}>
                Our Story
              </Typography>
              <Typography variant="body1" paragraph sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>
                Founded in 2010, Developer Alliance has grown from a small startup to a leading technology solutions provider. 
                Our journey began with a simple mission: to help businesses leverage technology to solve complex challenges 
                and achieve their goals.
              </Typography>
              <Typography variant="body1" paragraph sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>
                Over the years, we've had the privilege of working with startups, enterprises, and everything in between. 
                Our commitment to excellence and customer satisfaction has earned us a reputation for delivering high-quality 
                solutions on time and within budget.
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                Today, we continue to push the boundaries of what's possible with technology, helping our clients stay 
                ahead in an ever-evolving digital landscape.
              </Typography>
            </motion.div>
          </Grid>
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ 
                height: '100%',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: theme.shadows[10]
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                alt="Our Team" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  minHeight: isMobile ? '300px' : 'auto'
                }} 
              />
            </motion.div>
          </Grid>
        </Grid>

        {/* Mission & Vision */}
        <Box sx={{ mb: 10 }}>
          <SectionTitle
            subtitle="Our Core"
            title="Mission & Vision"
            align="center"
            sx={{ mb: 6 }}
          />
          
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                custom={0}
                style={{ height: '100%' }}
              >
                <Box 
                  sx={{ 
                    p: 4, 
                    height: '100%',
                    borderRadius: '12px',
                    bgcolor: 'background.paper',
                    boxShadow: theme.shadows[2],
                    borderLeft: `4px solid ${theme.palette.primary.main}`,
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: theme.shadows[8],
                    }
                  }}
                >
                  <Typography variant="h4" component="h3" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                    <Box component="span" sx={{ mr: 2, fontSize: '2rem' }}>{missionVision.mission.icon}</Box>
                    {missionVision.mission.title}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
                    {missionVision.mission.description}
                  </Typography>
                  <Box component="ul" sx={{ pl: 2, m: 0 }}>
                    {missionVision.mission.points.map((point, index) => (
                      <Box 
                        component="li" 
                        key={index}
                        sx={{ 
                          color: 'text.secondary', 
                          mb: 1,
                          position: 'relative',
                          pl: '1.5rem',
                          '&:before': {
                            content: '""',
                            position: 'absolute',
                            left: 0,
                            top: '0.6em',
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: theme.palette.primary.main
                          }
                        }}
                      >
                        {point}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </motion.div>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                custom={1}
                style={{ height: '100%' }}
              >
                <Box 
                  sx={{ 
                    p: 4, 
                    height: '100%',
                    borderRadius: '12px',
                    bgcolor: 'background.paper',
                    boxShadow: theme.shadows[2],
                    borderLeft: `4px solid ${theme.palette.secondary.main}`,
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: theme.shadows[8],
                    }
                  }}
                >
                  <Typography variant="h4" component="h3" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                    <Box component="span" sx={{ mr: 2, fontSize: '2rem' }}>{missionVision.vision.icon}</Box>
                    {missionVision.vision.title}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
                    {missionVision.vision.description}
                  </Typography>
                  <Box component="ul" sx={{ pl: 2, m: 0 }}>
                    {missionVision.vision.points.map((point, index) => (
                      <Box 
                        component="li" 
                        key={index}
                        sx={{ 
                          color: 'text.secondary', 
                          mb: 1,
                          position: 'relative',
                          pl: '1.5rem',
                          '&:before': {
                            content: '""',
                            position: 'absolute',
                            left: 0,
                            top: '0.6em',
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: theme.palette.secondary.main
                          }
                        }}
                      >
                        {point}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Box>

        {/* Core Values */}
        <Box>
          <SectionTitle
            subtitle="What We Stand For"
            title="Our Core Values"
            align="center"
            sx={{ mb: 6 }}
          />
          
          <Grid container spacing={3}>
            {missionVision.values.map((value, index) => (
              <Grid item xs={12} sm={6} lg={4} key={index}>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  custom={index}
                >
                  <Box 
                    sx={{ 
                      p: 4, 
                      height: '100%',
                      borderRadius: '12px',
                      bgcolor: 'background.paper',
                      boxShadow: theme.shadows[1],
                      transition: 'transform 0.3s, box-shadow 0.3s',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: theme.shadows[4],
                      }
                    }}
                  >
                    <Box 
                      sx={{ 
                        width: 60, 
                        height: 60, 
                        borderRadius: '12px',
                        bgcolor: 'primary.light',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 3,
                        fontSize: '2rem'
                      }}
                    >
                      {value.icon}
                    </Box>
                    <Typography variant="h5" component="h4" sx={{ mb: 2, fontWeight: 600 }}>
                      {value.title}
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                      {value.description}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutUsSection;
