import React from 'react';
import { Box, Button, Typography } from '@mui/material';

export const MuiPagination = ({ skip, limit, setSkip, isDarkMode }) => (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 8, gap: 3 }}>
        <Button
            variant="outlined"
            disabled={skip === 0}
            onClick={() => setSkip(prev => prev - limit)}
            sx={{ borderRadius: '20px', color: isDarkMode ? 'white' : 'black', borderColor: isDarkMode ? 'white' : 'black' }}
        >
            Prev
        </Button>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            {Math.floor(skip / limit) + 1}
        </Typography>
        <Button
            variant="outlined"
            onClick={() => setSkip(prev => prev + limit)}
            sx={{ borderRadius: '20px', color: isDarkMode ? 'white' : 'black', borderColor: isDarkMode ? 'white' : 'black' }}
        >
            Next
        </Button>
    </Box>
);