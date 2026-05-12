import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import ProductDetails from './pages/ProductDetails';
import Register from './pages/Register';
import ContactUs from './pages/ContactUs';
import NotFound from './pages/NotFound';
import { Box } from '@mui/material';


function App() {

  const [isDarkMode, setIsDarkMode] = useState(false);

  return (

    <Box sx={{
      bgcolor: isDarkMode ? '#121212' : '#f5f5f5',
      minHeight: '100vh',
      color: isDarkMode ? 'white' : 'black',
      transition: '0.3s'

    }}>

      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Routes>
        <Route path="/" element={<ProductList isDarkMode={isDarkMode} />} />
        <Route path="/product/:id" element={<ProductDetails isDarkMode={isDarkMode} />} />
        <Route path="/register" element={<Register isDarkMode={isDarkMode} />} />
        <Route path="/contact" element={<ContactUs isDarkMode={isDarkMode} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Box>

  );

}

export default App;