'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Type, 
  Image as ImageIcon, 
  Shield, 
  Bell, 
  Globe, 
  ChevronRight,
  ChevronLeft,
  Upload,
  Check
} from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('Branding');

  const sections = [
    { name: 'Branding', icon: <Palette /> },
    { name: 'Typography', icon: <Type /> },
    { name: 'Security', icon: <Shield /> },
    { name: 'Notifications', icon: <Bell /> },
    { name: 'Localization', icon: <Globe /> },
  ];

  return (
    <div className="min-h-screen bg-clinical-bg p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <Link href="/admin" className="flex items-center text-sm text-clinical-muted hover:text-brand-500 mb-4">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold">System Configuration</h1>
          <p className="text-clinical-muted">Manage your brand identity and enterprise security protocols.</p>
        </header>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Settings Nav */}
          <div className="space-y-2">
            {sections.map((section) => (
              <button
                key={section.name}
                onClick={() => setActiveSection(section.name)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeSection === section.name 
                    ? 'bg-white premium-shadow text-brand-600' 
                    : 'text-clinical-muted hover:bg-white/50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="w-4 h-4">{section.icon}</span>
                  <span>{section.name}</span>
                </div>
                {activeSection === section.name && <ChevronRight className="w-4 h-4" />}
              </button>
            ))}
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-3 space-y-6">
            {activeSection === 'Branding' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="premium-card p-8">
                  <h3 className="font-bold mb-6">Visual Identity</h3>
                  <div className="flex items-start space-x-8">
                    <div className="w-32 h-32 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 group cursor-pointer hover:border-brand-500 hover:bg-brand-50 transition-all">
                      <Upload className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-[10px] font-bold uppercase">Upload Logo</span>
                    </div>
                    <div className="flex-1 space-y-4">
                      <p className="text-sm text-clinical-muted">Recommend size: 512x512px. Supported formats: SVG, PNG, WebP. Max size: 2MB.</p>
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 bg-brand-500 text-white rounded-lg text-xs font-bold premium-shadow">Save Changes</button>
                        <button className="px-4 py-2 bg-white border border-slate-200 text-clinical-muted rounded-lg text-xs font-bold">Reset</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="premium-card p-8">
                  <h3 className="font-bold mb-6">Color System</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                      { label: 'Primary', color: 'bg-brand-500' },
                      { label: 'Secondary', color: 'bg-emerald-500' },
                      { label: 'Accent', color: 'bg-amber-500' },
                      { label: 'Surface', color: 'bg-slate-100' }
                    ].map((c) => (
                      <div key={c.label} className="space-y-2">
                        <div className={`h-12 w-full rounded-xl ${c.color} shadow-inner cursor-pointer relative group`}>
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-[8px] font-bold text-white bg-black/20 px-2 py-1 rounded">SELECT</span>
                          </div>
                        </div>
                        <p className="text-[10px] font-bold uppercase text-clinical-muted text-center">{c.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'Typography' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="premium-card p-8"
              >
                <h3 className="font-bold mb-6">Font Families</h3>
                <div className="space-y-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between">
                    <div>
                      <p className="font-bold">Inter</p>
                      <p className="text-xs text-clinical-muted">Modern, clean, and highly readable sans-serif.</p>
                    </div>
                    <div className="w-6 h-6 bg-brand-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center justify-between hover:bg-slate-50 transition-all cursor-pointer">
                    <div>
                      <p className="font-bold font-serif">Outfit</p>
                      <p className="text-xs text-clinical-muted">Elegant geometric sans-serif for high-end brands.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* System Status Indicators */}
            <div className="premium-card p-8 bg-slate-50 border-none">
              <h3 className="font-bold mb-6">Infrastructure Status</h3>
              <div className="space-y-4">
                {[
                  { name: 'Synthesis Engine', status: 'Operational', color: 'bg-emerald-500' },
                  { name: 'Commerce Layer', status: 'Operational', color: 'bg-emerald-500' },
                  { name: 'Analytics Pipeline', status: 'Maintenance', color: 'bg-amber-500' },
                ].map((s) => (
                  <div key={s.name} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100">
                    <span className="text-sm font-medium">{s.name}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${s.color} animate-pulse`} />
                      <span className="text-xs font-bold text-clinical-muted">{s.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
