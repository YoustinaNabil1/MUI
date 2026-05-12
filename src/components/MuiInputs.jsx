import { TextField } from '@mui/material';

export const MuiInputs = ({ name, label, values, handleChange, handleBlur, touched, errors, sx, ...props }) => (
    <TextField
        fullWidth
        name={name}
        label={label}
        variant="outlined"
        value={values[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched[name] && Boolean(errors[name])}
        helperText={touched[name] && errors[name]}
        sx={sx}
        {...props}
    />
);