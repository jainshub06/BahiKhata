
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

router.post('/', async (req, res) => {
  const { name, price, stock } = req.body;
  if (!name || typeof price === 'undefined') return res.status(400).json({ error: 'name and price required' });
  const p = new Product({ name, price, stock });
  await p.save();
  res.status(201).json(p);
});

router.put('/:id', async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(p);
});

router.delete('/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
