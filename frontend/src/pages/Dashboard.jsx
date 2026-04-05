
import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import api from '../utils/api';
import { Briefcase, ShoppingCart, Users, FileText } from 'lucide-react';

export default function Dashboard(){
  const [counts, setCounts] = useState({ products:0, sales:0, borrowers:0, pending:0 });

  useEffect(()=>{ fetch(); }, []);
  async function fetch(){
    try{
      const [p,s,b] = await Promise.all([api.get('/products'), api.get('/sales'), api.get('/borrowers')]);
      const products = p.data.length;
      const sales = s.data.length;
      const borrowers = b.data.length;
      const pending = b.data.reduce((acc, br) => acc + (br.transactions || []).reduce((s,t)=> s+(t.amount||0),0), 0);
      setCounts({ products, sales, borrowers, pending });
    }catch(e){ console.error(e); }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="Products" value={counts.products} icon={<Briefcase/>} />
        <Card title="Sales" value={counts.sales} icon={<ShoppingCart/>} />
        <Card title="Borrowers" value={counts.borrowers} icon={<Users/>} />
        <Card title="Total Pending" value={'₹' + counts.pending} icon={<FileText/>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl p-4 shadow-md">
          <h3 className="font-semibold mb-3">Recent Sales</h3>
          <RecentSalesList />
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-md">
          <h3 className="font-semibold mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <a href="/products" className="block px-3 py-2 bg-indigo-600 text-white rounded">Manage Products</a>
            <a href="/sales" className="block px-3 py-2 border rounded">Record Sale</a>
            <a href="/borrowers" className="block px-3 py-2 border rounded">Borrowers</a>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecentSalesList(){
  const [sales, setSales] = useState([]);
  useEffect(()=>{ api.get('/sales').then(r=> setSales(r.data.slice(0,6))); }, []);
  return (
    <ul className="space-y-2">
      {sales.map(s=> (
        <li key={s._id} className="flex items-center justify-between p-2 border rounded">
          <div>
            <div className="font-medium">{s.productName}</div>
            <div className="small-muted text-sm">{s.customerName || '—'} • {new Date(s.date).toLocaleString()}</div>
          </div>
          <div className="font-semibold">₹{s.totalAmount}</div>
        </li>
      ))}
      {sales.length===0 && <li className="text-gray-500">No sales yet</li>}
    </ul>
  );
}
