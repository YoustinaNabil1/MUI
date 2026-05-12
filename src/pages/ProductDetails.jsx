import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Container, Grid, Typography, CircularProgress, Button, Fade, Snackbar, Alert, Stack } from '@mui/material';
import { ArrowBackIosNew } from '@mui/icons-material';
import { instance } from '../axiosInstance';
import { MuiProductImage } from '../components/MuiProductImage';
import { MuiProductHeader } from '../components/MuiProductHeader';
import { MuiProductActions } from '../components/MuiProductActions';

const ProductDetails = ({ isDarkMode }) => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [userRating, setUserRating] = useState(0);
    const [isUpdating, setIsUpdating] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(false);

    useEffect(() => {
        setLoading(true);
        instance.get(`/products/${id}`)
            .then((res) => {
                setProduct(res.data);
                setUserRating(res.data.rating);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    const handleRatingChange = (event, newValue) => {
        if (newValue !== null) {
            setIsUpdating(true);
            setUserRating(newValue);
            instance.patch(`/products/${id}`, { rating: newValue })
                .then(() => {
                    setOpenSnackbar(true);
                    setIsUpdating(false);
                })
                .catch(() => setIsUpdating(false));
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', bgcolor: isDarkMode ? '#121212' : '#fcfcfc' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!product) {
        return (
            <Box sx={{ textAlign: 'center', py: 10, bgcolor: isDarkMode ? '#121212' : '#fcfcfc', minHeight: '100vh' }}>
                <Typography color={isDarkMode ? 'white' : 'black'}>Product not found!</Typography>
                <Button component={Link} to="/" sx={{ mt: 2 }}>Back to Store</Button>
            </Box>
        );
    }

    return (
        <Fade in={!loading} timeout={800}>
            <Box sx={{ py: { xs: 2, md: 5 }, background: isDarkMode ? '#121212' : '#fcfcfc', minHeight: '100vh' }}>
                <Container maxWidth="lg">
                    <Button
                        component={Link}
                        to="/"
                        startIcon={<ArrowBackIosNew sx={{ fontSize: '14px' }} />}
                        sx={{ mb: 3, color: isDarkMode ? '#aaa' : '#666', textTransform: 'none' }}
                    >
                        Back to products
                    </Button>

                    <Grid container sx={{ alignItems: 'flex-start', spacing: 4 }} >
                        <Grid item xs={12} md={5}>
                            <MuiProductImage thumbnail={product.thumbnail} title={product.title} isDarkMode={isDarkMode} />
                        </Grid>

                        <Grid item xs={12} md={7} sx={{ pl: { md: 4 } }}>
                            <Stack spacing={3}>
                                <MuiProductHeader
                                    {...product}
                                    userRating={userRating}
                                    handleRatingChange={handleRatingChange}
                                    isUpdating={isUpdating}
                                    isDarkMode={isDarkMode}
                                />
                                <MuiProductActions
                                    price={product.price}
                                    description={product.description}
                                    isDarkMode={isDarkMode}
                                />
                            </Stack>
                        </Grid>
                    </Grid>
                </Container>

                <Snackbar open={openSnackbar} autoHideDuration={3000} onClose={() => setOpenSnackbar(false)}>
                    <Alert severity="success" sx={{ width: '100%' }}>Thanks for your rating!</Alert>
                </Snackbar>
            </Box>
        </Fade>
    );
};

export default ProductDetails;