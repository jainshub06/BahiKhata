
const mongoose = require('mongoose');
const TransactionSchema = new mongoose.Schema({
  itemName: String,
  quantity: Number,
  amount: Number,
  date: { type: Date, default: Date.now },
  notes: String
});
const BorrowerSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  contact: String,
  transactions: [TransactionSchema],
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Borrower', BorrowerSchema);
