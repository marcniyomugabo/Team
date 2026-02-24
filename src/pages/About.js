import React from 'react';
import { Box, Container, Grid, Typography, Avatar, Paper, Divider, useTheme } from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot } from '@mui/lab';
import { Code, Group, EmojiEvents, Security, Star } from '@mui/icons-material';

const StyledTimelineDot = styled(TimelineDot)(({ theme }) => ({
  width: 40,
  height: 40,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  boxShadow: theme.shadows[2],
}));

const TeamMember = ({ name, role, image, social }) => (
  <motion.div whileHover={{ y: -5 }}>
    <Paper elevation={0} sx={{ p: 3, height: '100%', borderRadius: 2 }}>
      <Box display="flex" flexDirection="column" alignItems="center" textAlign="center">
        <Avatar 
          src={image} 
          alt={name} 
          sx={{ width: 150, height: 150, mb: 2, border: '4px solid', borderColor: 'primary.main' }}
        />
        <Typography variant="h6" component="h3" gutterBottom>
          {name}
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          {role}
        </Typography>
        <Box display="flex" gap={2} mt={1}>
          {social.map((item, index) => (
            <a key={index} href={item.url} target="_blank" rel="noopener noreferrer">
              <item.icon color="primary" />
            </a>
          ))}
        </Box>
      </Box>
    </Paper>
  </motion.div>
);

const About = () => {
  const theme = useTheme();

  const stats = [
    { value: '100+', label: 'Projects Completed' },
    { value: '50+', label: 'Happy Clients' },
    { value: '10+', label: 'Years Experience' },
    { value: '30+', label: 'Team Members' },
  ];

  const team = [
    {
      name: 'John Doe',
      role: 'CEO & Founder',
      image: '/images/team/team1.jpg',
      social: [
        { icon: 'Twitter', url: '#' },
        { icon: 'LinkedIn', url: '#' },
        { icon: 'GitHub', url: '#' },
      ],
    },
    {
      name: 'Jane Smith',
      role: 'CTO',
      image: '/images/team/team2.jpg',
      social: [
        { icon: 'Twitter', url: '#' },
        { icon: 'LinkedIn', url: '#' },
        { icon: 'GitHub', url: '#' },
      ],
    },
    {
      name: 'Mike Johnson',
      role: 'Lead Developer',
      image: '/images/team/team3.jpg',
      social: [
        { icon: 'Twitter', url: '#' },
        { icon: 'LinkedIn', url: '#' },
        { icon: 'GitHub', url: '#' },
      ],
    },
    {
      name: 'Sarah Williams',
      role: 'UI/UX Designer',
      image: '/images/team/team4.jpg',
      social: [
        { icon: 'Twitter', url: '#' },
        { icon: 'Dribbble', url: '#' },
        { icon: 'Behance', url: '#' },
      ],
    },
  ];

  const timeline = [
    {
      year: '2010',
      title: 'Company Founded',
      description: 'Started as a small team of passionate developers',
      icon: <Code />,
    },
    {
      year: '2013',
      title: 'First Major Client',
      description: 'Landed our first enterprise client',
      icon: <Star />,
    },
    {
      year: '2016',
      title: 'Team Expansion',
      description: 'Expanded to 20+ team members',
      icon: <Group />,
    },
    {
      year: '2019',
      title: 'Security Certification',
      description: 'Achieved ISO 27001 certification',
      icon: <Security />,
    },
    {
      year: '2023',
      title: 'Award Winning',
      description: 'Recognized as Top Developer by Tech Awards',
      icon: <EmojiEvents />,
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          pt: 15,
          pb: 10,
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'url("/images/pattern.png")',
            opacity: 0.1,
            zIndex: 1,
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontWeight: 800,
                mb: 3,
                textAlign: 'center',
              }}
            >
              About Developer Alliance
            </Typography>
            <Typography
              variant="h6"
              sx={{
                maxWidth: '800px',
                mx: 'auto',
                textAlign: 'center',
                opacity: 0.9,
                mb: 4,
              }}
            >
              We are a team of passionate developers, designers, and problem-solvers dedicated to
              creating exceptional digital experiences.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: 8, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} justifyContent="center">
            {stats.map((stat, index) => (
              <Grid item xs={6} sm={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Box textAlign="center">
                    <Typography
                      variant="h3"
                      component="div"
                      sx={{
                        fontWeight: 800,
                        color: 'primary.main',
                        mb: 1,
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Our Story */}
      <Box sx={{ py: 10, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Typography
                  variant="h4"
                  component="h2"
                  sx={{ fontWeight: 700, mb: 3 }}
                >
                  Our Story
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  Founded in 2010, Developer Alliance started as a small team of passionate
                  developers with a shared vision of creating exceptional digital experiences.
                  Today, we've grown into a full-service digital agency with a team of
                  experts specializing in web development, mobile apps, and digital strategy.
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  Our journey has been marked by innovation, dedication, and a relentless
                  pursuit of excellence. We take pride in delivering solutions that not only
                  meet but exceed our clients' expectations.
                </Typography>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Box
                  component="img"
                  src="/images/about-story.jpg"
                  alt="Our Team"
                  sx={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: 2,
                    boxShadow: 3,
                  }}
                />
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Our Values */}
      <Box sx={{ py: 10, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
              Our Values
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '700px', mx: 'auto' }}>
              These principles guide everything we do and define who we are as a company.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                title: 'Innovation',
                description:
                  'We embrace change and constantly seek new ways to solve problems and improve our work.',
              },
              {
                title: 'Excellence',
                description:
                  'We are committed to delivering the highest quality in everything we do.',
              },
              {
                title: 'Integrity',
                description:
                  'We believe in honesty, transparency, and ethical business practices.',
              },
              {
                title: 'Collaboration',
                description:
                  'We work together as a team and with our clients to achieve the best results.',
              },
              {
                title: 'Customer Focus',
                description:
                  'We put our clients at the center of everything we do.',
              },
              {
                title: 'Continuous Learning',
                description:
                  'We are committed to personal and professional growth.',
              },
            ].map((value, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      height: '100%',
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: 3,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: '12px',
                        bgcolor: 'primary.light',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                        color: 'primary.contrastText',
                      }}
                    >
                      <Star />
                    </Box>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {value.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {value.description}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Our Team */}
      <Box sx={{ py: 10, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
              Meet Our Team
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '700px', mx: 'auto' }}>
              A team of passionate individuals dedicated to delivering exceptional results.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {team.map((member, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <TeamMember {...member} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Timeline */}
      <Box sx={{ py: 10, bgcolor: 'background.paper' }}>
        <Container maxWidth="md">
          <Box textAlign="center" mb={8}>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
              Our Journey
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Milestones in our company's history
            </Typography>
          </Box>

          <Timeline position="alternate">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TimelineItem>
                  <TimelineSeparator>
                    <StyledTimelineDot color="primary">
                      {item.icon}
                    </StyledTimelineDot>
                    {index < timeline.length - 1 && <TimelineConnector />}
                  </TimelineSeparator>
                  <TimelineContent sx={{ py: '12px', px: 2 }}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2,
                        bgcolor: 'background.default',
                        borderRadius: 2,
                      }}
                    >
                      <Typography variant="h6" component="span">
                        {item.year}
                      </Typography>
                      <Typography variant="h6" component="h3" gutterBottom>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.description}
                      </Typography>
                    </Paper>
                  </TimelineContent>
                </TimelineItem>
              </motion.div>
            ))}
          </Timeline>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 10,
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
              Want to Join Our Team?
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
              We're always looking for talented individuals to join our growing team.
            </Typography>
            <a
              href="/careers"
              style={{
                display: 'inline-block',
                backgroundColor: 'white',
                color: theme.palette.primary.main,
                padding: '12px 32px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 600,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
                },
              }}
            >
              View Open Positions
            </a>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default About;
