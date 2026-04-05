
import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { jsPDF } from 'jspdf';
import { Download } from 'lucide-react';

export default function BorrowerDetail({ id }){
  const [borrower, setBorrower] = useState(null);
  const [item, setItem] = useState('');
  const [amount, setAmount] = useState('');

  const fetch = async ()=>{ const r = await api.get('/borrowers/' + id); setBorrower(r.data); };
  useEffect(()=>{ fetch(); }, [id]);

  const addTx = async (e)=>{
    e.preventDefault();
    await api.post(`/borrowers/${id}/transaction`, { itemName: item, amount: Number(amount) });
    setItem(''); setAmount(''); fetch();
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text('Chirag Iron Store', 12, 12);
    doc.setFontSize(11);
    doc.text(new Date().toLocaleString(), 12, 20);
    doc.setFontSize(12);
    doc.text(`Borrower: ${borrower.name}`, 12, 30);
    borrower.transactions.forEach((t,i)=> doc.text(`${i+1}. ${t.itemName} — ₹${t.amount} (${new Date(t.date).toLocaleDateString()})`, 12, 38 + i*8));
    doc.save(`${borrower.name || 'borrower'}.pdf`);
  };

  if (!borrower) return <div>Loading...</div>;
  const total = borrower.transactions.reduce((s,t)=> s + (t.amount||0), 0);

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">{borrower.name}</h3>
          <div className="small-muted">{borrower.contact || '—'}</div>
        </div>
        <div className="text-right">
          <div className="small-muted">Total Due</div>
          <div className="text-lg font-semibold">₹{total}</div>
        </div>
      </div>

      <form onSubmit={addTx} className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <input value={item} onChange={e=>setItem(e.target.value)} placeholder="Item name" className="border p-2 rounded col-span-2" required />
        <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount" className="border p-2 rounded" type="number" required />
        <div className="md:col-span-3">
          <button className="px-3 py-2 bg-green-600 text-white rounded">Add Transaction</button>
          <button type="button" onClick={exportPDF} className="ml-2 px-3 py-2 border rounded inline-flex items-center gap-2"><Download size={14}/> Export PDF</button>
        </div>
      </form>

      <ul className="space-y-2">
        {borrower.transactions.map(tx=> (
          <li key={tx._id || Math.random()} className="p-2 border rounded flex justify-between">
            <div>
              <div className="font-medium">{tx.itemName}</div>
              <div className="small-muted text-sm">{new Date(tx.date).toLocaleString()}</div>
            </div>
            <div className="font-semibold">₹{tx.amount}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
