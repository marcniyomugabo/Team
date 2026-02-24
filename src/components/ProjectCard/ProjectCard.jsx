import React from 'react';
import { Card, CardContent, Typography, Box, CardActionArea, Chip, useTheme } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProjectCard = ({ 
  image, 
  title, 
  description, 
  tags = [], 
  to, 
  delay = 0,
  featured = false 
}) => {
  const theme = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      whileHover={{ y: -5 }}
      style={{ height: '100%' }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 2,
          overflow: 'hidden',
          boxShadow: '0 4px 20px 0 rgba(0,0,0,0.05)',
          transition: 'transform 0.3s, box-shadow 0.3s',
          '&:hover': {
            boxShadow: '0 16px 50px 0 rgba(59,130,246,0.15), 0 8px 25px 0 rgba(59,130,246,0.1), inset 0 1px 0 rgba(255,255,255,0.2)',
            transform: 'translateY(-6px) scale(1.02)',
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
          }}
        >
          <Box
            sx={{
              width: '100%',
              height: featured ? 240 : 180,
              overflow: 'hidden',
              position: 'relative',
              '&:after': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%)',
                opacity: 0.7,
                transition: 'opacity 0.3s',
              },
              '&:hover:after': {
                opacity: 0.8,
              },
            }}
          >
            <Box
              component="img"
              src={image || '/placeholder-project.jpg'}
              alt={title}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s',
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
            />
            {featured && (
              <Chip
                label="Featured"
                color="secondary"
                size="small"
                sx={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  fontWeight: 'bold',
                  zIndex: 1,
                }}
              />
            )}
          </Box>
          
          <CardContent 
            sx={{
              flexGrow: 1,
              width: '100%',
              p: 3,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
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
            
            <Box sx={{ mt: 'auto', pt: 1 }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                {tags.slice(0, 3).map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    size="small"
                    sx={{
                      backgroundColor: 'action.selected',
                      color: 'text.secondary',
                      fontSize: '0.7rem',
                      height: 24,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: 'primary.light',
                        color: 'primary.contrastText',
                        transform: 'scale(1.05)',
                      },
                    }}
                  />
                ))}
                {tags.length > 3 && (
                  <Chip
                    label={`+${tags.length - 3}`}
                    size="small"
                    sx={{
                      backgroundColor: 'action.hover',
                      color: 'text.secondary',
                      fontSize: '0.7rem',
                      height: 24,
                    }}
                  />
                )}
              </Box>
              
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  color: 'primary.main',
                  fontWeight: 600,
                  fontSize: '0.875rem',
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
                View Project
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
            </Box>
          </CardContent>
        </CardActionArea>
      </Card>
    </motion.div>
  );
};

export default ProjectCard;
