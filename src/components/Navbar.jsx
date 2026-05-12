import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    AppBar, Toolbar, Typography, Button, Stack, Container, Box, IconButton,
    Drawer, List, ListItem, ListItemText, Divider, ListItemIcon

} from '@mui/material';

import {
    Inventory2Outlined, HowToRegOutlined, AlternateEmailOutlined,
    Menu as MenuIcon, Close as CloseIcon, DarkModeOutlined, LightModeOutlined,

} from '@mui/icons-material';



function Navbar({ isDarkMode, setIsDarkMode }) {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const toggleDrawer = (open) => (event) => {

        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) return;
        setDrawerOpen(open);
    };

    const navLinks = [
        { text: 'Products', to: '/', icon: <Inventory2Outlined sx={{ fontSize: 20 }} /> },
        { text: 'Register', to: '/register', icon: <HowToRegOutlined sx={{ fontSize: 20 }} /> },
        { text: 'Contact', to: '/contact', icon: <AlternateEmailOutlined sx={{ fontSize: 20 }} /> }
    ];


    return (
        <>
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: isDarkMode ? '#121212' : '#ffffff',
                    borderBottom: `1px solid ${isDarkMode ? '#222' : '#f0f0f0'}`,
                    color: isDarkMode ? '#fff' : '#333',
                    transition: '0.3s'

                }}

            >

                <Container maxWidth="xl">
                    <Toolbar sx={{ justifyContent: 'space-between', height: '64px' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <IconButton onClick={toggleDrawer(true)} color="inherit" sx={{ mr: 1 }}>
                                <MenuIcon />
                            </IconButton>

                            <Typography
                                variant="h6"
                                component={NavLink}
                                to="/"
                                sx={{ fontWeight: 700, color: 'inherit', textDecoration: 'none', letterSpacing: '-0.5px' }}

                            >
                                MyStore
                            </Typography>
                        </Box>

                        <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex', }, alignItems: 'center' }}>
                            {navLinks.map((item) => (

                                <Box
                                    key={item.text}
                                    component={NavLink}
                                    to={item.to}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 0.5,
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        fontSize: '0.95rem',
                                        fontWeight: 500,
                                        opacity: 0.7,
                                        transition: '0.2s',
                                        position: 'relative',

                                        '&:hover': { opacity: 1 },

                                        '&.active': {
                                            opacity: 1,
                                            color: '#1976d2',

                                            '&::after': {
                                                content: '""',
                                                position: 'absolute',
                                                bottom: -18,
                                                left: 0,
                                                width: '100%',
                                                height: '2px',
                                                bgcolor: '#1976d2'
                                            }
                                        }
                                    }}

                                >
                                    {item.icon}
                                    {item.text}
                                </Box>
                            ))}
                        </Stack>

                        <IconButton onClick={() => setIsDarkMode(!isDarkMode)} color="inherit" sx={{ opacity: 0.8 }}>
                            {isDarkMode ? <LightModeOutlined /> : <DarkModeOutlined />}
                        </IconButton>
                    </Toolbar>
                </Container>
            </AppBar>

            <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
                <Box sx={{ width: 260, p: 2, height: '100%', bgcolor: isDarkMode ? '#121212' : '#fff', color: isDarkMode ? '#fff' : '#000' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <IconButton onClick={toggleDrawer(false)} color="inherit">
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    <Typography variant="h6" sx={{ px: 2, mb: 2, fontWeight: 700 }}>
                        Menu
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <List>

                        {navLinks.map((item) => (
                            <ListItem
                                key={item.text}
                                component={NavLink}
                                to={item.to}
                                onClick={toggleDrawer(false)}
                                sx={{
                                    borderRadius: '8px',
                                    mb: 1,
                                    color: isDarkMode ? '#aaa' : '#555',

                                    '&.active': {
                                        bgcolor: isDarkMode ? 'rgba(25, 118, 210, 0.2)' : 'rgba(25, 118, 210, 0.08)',
                                        color: '#1976d2',
                                        '& .MuiListItemIcon-root': { color: '#1976d2' }
                                    },

                                    '&:hover': {
                                        bgcolor: isDarkMode ? '#222' : '#f5f5f5'
                                    }
                                }}

                            >
                                <ListItemIcon sx={{ color: 'inherit', minWidth: '40px' }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.text}
                                    primaryTypographyProps={{ fontSize: '0.95rem', fontWeight: 600 }}
                                />
                            </ListItem>

                        ))}

                    </List>
                </Box>
            </Drawer>
        </>
    );
}

export default Navbar;