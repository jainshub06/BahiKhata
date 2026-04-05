
import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { jsPDF } from 'jspdf';
import { PlusCircle, Download } from 'lucide-react';
import ProductForm from '../components/ProductForm';
import { motion } from 'framer-motion';

export default function Products(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ fetch(); }, []);
  const fetch = async ()=>{ const r = await api.get('/products'); setProducts(r.data || []); };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text('Chirag Iron Store', 12, 12);
    doc.setFontSize(11);
    doc.text(new Date().toLocaleString(), 12, 20);
    doc.setFontSize(12);
    doc.text('Product List', 12, 30);
    products.forEach((p,i)=> doc.text(`${i+1}. ${p.name} — ₹${p.price} (Stock: ${p.stock})`, 12, 38 + i*8));
    doc.save('products.pdf');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Products</h2>
        <div className="flex items-center gap-2">
          <button onClick={exportPDF} className="px-3 py-2 border rounded inline-flex items-center gap-2">
            <Download size={16}/> Export PDF
          </button>
        </div>
      </div>

      <motion.div initial={{opacity:0}} animate={{opacity:1}} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <ProductForm onAdded={fetch} />
        </div>
        <div className="md:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {products.map(p=> (
              <div key={p._id} className="bg-white rounded-2xl p-3 shadow-sm flex justify-between items-center">
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="small-muted">Stock: {p.stock}</div>
                </div>
                <div className="text-lg font-semibold">₹{p.price}</div>
              </div>
            ))}
            {products.length===0 && <div className="text-gray-500">No products yet</div>}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
