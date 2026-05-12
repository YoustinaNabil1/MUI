import React from 'react';
import { Box, Typography, Stack, Chip, Rating } from '@mui/material';
import { Inventory } from '@mui/icons-material';

export const MuiProductHeader = ({ category, id, title, userRating, handleRatingChange, isUpdating, isDarkMode }) => (
    <Box>
        <Stack
            direction="row"
            sx={{
                mb: 1,
                justifyContent: "space-between",
                alignItems: "center"
            }}
        >            <Chip
                label={category?.toUpperCase()}
                size="small"
                sx={{
                    fontWeight: 700,
                    bgcolor: isDarkMode ? '#90caf9' : '#000',
                    color: isDarkMode ? '#000' : '#fff',
                    borderRadius: '6px'
                }}
            />
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Inventory sx={{ fontSize: 16 }} /> SKU: {id}
            </Typography>
        </Stack>

        <Typography variant="h3" sx={{
            fontWeight: 800,
            fontSize: { xs: '1.8rem', md: '2.8rem' },
            color: isDarkMode ? '#fff' : '#1a1a1a',
            mb: 1
        }}>
            {title}
        </Typography>

        <Stack direction="row" sx={{ alignItems: "center", spacing: 1 }} >
            <Rating
                value={userRating}
                precision={0.5}
                onChange={handleRatingChange}
                disabled={isUpdating}
                sx={{
                    '& .MuiRating-iconFilled': { color: isDarkMode ? '#90caf9' : '#faaf00' },
                    opacity: isUpdating ? 0.5 : 1
                }}
            />
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                ({userRating.toFixed(1)}) | {isUpdating ? 'Updating...' : '24 Reviews'}
            </Typography>
        </Stack>
    </Box>
);