'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import productsData from '@/data/products.json';
import { 
  ChevronLeft, 
  ShoppingCart, 
  ShieldCheck, 
  FlaskConical, 
  Activity, 
  Lock,
  Minus,
  Plus
} from 'lucide-react';
import Link from 'next/link';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = productsData.find(p => p.id === id);
  const [activeTab, setActiveTab] = useState('Overview');
  const [quantity, setQuantity] = useState(1);
  const addToCart = useStore((state) => state.addToCart);

  if (!product) return <div>Product not found</div>;

  const tabs = ['Overview', 'Usage', 'Safety', 'Research'];

  const content: Record<string, string> = {
    Overview: product.description,
    Usage: product.usage,
    Safety: product.safety,
    Research: product.research
  };

  return (
    <div className="min-h-screen bg-clinical-bg pt-24 pb-12 px-6 md:px-12">
       {/* Header / Nav */}
       <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-slate-100 h-16 flex items-center px-6 md:px-12 justify-between">
        <Link href="/store" className="flex items-center space-x-2 text-clinical-muted hover:text-brand-500 transition-colors">
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back to Catalog</span>
        </Link>
        <div className="flex items-center space-x-6">
          <Link href="/checkout" className="relative group">
            <ShoppingCart className="w-5 h-5 text-clinical-text group-hover:text-brand-500 transition-colors" />
          </Link>
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tight">AVADA <span className="text-brand-500">BIOTECH</span></span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Product Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="aspect-square rounded-3xl overflow-hidden bg-white border border-slate-100 premium-shadow">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
                <ShieldCheck className="w-6 h-6 text-brand-500 mb-2" />
                <span className="text-[10px] font-bold text-clinical-muted uppercase">Purity</span>
                <span className="text-sm font-bold text-clinical-text">{product.purity}</span>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
                <FlaskConical className="w-6 h-6 text-brand-500 mb-2" />
                <span className="text-[10px] font-bold text-clinical-muted uppercase">Batch ID</span>
                <span className="text-sm font-bold text-clinical-text">#AV-2024-09</span>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
                <Activity className="w-6 h-6 text-brand-500 mb-2" />
                <span className="text-[10px] font-bold text-clinical-muted uppercase">Storage</span>
                <span className="text-sm font-bold text-clinical-text">2-8°C</span>
              </div>
            </div>
          </motion.div>

          {/* Product Info Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                {product.category}
              </span>
              <h1 className="text-4xl font-bold text-clinical-text mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-clinical-text">${product.price}</span>
                <span className="text-clinical-muted">|</span>
                <span className="text-clinical-muted">{product.dosage} / Vial</span>
              </div>
            </div>

            {/* Pricing Tiers */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="text-sm font-bold mb-4 flex items-center">
                <Lock className="w-4 h-4 mr-2 text-slate-400" />
                Bulk Purchase Discounts
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-3 bg-white rounded-xl border border-slate-200 text-center">
                  <p className="text-[10px] font-bold text-clinical-muted">5+ Vials</p>
                  <p className="text-sm font-bold text-brand-600">-10% OFF</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 text-center">
                  <p className="text-[10px] font-bold text-clinical-muted">10+ Vials</p>
                  <p className="text-sm font-bold text-brand-600">-15% OFF</p>
                </div>
                <div className="p-3 bg-brand-500 text-white rounded-xl border border-brand-400 text-center">
                  <p className="text-[10px] font-bold opacity-80">20+ Vials</p>
                  <p className="text-sm font-bold">-25% OFF</p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="space-y-4">
              <div className="flex border-b border-slate-100">
                {tabs.map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 text-sm font-medium transition-all relative ${
                      activeTab === tab ? 'text-brand-500' : 'text-clinical-muted hover:text-clinical-text'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div 
                        layoutId="activeTab" 
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500" 
                      />
                    )}
                  </button>
                ))}
              </div>
              <div className="min-h-[150px] py-4">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-clinical-muted leading-relaxed"
                  >
                    {content[activeTab]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-6 pt-6">
              <div className="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-4 hover:bg-slate-50 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 font-bold text-lg w-16 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-4 hover:bg-slate-50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={() => addToCart({ id: product.id, name: product.name, price: product.price })}
                className="flex-1 bg-brand-500 text-white h-[60px] rounded-xl font-bold flex items-center justify-center space-x-3 hover:bg-brand-600 transition-all premium-shadow active:scale-[0.98]"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Research Cart</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
