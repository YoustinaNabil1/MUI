import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { Box, Button, Typography, Container, Paper, IconButton } from '@mui/material';
import { Person, Email, AccountCircle, Lock, Visibility, VisibilityOff } from '@mui/icons-material';
import { MuiRegisterStyles } from '../components/MuiRegisterStyles';
import { MuiFormField } from '../components/MuiFormField';

const Register = ({ isDarkMode }) => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const validationSchema = Yup.object({
        name: Yup.string().required('Required'),
        email: Yup.string().email('Invalid email').required('Required'),
        username: Yup.string().matches(/^\S*$/, 'No spaces').required('Required'),
        password: Yup.string().min(8, 'Short!').matches(/[A-Z]/, 'Need Uppercase').required('Required'),
        confirmPassword: Yup.string().oneOf([Yup.ref('password')], 'Mismatch').required('Required'),
    });

    return (
        <Box sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: isDarkMode ? '#121212' : '#f0f2f5',
            py: 4, transition: '0.3s'
        }}>
            <MuiRegisterStyles isDarkMode={isDarkMode} />

            <Container maxWidth="xs">
                <Paper elevation={0} sx={{
                    p: 4, borderRadius: '28px',
                    border: '1px solid',
                    borderColor: isDarkMode ? '#333' : '#e0e0e0',
                    bgcolor: isDarkMode ? '#1e1e1e' : '#ffffff',
                    color: isDarkMode ? '#fff' : '#000',
                    boxShadow: isDarkMode ? '0 10px 40px rgba(0,0,0,0.5)' : '0 10px 40px rgba(0,0,0,0.05)'
                }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, textAlign: 'center' }}>
                        Register
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 4, textAlign: 'center', color: isDarkMode ? '#888' : '#666' }}>
                        Create your account
                    </Typography>

                    <Formik
                        initialValues={{ name: '', email: '', username: '', password: '', confirmPassword: '' }}
                        validationSchema={validationSchema}
                        onSubmit={(values) => { console.log(values); navigate('/'); }}
                    >
                        {(formik) => (
                            <Form>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>

                                    <MuiFormField name="name" label="Full Name" icon={<Person />} formik={formik} isDarkMode={isDarkMode} />
                                    <MuiFormField name="email" label="Email" icon={<Email />} type="email" formik={formik} isDarkMode={isDarkMode} />
                                    <MuiFormField name="username" label="Username" icon={<AccountCircle />} formik={formik} isDarkMode={isDarkMode} />

                                    <MuiFormField
                                        name="password"
                                        label="Password"
                                        icon={<Lock />}
                                        type={showPassword ? 'text' : 'password'}
                                        formik={formik}
                                        isDarkMode={isDarkMode}
                                        endAdornment={
                                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ color: isDarkMode ? '#888' : '#666' }}>
                                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
                                        }
                                    />

                                    <MuiFormField name="confirmPassword" label="Confirm Password" icon={<Lock />} type="password" formik={formik} isDarkMode={isDarkMode} />

                                    <Button
                                        type="submit"
                                        variant="contained"
                                        fullWidth
                                        sx={{
                                            py: 1.8, mt: 2, borderRadius: '12px', fontWeight: 'bold',
                                            bgcolor: isDarkMode ? '#90caf9' : '#1976d2',
                                            color: isDarkMode ? '#111' : '#fff',
                                            textTransform: 'none',
                                            '&:hover': { bgcolor: isDarkMode ? '#42a5f5' : '#115293' }
                                        }}
                                    >
                                        Register Now
                                    </Button>
                                </Box>
                            </Form>
                        )}
                    </Formik>
                </Paper>
            </Container>
        </Box>
    );
};

export default Register;