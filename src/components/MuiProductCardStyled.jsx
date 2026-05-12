import { Card, styled } from '@mui/material';

export const MuiProductCardStyled = styled(Card, {
    shouldForwardProp: (prop) => prop !== 'item' && prop !== 'isDarkMode',
})(({ isDarkMode }) => ({
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    borderRadius: '16px',
    backgroundColor: isDarkMode ? '#1e1e1e' : '#fff',
    color: isDarkMode ? '#fff' : '#000',
    transition: '0.3s',
    border: isDarkMode ? '1px solid #333' : '1px solid #eee',
}));