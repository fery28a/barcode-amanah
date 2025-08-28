const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Item = require('./models/Item'); // Make sure your Item model is in the correct path

const app = express();
const PORT = 5001;

// --- Middleware ---
app.use(cors()); 
app.use(express.json()); 

// --- Database Connection ---
const MONGO_URI = 'mongodb://localhost:27017/amanahBarcodeDB'; 

mongoose.connect(MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB.'))
  .catch(err => console.error('Connection error', err));

// --- API Routes (Endpoints) ---

// --- 1. Get All Items ---
// Retrieves all items, with optional filtering by 'jenis'.
app.get('/api/items', async (req, res) => {
  try {
    const filter = {};
    if (req.query.jenis) {
      filter.jenisItem = req.query.jenis;
    }
    const items = await Item.find(filter);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch items.", error: error.message });
  }
});

// --- 2. Create a New Item ---
// Handles the creation of a new item.
app.post('/api/items', async (req, res) => {
  try {
    const newItem = new Item({
      kodeItem: req.body.kodeItem,
      namaItem: req.body.namaItem,
      jenisItem: req.body.jenisItem,
    });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ message: "Failed to create item.", error: error.message });
  }
});

// --- 3. Update an Existing Item ---
// Updates an item specified by its ID.
app.put('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedItem = await Item.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found." });
    }
    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: "Failed to update item.", error: error.message });
  }
});

// --- 4. Delete an Item ---
// Deletes an item specified by its ID.
app.delete('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(4404).json({ message: "Item not found." });
    }
    res.status(200).json({ message: "Item successfully deleted." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete item.", error: error.message });
  }
});

// --- Start the Server ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});