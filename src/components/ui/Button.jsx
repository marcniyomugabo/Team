import React from 'react';
import { Button as MuiButton } from '@mui/material';
import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  fullWidth = false,
  startIcon,
  endIcon,
  onClick,
  disabled = false,
  loading = false,
  sx = {},
  ...props
}) => {
  const buttonVariants = {
    hover: {
      scale: 1.03,
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  const buttonSx = {
    textTransform: 'none',
    fontWeight: 600,
    letterSpacing: '0.5px',
    borderRadius: '50px',
    boxShadow: 'none',
    '&:hover': {
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    },
    ...(size === 'small' && {
      padding: '6px 20px',
      fontSize: '0.8125rem',
    }),
    ...(size === 'medium' && {
      padding: '8px 24px',
      fontSize: '0.9375rem',
    }),
    ...(size === 'large' && {
      padding: '12px 32px',
      fontSize: '1rem',
    }),
    ...(variant === 'outlined' && {
      borderWidth: '2px',
      '&:hover': {
        borderWidth: '2px',
      },
    }),
    ...sx,
  };

  return (
    <motion.div
      whileHover={!disabled ? 'hover' : {}}
      whileTap={!disabled ? 'tap' : {}}
      variants={buttonVariants}
      style={fullWidth ? { width: '100%' } : { display: 'inline-flex' }}
    >
      <MuiButton
        variant={variant}
        color={color}
        size={size}
        fullWidth={fullWidth}
        startIcon={startIcon}
        endIcon={endIcon}
        onClick={onClick}
        disabled={disabled || loading}
        sx={buttonSx}
        {...props}
      >
        {loading ? (
          <>
            <span style={{ opacity: 0 }}>{children}</span>
            <div style={{ position: 'absolute' }}>
              <div className="spinner" style={{
                width: '20px',
                height: '20px',
                border: '2px solid rgba(255,255,255,0.3)',
                borderRadius: '50%',
                borderTopColor: 'white',
                animation: 'spin 1s ease-in-out infinite',
              }} />
            </div>
          </>
        ) : (
          children
        )}
      </MuiButton>
    </motion.div>
  );
};

export default Button;
