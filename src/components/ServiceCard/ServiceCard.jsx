import React from 'react';
import { Card, CardContent, Typography, Box, CardActionArea, useTheme } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ServiceCard = ({ icon, title, description, to, delay = 0 }) => {
  const theme = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 2,
          boxShadow: '0 4px 20px 0 rgba(0,0,0,0.05)',
          transition: 'transform 0.3s, box-shadow 0.3s',
          '&:hover': {
            boxShadow: '0 12px 40px 0 rgba(59,130,246,0.15), 0 8px 25px 0 rgba(59,130,246,0.1), inset 0 1px 0 rgba(255,255,255,0.2)',
            transform: 'translateY(-4px) scale(1.02)',
          },
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <CardActionArea
          component={to ? Link : 'div'}
          to={to}
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
            p: 3,
          }}
        >
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: 2,
              backgroundColor: 'primary.light',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 3,
              color: 'primary.contrastText',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'scale(1.1) rotate(5deg)',
                backgroundColor: 'primary.main',
                boxShadow: '0 8px 25px rgba(25, 118, 210, 0.3)',
              },
              '& svg': {
                fontSize: 32,
                transition: 'transform 0.3s ease',
              },
            }}
          >
            {icon}
          </Box>
          
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontWeight: 700,
              mb: 1.5,
              color: 'text.primary',
              transition: 'all 0.3s ease',
              '&:hover': {
                color: 'primary.main',
                transform: 'translateX(4px)',
              },
            }}
          >
            {title}
          </Typography>
          
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              flexGrow: 1,
            }}
          >
            {description}
          </Typography>
          
          {to && (
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                color: 'primary.main',
                fontWeight: 600,
                fontSize: '0.875rem',
                mt: 'auto',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                padding: '4px 8px',
                borderRadius: 1,
                '&:hover': {
                  backgroundColor: 'primary.light',
                  color: 'primary.contrastText',
                  transform: 'translateX(8px)',
                  '& .arrow': {
                    transform: 'translateX(8px) scale(1.2)',
                  },
                },
              }}
            >
              Learn more
              <Box
                className="arrow"
                component="span"
                sx={{
                  display: 'inline-flex',
                  ml: 0.5,
                  transition: 'transform 0.2s',
                }}
              >
                →
              </Box>
            </Box>
          )}
        </CardActionArea>
      </Card>
    </motion.div>
  );
};

export default ServiceCard;
