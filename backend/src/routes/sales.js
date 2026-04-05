
const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  const sales = await Sale.find().sort({ date: -1 }).populate('product');
  res.json(sales);
});

router.post('/', async (req, res) => {
  const { productId, quantity, customerName } = req.body;
  if (!productId || !quantity) return res.status(400).json({ error: 'productId and quantity required' });
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  const totalAmount = product.price * Number(quantity);
  const sale = new Sale({ product: productId, productName: product.name, quantity, totalAmount, customerName });
  await sale.save();
  if (typeof product.stock === 'number') {
    product.stock = Math.max(0, product.stock - Number(quantity));
    await product.save();
  }
  res.status(201).json(sale);
});

module.exports = router;
