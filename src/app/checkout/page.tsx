'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { 
  CreditCard, 
  Truck, 
  CheckCircle2, 
  ChevronRight, 
  Trash2, 
  ShieldCheck,
  Package
} from 'lucide-react';
import Link from 'next/link';

const steps = ['Cart', 'Shipping', 'Payment', 'Review'];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const { cart, removeFromCart, clearCart } = useStore();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 15.00;
  const total = subtotal + shipping;

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  if (currentStep === steps.length) {
    return (
      <div className="min-h-screen bg-clinical-bg flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-3xl premium-shadow border border-slate-100 text-center"
        >
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Protocol Initiated</h1>
          <p className="text-clinical-muted mb-8">Your order has been securely processed. You will receive a laboratory tracking ID via email shortly.</p>
          <Link 
            href="/" 
            onClick={clearCart}
            className="block w-full py-4 bg-brand-500 text-white rounded-xl font-bold premium-shadow hover:bg-brand-600 transition-all"
          >
            Return to Dashboard
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-clinical-bg pt-24 pb-12 px-6 md:px-12">
      <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-slate-100 h-16 flex items-center px-6 md:px-12">
        <Link href="/store" className="font-bold tracking-tight">AVADA <span className="text-brand-500">SECURE CHECKOUT</span></Link>
      </header>

      <div className="max-w-5xl mx-auto">
        {/* Stepper */}
        <div className="flex justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -translate-y-1/2 z-0" />
          {steps.map((step, i) => (
            <div key={step} className="relative z-10 flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                i <= currentStep ? 'bg-brand-500 text-white' : 'bg-white border-2 border-slate-100 text-slate-300'
              }`}>
                {i < currentStep ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-sm font-bold">{i + 1}</span>}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest mt-2 ${
                i <= currentStep ? 'text-brand-600' : 'text-slate-300'
              }`}>
                {step}
              </span>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Flow */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence mode="wait">
              {currentStep === 0 && (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  <h2 className="text-2xl font-bold">Review Research Items</h2>
                  {cart.length === 0 ? (
                    <div className="p-12 text-center bg-white rounded-2xl border border-dashed border-slate-200">
                      <p className="text-clinical-muted">Your cart is empty.</p>
                      <Link href="/store" className="text-brand-500 font-bold mt-4 block">Return to Catalog</Link>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="p-4 bg-white rounded-2xl border border-slate-100 flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-slate-50 rounded-xl flex items-center justify-center">
                            <Package className="w-8 h-8 text-slate-300" />
                          </div>
                          <div>
                            <h3 className="font-bold">{item.name}</h3>
                            <p className="text-xs text-clinical-muted">{item.quantity} x ${item.price}</p>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </motion.div>
              )}

              {currentStep === 1 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold">Laboratory Logistics</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase text-clinical-muted">First Name</label>
                      <input type="text" className="w-full p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:outline-none" defaultValue="John" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase text-clinical-muted">Last Name</label>
                      <input type="text" className="w-full p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:outline-none" defaultValue="Doe" />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <label className="text-[10px] font-bold uppercase text-clinical-muted">Delivery Address</label>
                      <input type="text" className="w-full p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:outline-none" defaultValue="123 Biotech Way, Science Park" />
                    </div>
                  </div>
                  <div className="p-4 bg-brand-50 border border-brand-100 rounded-2xl flex items-center space-x-4">
                    <Truck className="text-brand-600 w-6 h-6" />
                    <div>
                      <p className="text-sm font-bold text-brand-700">Cold-Chain Priority Shipping</p>
                      <p className="text-xs text-brand-600">Standard 2-day laboratory courier delivery.</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold">Secure Settlement</h2>
                  <div className="p-8 bg-slate-900 rounded-3xl text-white space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/20 blur-[100px] rounded-full" />
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-8 bg-slate-800 rounded-md" />
                      <CreditCard className="w-8 h-8 opacity-50" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] opacity-50 uppercase tracking-widest">Card Number</p>
                      <p className="text-xl font-mono tracking-widest">•••• •••• •••• 4242</p>
                    </div>
                    <div className="flex space-x-12">
                      <div className="space-y-1">
                        <p className="text-[10px] opacity-50 uppercase tracking-widest">Expiry</p>
                        <p className="text-sm font-bold">12 / 28</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] opacity-50 uppercase tracking-widest">CVC</p>
                        <p className="text-sm font-bold">•••</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-clinical-muted flex items-center">
                    <ShieldCheck className="w-4 h-4 mr-2 text-emerald-500" />
                    Encrypted with 256-bit SSL pharmaceutical standards.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Nav Buttons */}
            <div className="flex items-center justify-between pt-8">
              <button 
                onClick={prevStep}
                disabled={currentStep === 0}
                className="px-8 py-4 text-clinical-muted font-bold hover:text-clinical-text disabled:opacity-30"
              >
                Back
              </button>
              <button 
                onClick={nextStep}
                disabled={cart.length === 0}
                className="px-12 py-4 bg-brand-500 text-white rounded-xl font-bold premium-shadow hover:bg-brand-600 transition-all flex items-center"
              >
                {currentStep === steps.length - 1 ? 'Complete Order' : 'Continue'}
                <ChevronRight className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div>
            <div className="bg-white rounded-3xl p-8 premium-shadow border border-slate-100 space-y-6">
              <h3 className="font-bold">Order Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-clinical-muted">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-clinical-muted">
                  <span>Cold-Chain Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-slate-50 flex justify-between">
                  <span className="font-bold">Total</span>
                  <span className="text-xl font-bold text-brand-600">${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-[10px] font-bold text-clinical-muted uppercase mb-1">Estimated Arrival</p>
                <p className="text-sm font-bold">April 31, 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
