'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import productsData from '@/data/products.json';
import { Filter, ShoppingCart, Search, ChevronDown, Check } from 'lucide-react';
import Link from 'next/link';

export default function StorePage() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const addToCart = useStore((state) => state.addToCart);
  const cart = useStore((state) => state.cart);

  const filteredProducts = productsData.filter(p => 
    (filter === 'All' || p.category === filter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()))
  );

  const categories = ['All', ...Array.from(new Set(productsData.map(p => p.category)))];

  return (
    <div className="min-h-screen bg-clinical-bg pt-24 pb-12 px-6 md:px-12">
      {/* Header / Nav */}
      <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-slate-100 h-16 flex items-center px-6 md:px-12 justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-tight">AVADA <span className="text-brand-500">BIOTECH</span></span>
        </Link>
        <div className="flex items-center space-x-6">
          <Link href="/admin" className="text-sm font-medium text-clinical-muted hover:text-brand-500">Admin</Link>
          <Link href="/checkout" className="relative">
            <ShoppingCart className="w-5 h-5 text-clinical-text cursor-pointer" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Molecular Catalog</h1>
            <p className="text-clinical-muted">Select sequences for clinical research and analysis.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-clinical-muted w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 w-64"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all">
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="hidden lg:block space-y-8">
            <div>
              <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-clinical-muted">Categories</h3>
              <div className="space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
                      filter === cat ? 'bg-brand-50 text-brand-600 font-bold' : 'text-clinical-muted hover:bg-slate-100'
                    }`}
                  >
                    <span>{cat}</span>
                    {filter === cat && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="premium-card group"
                  >
                    <Link href={`/store/${product.id}`} className="block aspect-square bg-slate-50 overflow-hidden relative">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-clinical-text border border-slate-100 shadow-sm uppercase">
                          {product.category}
                        </span>
                      </div>
                    </Link>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
                      </div>
                      <p className="text-xs text-clinical-muted mb-4">Dosage: {product.dosage} | Purity: {product.purity}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-xl font-bold">${product.price}</span>
                        <button 
                          onClick={() => addToCart({ id: product.id, name: product.name, price: product.price })}
                          className="p-2 bg-brand-50 text-brand-600 rounded-lg hover:bg-brand-500 hover:text-white transition-all premium-shadow"
                        >
                          <ShoppingCart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
                <Search className="w-12 h-12 text-slate-200 mb-4" />
                <p className="text-clinical-muted">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
