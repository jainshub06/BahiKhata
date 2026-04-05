
import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import BorrowerDetail from '../components/BorrowerDetail';

export default function Borrowers(){
  const [borrowers, setBorrowers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [name, setName] = useState('');

  const fetch = async ()=>{ const r = await api.get('/borrowers'); setBorrowers(r.data || []); };
  useEffect(()=>{ fetch(); }, []);

  const add = async (e)=>{ e.preventDefault(); await api.post('/borrowers', { name }); setName(''); fetch(); };

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="md:col-span-1">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-semibold mb-2">Add Borrower</h3>
          <form onSubmit={add} className="space-y-2">
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="border p-2 rounded w-full" required />
            <button className="px-3 py-2 bg-indigo-600 text-white rounded">Add</button>
          </form>
        </div>

        <ul className="mt-4 space-y-2">
          {borrowers.map(b=> (
            <li key={b._id} onClick={()=>setSelected(b._id)} className={`p-3 bg-white rounded-2xl shadow-sm cursor-pointer ${selected===b._id? 'ring-2 ring-indigo-400': ''}`}>
              <div className="font-medium">{b.name}</div>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:col-span-2">
        {selected ? <BorrowerDetail id={selected} /> : <div className="text-gray-500">Select a borrower to view details</div>}
      </div>
    </div>
  );
}
