
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Sales from './pages/Sales';
import Borrowers from './pages/Borrowers';
import './index.css';

function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen py-8 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <header className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-black text-2xl font-bold">Chirag Iron Store</h1>
                <div className="small-muted">Business dashboard</div>
              </div>
            </div>
            <nav className="space-x-4">
              <Link to="/" className="text-black font-medium">Dashboard</Link>
              <Link to="/products" className="text-black font-medium">Products</Link>
              <Link to="/sales" className="text-black font-medium">Sales</Link>
              <Link to="/borrowers" className="text-black font-medium">Borrowers</Link>
            </nav>
          </header>

          <div className="app-card">
            <Routes>
              <Route path="/" element={<Dashboard/>} />
              <Route path="/products" element={<Products/>} />
              <Route path="/sales" element={<Sales/>} />
              <Route path="/borrowers" element={<Borrowers/>} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
