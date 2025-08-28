import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import dari MUI untuk layout dan theming
import { ThemeProvider, CssBaseline, Box } from '@mui/material';

// Impor tema kustom yang telah kita buat
import { theme } from './theme'; 

// Impor komponen halaman dan layout
import Sidebar from './components/Sidebar';
import MasterData from './pages/MasterData';
import BarcodeGenerator from './pages/BarcodeGenerator';

function App() {
  return (
    // 1. Terapkan tema kustom ke seluruh aplikasi
    <ThemeProvider theme={theme}>
      {/* 2. Reset CSS default browser agar konsisten */}
      <CssBaseline /> 
      <Router>
        {/* 3. Buat layout utama dengan flexbox menggunakan Box dari MUI */}
        <Box sx={{ display: 'flex', height: '100vh' }}>
          <Sidebar />
          <Box 
            component="main" 
            sx={{ 
              flexGrow: 1, 
              p: 3, // padding 3 unit
              overflowY: 'auto' // Buat konten bisa di-scroll jika lebih panjang dari layar
            }}
          >
            {/* 4. Definisikan semua rute/halaman aplikasi */}
            <Routes>
              <Route path="/" element={<MasterData />} />
              <Route 
                path="/barcode-sembako" 
                element={<BarcodeGenerator key="sembako" jenis="sembako" title="Barcode Sembako" />} 
              />
              <Route 
                path="/barcode-plastik" 
                element={<BarcodeGenerator key="plastik" jenis="plastik" title="Barcode Plastik" />} 
              />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;