import React from 'react';
import { Box, IconButton } from '@mui/material';
import { FavoriteBorder } from '@mui/icons-material';

export const MuiProductImage = ({ thumbnail, title, isDarkMode }) => (
    <Box sx={{
        position: { md: 'sticky' },
        top: 100,
        bgcolor: isDarkMode ? '#1e1e1e' : '#fff',
        p: 2,
        borderRadius: '24px',
        border: `1px solid ${isDarkMode ? '#333' : '#f0f0f0'}`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
    }}>
        <img
            src={thumbnail}
            alt={title}
            style={{ width: '100%', height: 'auto', maxHeight: '500px', objectFit: 'contain' }}
        />
        <IconButton sx={{
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
            '&:hover': { bgcolor: 'error.main', color: '#fff' }
        }}>
            <FavoriteBorder />
        </IconButton>
    </Box>
);