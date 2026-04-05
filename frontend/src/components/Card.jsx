
import React from 'react';
import { motion } from 'framer-motion';

export default function Card({ title, value, icon, children }){
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-white p-4 shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-500">{title}</div>
          <div className="text-2xl font-bold mt-1">{value}</div>
        </div>
        <div className="text-3xl text-indigo-600">{icon}</div>
      </div>
      {children}
    </motion.div>
  );
}
