import React from 'react';
import { Typography, Box, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';

const SectionTitle = ({
  title,
  subtitle,
  align = 'center',
  color = 'primary',
  maxWidth = '800px',
  sx = {},
  ...props
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        textAlign: align,
        maxWidth: maxWidth,
        mx: 'auto',
        mb: 6,
        px: isMobile ? 2 : 0,
        ...sx,
      }}
      {...props}
    >
      {subtitle && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="overline"
            component="span"
            sx={{
              color: `${color}.main`,
              fontWeight: 600,
              letterSpacing: '2px',
              display: 'inline-block',
              mb: 1,
              position: 'relative',
              '&:after': {
                content: '""',
                position: 'absolute',
                left: align === 'center' ? '50%' : '0',
                transform: align === 'center' ? 'translateX(-50%)' : 'none',
                bottom: -4,
                width: '40px',
                height: '2px',
                backgroundColor: theme.palette[color].main,
              },
            }}
          >
            {subtitle}
          </Typography>
        </motion.div>
      )}
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Typography
          variant="h3"
          component="h2"
          sx={{
            fontWeight: 700,
            color: 'text.primary',
            mb: 2,
            fontSize: {
              xs: '2rem',
              sm: '2.5rem',
              md: '3rem',
            },
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>
      </motion.div>
      
      {props.children && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              mt: 2,
              fontSize: '1.1rem',
              lineHeight: 1.7,
              maxWidth: '700px',
              mx: 'auto',
            }}
          >
            {props.children}
          </Typography>
        </motion.div>
      )}
    </Box>
  );
};

export default SectionTitle;
