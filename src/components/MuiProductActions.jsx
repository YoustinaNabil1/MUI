import React from 'react';
import { Typography, Stack, Divider, Grid, Box, Button } from '@mui/material';
import { ShoppingCart, Share, LocalShipping, RestartAlt, Security } from '@mui/icons-material';

export const MuiProductActions = ({ price, description, isDarkMode }) => (
    <Stack spacing={3}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: isDarkMode ? '#90caf9' : '#1976d2' }}>
            ${price}
            <Typography component="span" variant="body2" sx={{ ml: 1, color: 'text.secondary', textDecoration: 'line-through' }}>
                ${(price * 1.2).toFixed(2)}
            </Typography>
        </Typography>

        <Typography variant="body1" sx={{ lineHeight: 1.7, color: isDarkMode ? '#ccc' : '#444', fontSize: '1.05rem', maxWidth: '600px' }}>
            {description}
        </Typography>

        <Divider />

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
                fullWidth
                variant="contained"
                startIcon={<ShoppingCart />}
                sx={{
                    bgcolor: isDarkMode ? '#90caf9' : '#000',
                    color: isDarkMode ? '#000' : '#fff',
                    borderRadius: '12px',
                    py: 1.8,
                    fontWeight: 700,
                    '&:hover': { bgcolor: isDarkMode ? '#42a5f5' : '#333' }
                }}
            >
                Add To Cart
            </Button>
            <Button
                variant="outlined"
                startIcon={<Share />}
                sx={{
                    borderRadius: '12px',
                    px: 4,
                    borderColor: isDarkMode ? '#333' : '#ddd',
                    color: isDarkMode ? '#fff' : '#000'
                }}
            >
                Share
            </Button>
        </Stack>

        <Grid container spacing={2} sx={{ pt: 2 }}>
            {[
                { icon: <LocalShipping />, title: 'Free Delivery', sub: 'Orders over $100' },
                { icon: <RestartAlt />, title: '7 Days Return', sub: 'No questions asked' },
                { icon: <Security />, title: 'Secure Payment', sub: '100% Protected' }
            ].map((item, index) => (
                <Grid item xs={12} sm={4} key={index}>
                    <Stack direction="row"
                        sx={{ alignItems: "center", spacing: 1.5 }}>
                        <Box sx={{ color: isDarkMode ? '#90caf9' : 'primary.main', display: 'flex' }}>{item.icon}</Box>
                        <Box>
                            <Typography variant="caption" sx={{ display: 'block', fontWeight: 700 }}>{item.title}</Typography>
                            <Typography variant="caption" color="text.secondary">{item.sub}</Typography>
                        </Box>
                    </Stack>
                </Grid>
            ))}
        </Grid>
    </Stack>
);