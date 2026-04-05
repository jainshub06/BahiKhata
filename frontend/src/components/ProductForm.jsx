
import React, { useState } from 'react';
import api from '../utils/api';
import { PlusCircle } from 'lucide-react';

export default function ProductForm({ onAdded }){
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/products', { name, price: Number(price), stock: Number(stock||0) });
    setName(''); setPrice(''); setStock('');
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl p-4 shadow-sm space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Add Product</h3>
        <PlusCircle className="text-indigo-600" />
      </div>
      <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Product name" className="border p-2 rounded w-full" />
      <div className="flex gap-2">
        <input required value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price" className="border p-2 rounded w-1/2" />
        <input value={stock} onChange={e=>setStock(e.target.value)} placeholder="Stock" className="border p-2 rounded w-1/2" />
      </div>
      <button className="w-full px-3 py-2 bg-indigo-600 text-white rounded">Add Product</button>
    </form>
  );
}
