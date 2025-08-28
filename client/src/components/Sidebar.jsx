// src/components/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Box, Typography, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import StyleIcon from '@mui/icons-material/Style';
import InventoryIcon from '@mui/icons-material/Inventory';

const menuItems = [
  { path: '/', name: 'Daftar Item', icon: <InventoryIcon /> },
  { path: '/barcode-sembako', name: 'Barcode Sembako', icon: <HomeIcon /> },
  { path: '/barcode-plastik', name: 'Barcode Plastik', icon: <StyleIcon /> },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <Box
      sx={{
        width: 250,
        flexShrink: 0,
        bgcolor: 'background.paper',
        borderRight: '1px solid rgba(255, 255, 255, 0.12)',
      }}
    >
      <Box sx={{ p: 2, textAlign: 'center' }}>
        {/* BARIS INI YANG DIUBAH */}
        <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
          AMANAH <Typography component="span" color="primary">BARCODE</Typography>
        </Typography>
      </Box>
      <List>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.name} disablePadding>
              <ListItemButton component={Link} to={item.path} selected={isActive}>
                <ListItemIcon sx={{ color: isActive ? 'primary.main' : 'text.secondary' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.name} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
};

export default Sidebar;