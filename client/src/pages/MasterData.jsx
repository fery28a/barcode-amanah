import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Box, Typography, TextField, Select, MenuItem, Button, Paper, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, Dialog, DialogActions, DialogContent, DialogTitle 
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const API_URL = 'http://localhost:5001/api/items';

const MasterData = () => {
  const [items, setItems] = useState([]);
  const [kodeItem, setKodeItem] = useState('');
  const [namaItem, setNamaItem] = useState('');
  const [jenisItem, setJenisItem] = useState('sembako');

  // State untuk modal edit
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);

  const fetchItems = async () => {
    try {
      const response = await axios.get(API_URL);
      setItems(response.data);
    } catch (error) {
      console.error("Gagal mengambil data item:", error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Fungsi untuk menangani penambahan item baru
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (kodeItem.length !== 5) {
      alert('Kode Item harus 5 digit.');
      return;
    }
    try {
      await axios.post(API_URL, { kodeItem, namaItem, jenisItem });
      alert('Item berhasil ditambahkan!');
      setKodeItem('');
      setNamaItem('');
      fetchItems();
    } catch (error) {
      alert('Gagal menambahkan item: ' + (error.response?.data?.message || error.message));
    }
  };

  // Fungsi untuk membuka dialog edit
  const handleEditClick = (item) => {
    setCurrentItem(item);
    setOpenEditDialog(true);
  };

  // Fungsi untuk menyimpan perubahan dari dialog edit
  const handleUpdateItem = async () => {
    if (!currentItem) return;
    try {
      await axios.put(`${API_URL}/${currentItem._id}`, {
        kodeItem: currentItem.kodeItem,
        namaItem: currentItem.namaItem,
        jenisItem: currentItem.jenisItem,
      });
      alert('Item berhasil diperbarui!');
      setOpenEditDialog(false);
      fetchItems();
    } catch (error) {
      alert('Gagal memperbarui item: ' + (error.response?.data?.message || error.message));
    }
  };

  // Fungsi untuk menangani penghapusan item
  const handleDeleteClick = async (itemId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus item ini?')) {
      try {
        await axios.delete(`${API_URL}/${itemId}`);
        alert('Item berhasil dihapus!');
        fetchItems();
      } catch (error) {
        alert('Gagal menghapus item: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  return (
    <Box>
      <Typography variant="h1" gutterBottom>Master Data Item</Typography>
      
      <Paper component="form" onSubmit={handleSubmit} sx={{ p: 3, mb: 4 }}>
        {/* ... form tambah item tidak berubah ... */}
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: 2, alignItems: 'center' }}>
            <TextField label="Kode Item (5 digit)" value={kodeItem} onChange={(e) => setKodeItem(e.target.value)} required inputProps={{ maxLength: 5 }} />
            <TextField label="Nama Item" value={namaItem} onChange={(e) => setNamaItem(e.target.value)} required />
            <Select value={jenisItem} onChange={(e) => setJenisItem(e.target.value)}>
                <MenuItem value="sembako">Sembako</MenuItem>
                <MenuItem value="plastik">Plastik</MenuItem>
            </Select>
        </Box>
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 2, width: '100%', py: 1.5 }}>
          Tambah Item
        </Button>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Kode Item</TableCell>
              <TableCell>Nama Item</TableCell>
              <TableCell>Jenis</TableCell>
              <TableCell align="right">Aksi</TableCell> {/* Kolom baru untuk Aksi */}
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item._id} hover>
                <TableCell>{item.kodeItem}</TableCell>
                <TableCell>{item.namaItem}</TableCell>
                <TableCell>{item.jenisItem}</TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => handleEditClick(item)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDeleteClick(item._id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog/Modal untuk Edit Item */}
      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)}>
        <DialogTitle>Edit Item</DialogTitle>
        <DialogContent>
          <TextField
            label="Kode Item"
            value={currentItem?.kodeItem || ''}
            onChange={(e) => setCurrentItem({ ...currentItem, kodeItem: e.target.value })}
            margin="dense"
            fullWidth
            inputProps={{ maxLength: 5 }}
          />
          <TextField
            label="Nama Item"
            value={currentItem?.namaItem || ''}
            onChange={(e) => setCurrentItem({ ...currentItem, namaItem: e.target.value })}
            margin="dense"
            fullWidth
          />
          <Select
            value={currentItem?.jenisItem || 'sembako'}
            onChange={(e) => setCurrentItem({ ...currentItem, jenisItem: e.target.value })}
            fullWidth
            margin="dense"
          >
            <MenuItem value="sembako">Sembako</MenuItem>
            <MenuItem value="plastik">Plastik</MenuItem>
          </Select>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditDialog(false)}>Batal</Button>
          <Button onClick={handleUpdateItem} variant="contained">Simpan</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MasterData;