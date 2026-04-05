
const mongoose = require('mongoose');
const SaleSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  productName: { type: String, required: true },
  quantity: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  customerName: { type: String },
  date: { type: Date, default: Date.now },
  isDue: { type: Boolean, default: false }
});
module.exports = mongoose.model('Sale', SaleSchema);
