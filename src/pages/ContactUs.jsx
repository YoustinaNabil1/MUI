import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Box, Typography, Container, Paper, Grid, GlobalStyles } from '@mui/material';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';


import { MuiInputs } from '../components/MuiInputs';
import { MuiButtons } from '../components/MuiButtons';

const ContactUs = ({ isDarkMode }) => {
    const validationSchema = Yup.object({
        firstName: Yup.string().required('First name is required'),
        lastName: Yup.string().required('Last name is required'),
        email: Yup.string().email('Invalid email').required('Email is required'),
        phone: Yup.string().test('phone-validation', 'Invalid phone number', (value) => {
            if (!value) return true;
            return isValidPhoneNumber(value);
        }).nullable(),
        message: Yup.string().min(10, 'Message must be at least 10').required('Required'),
    });

    const inputFieldStyle = {
        "& .MuiOutlinedInput-root": {
            bgcolor: isDarkMode ? '#2c2c2c' : '#f5f5f5',
            borderRadius: '12px',
            color: isDarkMode ? '#fff' : '#000',
            "& fieldset": { border: 'none' },
            "&.Mui-focused fieldset": { border: `1px solid ${isDarkMode ? '#90caf9' : '#1976d2'}` },
        },
        "& .MuiInputLabel-root": { color: isDarkMode ? '#aaa' : '#666' },
    };

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifycontent: 'center', background: isDarkMode ? '#121212' : '#f0f2f5', py: 6 }}>
            <GlobalStyles styles={{
                '.PhoneInput': { backgroundColor: isDarkMode ? '#2c2c2c' : '#f5f5f5', padding: '10px 14px', borderRadius: '12px' },
                '.PhoneInputInput': { border: 'none', outline: 'none', background: 'transparent', color: isDarkMode ? 'white' : 'black', width: '100%', marginLeft: '10px' }
            }} />

            <Container maxWidth="md">
                <Paper elevation={0} sx={{ p: { xs: 3, md: 6 }, borderRadius: '28px', bgcolor: isDarkMode ? '#1e1e1e' : '#fff', border: '1px solid', borderColor: isDarkMode ? '#333' : '#e0e0e0' }}>
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 1, fontSize: { xs: '1.8rem', md: '2.5rem' } }}>
                        Send Us a Message
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 5, color: isDarkMode ? '#888' : '#666' }}>
                        Please fill in the form below to get in touch with us.
                    </Typography>

                    <Formik
                        initialValues={{ firstName: '', lastName: '', email: '', phone: '', message: '' }}
                        validationSchema={validationSchema}
                        onSubmit={(values) => console.log(values)}
                    >
                        {({ setFieldValue, values, errors, touched, handleChange, handleBlur }) => (
                            <Form>
                                <Grid container spacing={3}>
                                    <Grid xs={12} md={6}>
                                        <MuiInputs name="firstName" label="First Name" values={values} handleChange={handleChange} handleBlur={handleBlur} touched={touched} errors={errors} sx={inputFieldStyle} />
                                    </Grid>
                                    <Grid xs={12} md={6}>
                                        <MuiInputs name="lastName" label="Last Name" values={values} handleChange={handleChange} handleBlur={handleBlur} touched={touched} errors={errors} sx={inputFieldStyle} />
                                    </Grid>
                                    <Grid xs={12} md={6}>
                                        <MuiInputs name="email" label="Email Address" values={values} handleChange={handleChange} handleBlur={handleBlur} touched={touched} errors={errors} sx={inputFieldStyle} />
                                    </Grid>
                                    <Grid xs={12} md={6}>
                                        <Box>
                                            <Typography variant="caption" sx={{ color: isDarkMode ? '#aaa' : '#666', ml: 1, mb: 0.5, display: 'block' }}>Phone Number</Typography>
                                            <PhoneInput value={values.phone} onChange={(v) => setFieldValue('phone', v)} defaultCountry='EG' />
                                        </Box>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <MuiInputs name="message" label="Your Message" multiline rows={4} values={values} handleChange={handleChange} handleBlur={handleBlur} touched={touched} errors={errors} sx={inputFieldStyle} />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <MuiButtons isDarkMode={isDarkMode}>Submit</MuiButtons>
                                    </Grid>
                                </Grid>
                            </Form>
                        )}
                    </Formik>
                </Paper>
            </Container>
        </Box>
    );
};

export default ContactUs;