// server/models/Item.js
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  kodeItem: {
    type: String,
    required: true,
    unique: true, // Kode item harus unik
    length: 5,
  },
  namaItem: {
    type: String,
    required: true,
  },
  jenisItem: {
    type: String,
    required: true,
    enum: ['sembako', 'plastik'], // Hanya boleh diisi 'sembako' atau 'plastik'
  },
});

module.exports = mongoose.model('Item', itemSchema);
