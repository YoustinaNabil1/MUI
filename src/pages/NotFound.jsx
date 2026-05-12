import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';

function NotFound() {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifycontent: 'center',
                minHeight: '80vh',
                textAlign: 'center',
                px: 2
            }}
        >
            <Typography
                variant="h1"
                sx={{
                    fontWeight: 800,
                    color: 'grey.300',
                    fontSize: { xs: '5rem', md: '8rem' },
                    lineHeight: 1
                }}
            >
                404
            </Typography>

            <Typography
                variant="h6"
                sx={{
                    fontWeight: 600,
                    mt: 1,
                    opacity: 0.8
                }}
            >
                Page Not Found
            </Typography>

            <Button
                component={Link}
                to="/"
                sx={{
                    mt: 3,
                    textTransform: 'none',
                    textDecoration: 'underline',
                    fontSize: '1rem',
                    color: '#1976d2',
                    '&:hover': {
                        textDecoration: 'underline',
                        bgcolor: 'transparent'
                    }
                }}
            >
                return to home page
            </Button>
        </Box>
    );
}

export default NotFound;