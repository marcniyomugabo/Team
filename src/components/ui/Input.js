import React from 'react';
import { TextField, InputAdornment, IconButton, FormHelperText } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Visibility, VisibilityOff } from '@mui/icons-material';

const StyledTextField = styled(TextField)(({ theme, fullWidth = true }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
    '& fieldset': {
      borderColor: theme.palette.grey[300],
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
      borderWidth: '1px',
    },
  },
  '& .MuiInputLabel-root': {
    color: theme.palette.text.secondary,
    '&.Mui-focused': {
      color: theme.palette.primary.main,
    },
  },
  '& .MuiInputBase-input': {
    padding: '12px 14px',
  },
  '& .MuiInputLabel-shrink': {
    transform: 'translate(14px, -6px) scale(0.75)',
  },
  width: fullWidth ? '100%' : 'auto',
  marginBottom: theme.spacing(2),
}));

const Input = ({
  label,
  type = 'text',
  error,
  helperText,
  startAdornment,
  endAdornment,
  showPasswordToggle = false,
  ...props
}) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const getInputProps = () => {
    const inputProps = {};
    
    if (startAdornment) {
      inputProps.startAdornment = (
        <InputAdornment position="start">
          {startAdornment}
        </InputAdornment>
      );
    }

    if (type === 'password' && showPasswordToggle) {
      inputProps.endAdornment = (
        <InputAdornment position="end">
          <IconButton
            aria-label="toggle password visibility"
            onClick={handleClickShowPassword}
            onMouseDown={handleMouseDownPassword}
            edge="end"
            size="large"
          >
            {showPassword ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>
      );
    } else if (endAdornment) {
      inputProps.endAdornment = (
        <InputAdornment position="end">
          {endAdornment}
        </InputAdornment>
      );
    }

    return inputProps;
  };

  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <>
      <StyledTextField
        label={label}
        type={inputType}
        variant="outlined"
        error={!!error}
        InputProps={getInputProps()}
        {...props}
      />
      {helperText && (
        <FormHelperText error={!!error} style={{ marginTop: -8, marginBottom: 12 }}>
          {helperText}
        </FormHelperText>
      )}
    </>
  );
};

export default Input;
