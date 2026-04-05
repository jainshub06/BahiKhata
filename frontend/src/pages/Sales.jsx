
import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { jsPDF } from 'jspdf';
import { ArrowRightCircle } from 'lucide-react';

export default function Sales(){
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [form, setForm] = useState({ productId:'', quantity:1, customerName:'' });

  useEffect(()=>{ fetch(); }, []);
  const fetch = async ()=>{
    const [p,s] = await Promise.all([api.get('/products'), api.get('/sales')]);
    setProducts(p.data || []); setSales(s.data || []);
  };

  const submit = async (e)=>{
    e.preventDefault();
    await api.post('/sales', { productId: form.productId, quantity: Number(form.quantity), customerName: form.customerName });
    setForm({ productId:'', quantity:1, customerName:'' });
    fetch();
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text('Chirag Iron Store - Sales', 12, 12);
    sales.forEach((s,i)=> doc.text(`${i+1}. ${s.productName} x${s.quantity} = ₹${s.totalAmount}`, 12, 22 + i*8));
    doc.save('sales.pdf');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Sales</h2>
        <button onClick={exportPDF} className="px-3 py-2 border rounded">Export PDF</button>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select required value={form.productId} onChange={e=>setForm({...form, productId: e.target.value})} className="border p-2 rounded col-span-2">
            <option value="">Select product</option>
            {products.map(p=> <option key={p._id} value={p._id}>{p.name} — ₹{p.price}</option>)}
          </select>
          <input required type="number" min="1" value={form.quantity} onChange={e=>setForm({...form, quantity: e.target.value})} className="border p-2 rounded" />
          <input value={form.customerName} onChange={e=>setForm({...form, customerName: e.target.value})} placeholder="Customer (optional)" className="border p-2 rounded" />
          <div className="md:col-span-4">
            <button className="w-full px-3 py-2 bg-green-600 text-white rounded inline-flex items-center justify-center gap-2">
              Record Sale <ArrowRightCircle />
            </button>
          </div>
        </form>
      </div>

      <div className="grid gap-3">
        {sales.map(s=> (
          <div key={s._id} className="bg-white rounded-2xl p-3 shadow-sm flex justify-between items-center">
            <div>
              <div className="font-medium">{s.productName} x{s.quantity}</div>
              <div className="small-muted">{s.customerName || '—'} • {new Date(s.date).toLocaleString()}</div>
            </div>
            <div className="font-semibold">₹{s.totalAmount}</div>
          </div>
        ))}
        {sales.length===0 && <div className="text-gray-500">No sales yet</div>}
      </div>
    </div>
  );
}
