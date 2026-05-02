/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Star, 
  Filter, 
  Palette,
  ShoppingBag,
  ArrowUpRight,
  Search,
  LayoutDashboard,
  PieChart,
  BarChart3,
  Settings,
  Bell,
  Calendar,
  Layers,
  Zap
} from 'lucide-react';
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  ZAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { DATA, MARKET_BASKET_DATA, MONTHS, PRODUCT_LINES } from './constants';
import { Theme } from './types';

/**
 * Utility for Tailwind class merging
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * KPI Card Component with Glass Effect
 */
const KPICard = ({ title, value, icon: Icon, trend, color, delay }: { 
  title: string, 
  value: string, 
  icon: any, 
  trend: string, 
  color: string,
  delay: number 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5, ease: "easeOut" }}
    className="relative group overflow-hidden bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-6 rounded-[2rem] shadow-sm border border-slate-200/50 dark:border-slate-700/50 [[data-theme=natural]_&]:bg-white/80 [[data-theme=natural]_&]:border-natural-border hover:shadow-xl transition-all duration-300"
  >
    <div className="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
    
    <div className="flex justify-between items-start mb-6">
      <div className={cn("p-4 rounded-2xl shadow-lg shadow-current/10", color)}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="flex items-center space-x-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 [[data-theme=natural]_&]:bg-natural-surface rounded-full">
        <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500 [[data-theme=natural]_&]:text-natural-sage" />
        <span className="text-emerald-600 dark:text-emerald-400 [[data-theme=natural]_&]:text-natural-sage text-xs font-bold leading-none">{trend}</span>
      </div>
    </div>
    
    <p className="text-slate-500 dark:text-slate-400 [[data-theme=natural]_&]:text-natural-muted text-[10px] uppercase font-bold tracking-[0.15em] mb-1">{title}</p>
    <h3 className="text-3xl font-bold text-slate-950 dark:text-white [[data-theme=natural]_&]:text-natural-heading [[data-theme=natural]_&]:font-serif">{value}</h3>
  </motion.div>
);

export default function App() {
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [theme, setTheme] = useState<Theme>('natural');

  // Filter logic
  const filteredData = useMemo(() => {
    if (selectedMonth === 'All') return DATA;
    const monthIndex = MONTHS.indexOf(selectedMonth) + 1;
    const monthStr = monthIndex < 10 ? `0${monthIndex}` : `${monthIndex}`;
    return DATA.filter(item => item.date.startsWith(monthStr));
  }, [selectedMonth]);

  // Sales Trend Data (grouped by day)
  const salesTrend = useMemo(() => {
    const days: Record<string, number> = {};
    filteredData.forEach(item => {
      const day = item.date.split('/')[1];
      days[day] = (days[day] || 0) + item.total;
    });
    return Object.entries(days).sort().map(([day, val]) => ({ day: `D${day}`, total: Math.round(val) }));
  }, [filteredData]);

  // KPI Calculations
  const stats = useMemo(() => {
    const totalSales = filteredData.reduce((acc, curr) => acc + curr.total, 0);
    const avgRating = filteredData.reduce((acc, curr) => acc + curr.rating, 0) / (filteredData.length || 1);
    const totalTransactions = filteredData.length;
    const grossIncome = filteredData.reduce((acc, curr) => acc + curr.grossIncome, 0);

    return {
      totalSales: `$${totalSales.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
      avgRating: avgRating.toFixed(1),
      totalTransactions: totalTransactions.toLocaleString(),
      grossIncome: `$${grossIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
    };
  }, [filteredData]);

  // Theme styles mapping
  const themeStyles = {
    light: 'bg-[#F8FAFC] text-slate-900',
    dark: 'dark bg-slate-950 text-slate-100',
    emerald: 'bg-emerald-50 text-emerald-950',
    sunset: 'bg-orange-50 text-orange-950',
    natural: 'bg-natural-bg text-natural-text',
  };

  /**
   * Function to download current filtered data as CSV
   */
  const handleDownloadCSV = () => {
    if (filteredData.length === 0) return;
    
    const headers = Object.keys(filteredData[0]).join(',');
    const rows = filteredData.map(row => 
      Object.values(row).map(val => `"${val}"`).join(',')
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `crm_report_${selectedMonth.toLowerCase()}_2019.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /**
   * Function to handle PDF export via Print
   */
  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className={cn("min-h-screen transition-colors duration-700 font-sans relative overflow-hidden", themeStyles[theme])} data-theme={theme}>
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-200/30 dark:bg-indigo-900/10 [[data-theme=natural]_&]:bg-natural-sage/5 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-200/30 dark:bg-emerald-900/10 [[data-theme=natural]_&]:bg-natural-ochre/5 blur-[120px] rounded-full -z-10" />

      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-20 hidden lg:flex flex-col items-center py-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-800/50 [[data-theme=natural]_&]:bg-white/90 [[data-theme=natural]_&]:border-natural-border z-50 print:hidden">
        <div className="w-12 h-12 bg-indigo-600 [[data-theme=natural]_&]:bg-natural-sage rounded-2xl flex items-center justify-center mb-12 shadow-xl shadow-indigo-200/40 dark:shadow-none hover:scale-110 transition-transform cursor-pointer">
          <Zap className="text-white w-6 h-6" />
        </div>
        <nav className="flex flex-col space-y-10 flex-1">
          <div className="p-2 bg-indigo-50 dark:bg-slate-800 [[data-theme=natural]_&]:bg-natural-surface rounded-xl"><LayoutDashboard className="w-6 h-6 text-indigo-600 [[data-theme=natural]_&]:text-natural-sage" /></div>
          <PieChart className="w-6 h-6 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer" />
          <BarChart3 className="w-6 h-6 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer" />
          <Users className="w-6 h-6 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer" />
          <Layers className="w-6 h-6 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer" />
        </nav>
        <div className="mt-auto space-y-10">
          <Bell className="w-6 h-6 text-slate-400 cursor-pointer hover:text-indigo-600 transition-colors" />
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-100 to-emerald-100 p-0.5 shadow-sm">
            <div className="w-full h-full rounded-2xl bg-white p-0.5 overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4" alt="avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </aside>

      <main className="lg:ml-20 p-4 md:p-10 max-w-screen-2xl mx-auto">
        {/* Top Navigation Bar */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <div className="w-1.5 h-6 bg-indigo-600 [[data-theme=natural]_&]:bg-natural-sage rounded-full" />
              <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white [[data-theme=natural]_&]:text-natural-heading [[data-theme=natural]_&]:font-serif [[data-theme=natural]_&]:italic [[data-theme=natural]_&]:font-normal">Dashboard Analisis</h1>
            </div>
            <p className="text-slate-500 dark:text-slate-400 [[data-theme=natural]_&]:text-natural-muted font-medium ml-3.5">Pantau metriks bisnis Anda secara real-time.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
             {/* Search */}
             <div className="relative group flex-1 md:flex-initial">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Cari transaksi..." 
                className="pl-12 pr-6 py-2.5 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-full transition-all"
              />
            </div>

            {/* Filter */}
            <div className="flex items-center bg-white/70 dark:bg-slate-800/70 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <Calendar className="w-4 h-4 text-slate-400 ml-3 mr-2" />
              <select 
                value={selectedMonth} 
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="bg-transparent text-sm font-bold focus:outline-none pr-4 py-1.5 cursor-pointer appearance-none"
              >
                <option value="All">Semua Periode</option>
                {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            {/* Appearance */}
            <div className="flex items-center bg-white/70 dark:bg-slate-800/70 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <Palette className="w-4 h-4 text-slate-400 ml-3 mr-2" />
              <select 
                value={theme}
                onChange={(e) => setTheme(e.target.value as Theme)}
                className="bg-transparent text-sm font-bold focus:outline-none pr-4 py-1.5 cursor-pointer appearance-none capitalize"
              >
                <option value="natural">Natural</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="emerald">Emerald</option>
                <option value="sunset">Sunset</option>
              </select>
            </div>
          </div>
        </header>

        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <KPICard title="Total Penjualan" value={stats.totalSales} icon={DollarSign} trend="+12.5%" color="bg-indigo-600 [[data-theme=natural]_&]:bg-natural-sage" delay={0.1} />
          <KPICard title="Customer Baru" value={stats.totalTransactions} icon={Users} trend="+8.2%" color="bg-rose-500 [[data-theme=natural]_&]:bg-natural-terracotta" delay={0.2} />
          <KPICard title="Rata-rata Rating" value={stats.avgRating} icon={Star} trend="+0.4" color="bg-amber-500 [[data-theme=natural]_&]:bg-natural-ochre" delay={0.3} />
          <KPICard title="Laba Kotor" value={stats.grossIncome} icon={TrendingUp} trend="+14.1%" color="bg-emerald-600 [[data-theme=natural]_&]:bg-slate-700" delay={0.4} />
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 mb-10">
          
          {/* Main Visual: Trend Analysis */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="xl:col-span-8 bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/50 dark:border-slate-700/50 shadow-sm relative overflow-hidden"
          >
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white [[data-theme=natural]_&]:font-serif [[data-theme=natural]_&]:text-natural-heading">Tren Penjualan Harian</h3>
                <p className="text-sm text-slate-500 [[data-theme=natural]_&]:text-natural-muted">Volume transaksi per hari di periode {selectedMonth}</p>
              </div>
              <div className="flex space-x-2">
                <div className="px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 [[data-theme=natural]_&]:bg-natural-surface text-indigo-600 dark:text-indigo-400 [[data-theme=natural]_&]:text-natural-sage rounded-full text-[10px] font-black uppercase tracking-widest leading-none">Sales Forecast</div>
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesTrend}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={theme === 'natural' ? '#4A5D4E' : '#6366f1'} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={theme === 'natural' ? '#4A5D4E' : '#6366f1'} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'natural' ? '#E8E4DF' : '#e2e8f0'} opacity={0.5} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} tickFormatter={(val) => `$${val}`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', background: '#fff' }}
                    itemStyle={{ color: '#4f46e5', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="total" stroke={theme === 'natural' ? '#4A5D4E' : '#6366f1'} strokeWidth={4} fillOpacity={1} fill="url(#colorTotal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Side Panel: Insights */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="xl:col-span-4 bg-[#F2F4F7] dark:bg-slate-800/40 [[data-theme=natural]_&]:bg-natural-surface p-8 rounded-[2.5rem] border border-white/50 dark:border-slate-700/50 shadow-inner flex flex-col"
          >
            <div className="flex items-center space-x-3 mb-6">
               <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-sm">
                  <ShoppingBag className="w-5 h-5 text-indigo-500" />
               </div>
               <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white [[data-theme=natural]_&]:font-serif">Market Basket</h3>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Relationship Analysis</p>
               </div>
            </div>
            
            <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {MARKET_BASKET_DATA.map((item, idx) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="p-5 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/50 flex items-center space-x-4 shadow-sm hover:translate-y-[-2px] transition-transform"
                >
                  <div className="w-12 h-12 rounded-full ring-4 ring-indigo-50 dark:ring-indigo-900/20 [[data-theme=natural]_&]:ring-natural-surface flex items-center justify-center bg-indigo-600 [[data-theme=natural]_&]:bg-natural-sage text-white text-sm font-black">
                    {Math.round(item.confidence * 100)}<span className="text-[10px] opacity-70">%</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{item.productA} <span className="text-slate-300">+</span> {item.productB}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Lift: <span className="text-indigo-600 dark:text-indigo-400">{item.lift}</span></span>
                      <div className="w-1 h-1 rounded-full bg-slate-300" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Supp: {item.support}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              <div className="mt-8 p-6 bg-indigo-600/5 [[data-theme=natural]_&]:bg-natural-sage/5 rounded-3xl border border-indigo-100/50 [[data-theme=natural]_&]:border-natural-border">
                <p className="text-xs font-serif leading-relaxed text-indigo-700 dark:text-indigo-300 [[data-theme=natural]_&]:text-natural-sage italic">
                  "Rekomendasi: Optimalkan bundling item dengan Lift di atas 1.4 untuk mendongkrak margin hingga 8% bulan depan."
                </p>
              </div>
            </div>

            <button className="mt-8 w-full py-4 bg-slate-950 dark:bg-indigo-600 [[data-theme=natural]_&]:bg-natural-sage text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-indigo-200 dark:shadow-none">
              Explore All Relations
            </button>
          </motion.div>
        </div>

        {/* Scatter & Table Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Scatter Chart */}
          <div className="lg:col-span-2 bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/50 dark:border-slate-700/50 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-black text-slate-900 dark:text-white [[data-theme=natural]_&]:font-serif [[data-theme=natural]_&]:text-natural-heading">Korelasi Harga & Rating</h3>
              <div className="flex items-center space-x-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">N={filteredData.length} User Data</span>
              </div>
            </div>

            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'natural' ? '#E8E4DF' : '#e2e8f0'} opacity={0.5} />
                  <XAxis type="number" dataKey="unitPrice" name="Price" unit="$" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                  <YAxis type="number" dataKey="rating" name="Rating" domain={[0, 10]} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                  <ZAxis type="number" range={[100, 500]} />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }} 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700">
                            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">{data.productLine}</p>
                            <div className="space-y-1">
                              <p className="text-sm font-medium">Harga: <span className="font-black text-slate-900 dark:text-white">${data.unitPrice}</span></p>
                              <p className="text-sm font-medium">Rating: <span className="font-black text-amber-500">{data.rating}</span></p>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Scatter name="Sales" data={filteredData}>
                    {filteredData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={theme === 'natural' ? '#4A5D4E' : '#6366f1'} fillOpacity={0.6} strokeWidth={2} stroke="#fff" />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex flex-wrap gap-4 mt-8 justify-center border-t border-slate-50 dark:border-slate-700 pt-6">
              {PRODUCT_LINES.map((pl, i) => (
                <div key={pl} className="flex items-center space-x-2">
                  <div className={cn("w-2 h-2 rounded-full", [
                    'bg-indigo-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-violet-500', 'bg-pink-500'
                  ][i])} />
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{pl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recents Table */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-black text-slate-900 dark:text-white [[data-theme=natural]_&]:font-serif">Transaksi Terbaru</h3>
                <button className="text-indigo-600 dark:text-indigo-400 [[data-theme=natural]_&]:text-natural-sage text-[10px] font-black uppercase tracking-widest px-4 py-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-xl transition-colors">Lihat Semua</button>
              </div>
              
              <div className="space-y-3 flex-1 overflow-y-auto">
                {filteredData.slice(0, 6).map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-all group"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center font-black text-indigo-600 dark:text-indigo-400 shadow-sm">
                          {item.branch}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">{item.productLine}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{item.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-black text-slate-800 dark:text-white">${item.total.toFixed(0)}</p>
                        <div className="flex items-center justify-end space-x-1 mt-0.5">
                           <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                           <span className="text-[10px] font-bold text-slate-500">{item.rating}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="mt-16 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-400 [[data-theme=natural]_&]:text-natural-muted font-black uppercase tracking-[0.2em] border-t border-slate-200/50 dark:border-slate-800/50 pt-8 pb-12 gap-4 print:hidden">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse" />
            <span>Sistem CRM v5.0.0 • Verified Environment</span>
          </div>
          <div className="flex items-center gap-8">
            <span className="cursor-pointer hover:text-indigo-600 transition-colors">Documentation</span>
            <span className="cursor-pointer hover:text-indigo-600 transition-colors">Support Center</span>
            <span 
              onClick={handlePrintPDF}
              className="cursor-pointer hover:text-indigo-600 transition-colors"
            >
              Export PDF
            </span>
            <button 
              onClick={handleDownloadCSV}
              className="cursor-pointer hover:text-indigo-600 px-6 py-2 bg-white dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:shadow-md font-black"
            >
              Export Analytics (CSV)
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
