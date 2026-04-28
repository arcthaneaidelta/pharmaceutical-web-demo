'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { animate } from 'animejs';
import Link from 'next/link';
import { ChevronRight, Shield, Beaker, Globe, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Anime.js scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target, {
              translateY: [50, 0],
              opacity: [0, 1],
              duration: 1000,
              ease: 'outQuart',
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('.reveal-section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-slate-100 h-16 flex items-center px-6 md:px-12 justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
            <Beaker className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-clinical-text">AVADA <span className="text-brand-500">BIOTECH</span></span>
        </div>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-clinical-muted">
          <Link href="/store" className="hover:text-brand-500 transition-colors">Products</Link>
          <Link href="/science" className="hover:text-brand-500 transition-colors">Science</Link>
          <Link href="/admin" className="hover:text-brand-500 transition-colors">Dashboard</Link>
          <Link href="/store" className="bg-brand-500 text-white px-5 py-2 rounded-full hover:bg-brand-600 transition-all premium-shadow">Shop Now</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 bg-gradient-to-b from-white to-clinical-bg overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-600 text-xs font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              <span>ISO 9001:2015 CERTIFIED FACILITY</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
              Advancing Human <br />
              <span className="text-brand-500">Longevity Protocols.</span>
            </h1>
            <p className="text-lg text-clinical-muted mb-10 max-w-lg leading-relaxed">
              Pharmaceutical-grade peptides synthesized with clinical precision. Rigorously tested for purity and potency in state-of-the-art laboratory environments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/store" className="px-8 py-4 bg-brand-500 text-white rounded-xl font-bold text-lg flex items-center group premium-shadow hover:bg-brand-600 transition-all">
                Explore Catalog <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/science" className="px-8 py-4 bg-white border border-slate-200 text-clinical-text rounded-xl font-bold text-lg hover:bg-slate-50 transition-all">
                Our Methodology
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden premium-shadow">
              <img 
                src="https://images.unsplash.com/photo-1579165466541-7183b6f937fb?q=80&w=1200&auto=format&fit=crop" 
                alt="Lab equipment" 
                className="w-full h-auto grayscale-[0.2] hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Floating stats card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 z-20 glass p-6 rounded-2xl premium-shadow border border-white/50"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center">
                  <Shield className="text-emerald-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-clinical-muted font-bold uppercase tracking-wider">Purity Rating</p>
                  <p className="text-2xl font-bold text-clinical-text">99.8% ± 0.1</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 md:px-12 bg-white reveal-section opacity-0">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Enterprise-Grade Synthesis</h2>
            <p className="text-clinical-muted max-w-2xl mx-auto">
              Our facilities adhere to the highest standards of pharmaceutical manufacturing, ensuring every batch meets rigorous quality control parameters.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Shield />, title: "Batch Tracking", desc: "Full traceability from synthesis to distribution with unique batch IDs." },
              { icon: <Beaker />, title: "HPLC Verified", desc: "Third-party laboratory testing for every product in our inventory." },
              { icon: <Globe />, title: "Cold-Chain Logistics", desc: "Temperature-controlled shipping to preserve molecular integrity." }
            ].map((f, i) => (
              <div key={i} className="p-8 rounded-2xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/30 transition-all group">
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-500 mb-6 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-clinical-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 md:px-12 bg-clinical-bg reveal-section opacity-0">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Research Peptides</h2>
              <p className="text-clinical-muted">Featured high-purity sequences available for clinical study.</p>
            </div>
            <Link href="/store" className="text-brand-600 font-bold flex items-center hover:underline">
              View Full Catalog <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {['BPC-157', 'TB-500', 'Ipamorelin', 'CJC-1295'].map((p, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8 }}
                className="premium-card bg-white"
              >
                <div className="aspect-square bg-slate-100 overflow-hidden">
                  <img 
                    src={`https://images.unsplash.com/photo-${i === 0 ? '1583912267550-d44d7a125e71' : i === 1 ? '1518152006812-edab29b069ac' : i === 2 ? '1631549916768-4119b295f926' : '1579165466541-7183b6f937fb'}?q=80&w=400&auto=format&fit=crop`} 
                    alt={p} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-2 py-0.5 rounded-full">New Batch</span>
                  <h3 className="text-lg font-bold mt-2 mb-1">{p}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-bold text-clinical-text">$89.99</span>
                    <Link href="/store" className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center hover:bg-brand-500 hover:text-white transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-20 pb-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <Beaker className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">AVADA <span className="text-brand-500">BIOTECH</span></span>
            </div>
            <p className="text-clinical-muted max-w-sm mb-6">
              Providing pharmaceutical-grade research chemicals with unprecedented transparency and laboratory verified purity.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-clinical-muted text-sm">
              <li><Link href="/store" className="hover:text-brand-500">Product Catalog</Link></li>
              <li><Link href="/science" className="hover:text-brand-500">Research Notes</Link></li>
              <li><Link href="/admin" className="hover:text-brand-500">Inventory Status</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-clinical-muted text-sm">
              <li><Link href="#" className="hover:text-brand-500">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-brand-500">Safety Information</Link></li>
              <li><Link href="#" className="hover:text-brand-500">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-clinical-muted">© 2024 Avada Biotech. For research purposes only.</p>
          <div className="flex items-center space-x-6 grayscale opacity-50">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
          </div>
        </div>
      </footer>
    </div>
  );
}
