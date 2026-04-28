'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  Plus
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import dashboardData from '@/data/dashboard.json';
import productsData from '@/data/products.json';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const stats = [
    { label: 'Total Revenue', value: '$24,560.00', trend: '+12.5%', icon: <TrendingUp className="text-emerald-500" />, up: true },
    { label: 'Active Orders', value: '18', trend: '+2', icon: <ShoppingCart className="text-brand-500" />, up: true },
    { label: 'Inventory Items', value: '42', trend: '-1', icon: <Package className="text-amber-500" />, up: false },
    { label: 'Total Customers', value: '1,240', trend: '+45', icon: <Users className="text-indigo-500" />, up: true },
  ];

  const sidebarItems = [
    { name: 'Dashboard', icon: <LayoutDashboard />, href: '/admin' },
    { name: 'Inventory', icon: <Package />, href: '/admin' },
    { name: 'Orders', icon: <ShoppingCart />, href: '/admin' },
    { name: 'Settings', icon: <Settings />, href: '/admin/settings' },
  ];

  return (
    <div className="flex h-screen bg-clinical-bg overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold tracking-tight">AVADA <span className="text-brand-500">ADMIN</span></span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {sidebarItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                (activeTab === item.name && item.href === '/admin') || (item.name === 'Settings' && item.href === '/admin/settings' && false)
                  ? 'bg-brand-50 text-brand-600' 
                  : 'text-clinical-muted hover:bg-slate-50'
              }`}
              onClick={() => setActiveTab(item.name)}
            >
              <span className="w-5 h-5">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-slate-200" />
            <div>
              <p className="text-xs font-bold">{dashboardData.users.admin.name}</p>
              <p className="text-[10px] text-clinical-muted">{dashboardData.users.admin.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-bold">{activeTab}</h1>
            <p className="text-sm text-clinical-muted">Welcome back to the Avada Biotech control center.</p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-brand-500 text-white rounded-xl text-sm font-bold premium-shadow hover:bg-brand-600 transition-all">
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="premium-card p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-slate-50 rounded-lg">{stat.icon}</div>
                <span className={`text-[10px] font-bold flex items-center ${stat.up ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {stat.up ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                  {stat.trend}
                </span>
              </div>
              <p className="text-xs font-bold text-clinical-muted uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-bold text-clinical-text mt-1">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-2 premium-card p-6">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-bold">Revenue Overview</h3>
              <select className="text-xs bg-slate-50 border border-slate-100 rounded px-2 py-1">
                <option>Last 6 months</option>
                <option>Last 30 days</option>
              </select>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dashboardData.analytics.revenue}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Line type="monotone" dataKey="sales" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4, fill: '#0ea5e9', strokeWidth: 2, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="premium-card p-6">
            <h3 className="font-bold mb-8">Inventory Status</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dashboardData.analytics.inventory}>
                  <XAxis dataKey="name" hide />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                  <Bar dataKey="level" fill="#bae6fd" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4 mt-4">
              {dashboardData.analytics.inventory.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${item.level < 100 ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                    <span className="text-xs font-medium">{item.name}</span>
                  </div>
                  <span className="text-xs font-bold">{item.level} units</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="premium-card overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold">Recent Orders</h3>
            <button className="text-xs text-brand-600 font-bold hover:underline">Export CSV</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-clinical-muted uppercase tracking-widest">
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {dashboardData.orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-xs font-bold text-clinical-text">{order.id}</td>
                    <td className="px-6 py-4 text-xs font-medium">{order.customer}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                        order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' :
                        order.status === 'Processing' ? 'bg-amber-50 text-amber-600' :
                        'bg-blue-50 text-blue-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-bold">${order.total}</td>
                    <td className="px-6 py-4 text-xs text-clinical-muted">{order.date}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-clinical-text"><MoreVertical className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
