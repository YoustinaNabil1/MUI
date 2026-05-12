import React from 'react';
import { TextField, InputAdornment } from '@mui/material';
import { getInputFieldStyle } from './MuiRegisterStyles';

export const MuiFormField = ({ name, label, icon, type = 'text', formik, isDarkMode, endAdornment }) => (
    <TextField
        fullWidth
        name={name}
        label={label}
        type={type}
        variant="outlined"
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched[name] && Boolean(formik.errors[name])}
        helperText={formik.touched[name] && formik.errors[name]}
        InputProps={{
            startAdornment: (
                <InputAdornment position="start" sx={{ color: isDarkMode ? '#90caf9' : '#1976d2' }}>
                    {icon}
                </InputAdornment>
            ),
            endAdornment: endAdornment
        }}
        sx={getInputFieldStyle(isDarkMode)}
    />
);