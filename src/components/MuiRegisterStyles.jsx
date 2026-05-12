import React from 'react';
import { GlobalStyles } from '@mui/material';

export const MuiRegisterStyles = ({ isDarkMode }) => (
    <GlobalStyles styles={{
        'input:-webkit-autofill': {
            WebkitBoxShadow: `0 0 0 1000px ${isDarkMode ? '#2c2c2c' : '#f5f5f5'} inset !important`,
            WebkitTextFillColor: `${isDarkMode ? '#ffffff' : '#000000'} !important`,
            borderRadius: 'inherit',
        },
    }} />
);

export const getInputFieldStyle = (isDarkMode) => ({
    "& .MuiOutlinedInput-root": {
        bgcolor: isDarkMode ? '#2c2c2c' : '#f5f5f5',
        borderRadius: '12px',
        color: isDarkMode ? '#fff' : '#000',
        "& fieldset": { border: 'none' },
        "&.Mui-focused fieldset": {
            border: `1px solid ${isDarkMode ? '#90caf9' : '#1976d2'}`,
        },
    },
    "& .MuiInputLabel-root": { color: isDarkMode ? '#aaa' : '#666' },
    "& .MuiInputLabel-root.Mui-focused": { color: isDarkMode ? '#90caf9' : '#1976d2' },
    "& .MuiFormHelperText-root": { color: isDarkMode ? '#ff8a80' : '#d32f2f' }
});