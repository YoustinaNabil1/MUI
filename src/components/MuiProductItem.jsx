import React from 'react';
import { Box, Typography, CardContent, CardMedia, Button, Rating, Avatar, IconButton } from '@mui/material';
import { MoreVert } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { MuiProductCardStyled } from '../components/MuiProductCardStyled';

export const MuiProductItem = ({ item, isDarkMode, onRatingChange }) => (
    <MuiProductCardStyled isDarkMode={isDarkMode} sx={{ width: '100%' }}>
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between' }}>
            <Avatar src={item.thumbnail} sx={{ width: 30, height: 30 }} />
            <IconButton size="small" color="inherit"><MoreVert /></IconButton>
        </Box>

        <CardMedia
            component="img"
            height="160"
            image={item.thumbnail}
            alt={item.title}
            sx={{ objectFit: 'contain', p: 1 }}
        />

        <CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="body1" noWrap sx={{ fontWeight: 'bold' }}>
                {item.title}
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 900, my: 1, color: isDarkMode ? '#90caf9' : '#1976d2' }}>
                ${item.price}
            </Typography>
            <Rating
                value={item.rating}
                precision={0.5}
                size="small"
                onChange={(event, newValue) => onRatingChange(item.id, newValue)}
                sx={{
                    '& .MuiRating-iconEmpty': {
                        color: isDarkMode ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'
                    }
                }}
            />
        </CardContent>

        <Box sx={{ p: 2 }}>
            <Button
                component={Link}
                to={`/product/${item.id}`}
                fullWidth
                variant="contained"
                sx={{
                    bgcolor: isDarkMode ? '#fff' : '#000',
                    color: isDarkMode ? '#000' : '#fff',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    textTransform: 'none',
                    '&:hover': { bgcolor: isDarkMode ? '#ddd' : '#333' }
                }}
            >
                View Details
            </Button>
        </Box>
    </MuiProductCardStyled>
);