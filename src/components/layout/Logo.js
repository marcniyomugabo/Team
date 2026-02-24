import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Typography, useTheme } from '@mui/material';

const Logo = ({ variant = 'default', size = 'medium' }) => {
  const theme = useTheme();
  
  const sizes = {
    small: { width: 32, height: 32, fontSize: '1rem' },
    medium: { width: 40, height: 40, fontSize: '1.25rem' },
    large: { width: 48, height: 48, fontSize: '1.5rem' },
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none',
    '&:hover': {
      '& .logo-text': {
        color: theme.palette.primary.main,
      },
    },
  };

  const logoBoxStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
    bgcolor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    fontWeight: 'bold',
    mr: 1,
    ...(variant === 'dark' && {
      bgcolor: theme.palette.primary.dark,
    }),
    ...(variant === 'light' && {
      bgcolor: theme.palette.primary.light,
    }),
    ...sizes[size],
  };

  return (
    <Box component={RouterLink} to="/" sx={logoStyle}>
      <Box sx={logoBoxStyle}>
        <span style={{ fontSize: sizes[size].fontSize }}>DA</span>
      </Box>
      <Typography
        variant="h6"
        noWrap
        className="logo-text"
        sx={{
          fontWeight: 700,
          color: 'inherit',
          transition: 'color 0.3s ease',
          display: { xs: 'none', sm: 'block' },
        }}
      >
        Developer Alliance
      </Typography>
    </Box>
  );
};

export default Logo;
