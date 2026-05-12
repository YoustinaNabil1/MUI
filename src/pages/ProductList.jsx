import React, { useEffect, useState } from 'react';
import { Box, Grid, Typography, Container, Snackbar, Alert } from '@mui/material';
import { instance } from '../axiosInstance';
import { MuiProductItem } from '../components/MuiProductItem';
import { MuiPagination } from '../components/MuiPagination';

const ProductList = ({ isDarkMode }) => {
    const [products, setProducts] = useState([]);
    const [skip, setSkip] = useState(0);
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const limit = 10;

    useEffect(() => {
        instance.get(`/products?limit=${limit}&skip=${skip}`)
            .then((res) => setProducts(res.data.products))
            .catch((err) => console.error(err));
    }, [skip]);

    const handleRatingChange = (productId, newValue) => {
        if (newValue !== null) {
            setProducts(prev => prev.map(p => p.id === productId ? { ...p, rating: newValue } : p));
            instance.patch(`/products/${productId}`, { rating: newValue })
                .then(() => setOpenSnackbar(true))
                .catch((err) => console.error(err));
        }
    };

    return (
        <Box sx={{
            bgcolor: isDarkMode ? '#121212' : '#f8f9fa',
            minHeight: '100vh',
            py: 4,
            transition: '0.3s'
        }}>
            <Container maxWidth="xl">
                <Typography variant="h4" sx={{ fontWeight: 900, textAlign: 'center', mb: 6, letterSpacing: '2px', color: isDarkMode ? 'white' : 'black' }}>
                    STORE
                </Typography>

                <Grid container spacing={3} sx={{ justifyContent: 'center' }}>
                    {products.map((item) => (
                        <Grid
                            item
                            xs={12}
                            sm={6}
                            md={4}
                            lg={3}
                            key={item.id}
                            sx={{ display: 'flex', justifyContent: 'center' }}
                        >
                            <MuiProductItem
                                item={item}
                                isDarkMode={isDarkMode}
                                onRatingChange={handleRatingChange}
                            />
                        </Grid>
                    ))}
                </Grid>

                <MuiPagination
                    skip={skip}
                    limit={limit}
                    setSkip={setSkip}
                    isDarkMode={isDarkMode}
                />
            </Container>

            <Snackbar open={openSnackbar} autoHideDuration={2000} onClose={() => setOpenSnackbar(false)}>
                <Alert severity="success" sx={{ width: '100%' }}>Rating updated!</Alert>
            </Snackbar>
        </Box>
    );
};

export default ProductList;