import React from 'react';
import { Button as MuiButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import { CircularProgress } from '@mui/material';

const StyledButton = styled(MuiButton)(({ theme, variant, size, fullWidth }) => ({
  textTransform: 'none',
  borderRadius: '8px',
  fontWeight: 600,
  padding: theme.spacing(1, 3),
  boxShadow: 'none',
  '&:hover': {
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  },
  ...(size === 'small' && {
    padding: theme.spacing(0.5, 2),
    fontSize: '0.875rem',
  }),
  ...(size === 'large' && {
    padding: theme.spacing(1.25, 4),
    fontSize: '1.1rem',
  }),
  ...(fullWidth && {
    width: '100%',
  }),
  ...(variant === 'outlined' && {
    borderWidth: '2px',
    '&:hover': {
      borderWidth: '2px',
    },
  }),
}));

const Button = ({
  children,
  loading = false,
  startIcon,
  endIcon,
  loadingPosition = 'start',
  ...props
}) => {
  return (
    <StyledButton
      {...props}
      disabled={loading || props.disabled}
      startIcon={
        loading && loadingPosition === 'start' ? (
          <CircularProgress size={20} color="inherit" />
        ) : (
          startIcon
        )
      }
      endIcon={
        loading && loadingPosition === 'end' ? (
          <CircularProgress size={20} color="inherit" />
        ) : (
          endIcon
        )
      }
    >
      {loading && loadingPosition === 'center' ? (
        <CircularProgress size={24} color="inherit" />
      ) : (
        children
      )}
    </StyledButton>
  );
};

export default Button;
