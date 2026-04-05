
const express = require('express');
const router = express.Router();
const Borrower = require('../models/Borrower');

router.get('/', async (req, res) => {
  const b = await Borrower.find().sort({ createdAt: -1 });
  res.json(b);
});

router.post('/', async (req, res) => {
  const { name, contact } = req.body;
  if (!name) return res.status(400).json({ error: 'name required' });
  const borrower = new Borrower({ name, contact });
  await borrower.save();
  res.status(201).json(borrower);
});

router.get('/:id', async (req, res) => {
  const borrower = await Borrower.findById(req.params.id);
  if (!borrower) return res.status(404).json({ error: 'Not found' });
  res.json(borrower);
});

router.post('/:id/transaction', async (req, res) => {
  const { itemName, amount, notes } = req.body;
  const borrower = await Borrower.findById(req.params.id);
  if (!borrower) return res.status(404).json({ error: 'Not found' });
  borrower.transactions.push({ itemName, amount, notes });
  await borrower.save();
  res.status(201).json(borrower);
});

module.exports = router;
