import { Button } from '@mui/material';

export const MuiButtons = ({ children, isDarkMode, ...props }) => (
    <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{
            py: 2,
            borderRadius: '50px',
            fontWeight: 'bold',
            fontSize: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            bgcolor: isDarkMode ? '#90caf9' : '#000',
            color: isDarkMode ? '#000' : '#fff',
            '&:hover': {
                bgcolor: isDarkMode ? '#42a5f5' : '#333',
            }
        }}
        {...props}
    >
        {children}
    </Button>
);