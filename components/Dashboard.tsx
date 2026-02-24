
import React, { useMemo, useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { CheckCircle2, Clock, XCircle, Users, Activity, TrendingUp } from 'lucide-react';
import { turnStore } from './turnStore';

const Dashboard: React.FC = () => {
  const turns = turnStore.getAll();
  const stats = turnStore.getStats();
  const [isDark, setIsDark] = useState(false);

  // Detectar el tema actual
  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    checkTheme();

    // Observar cambios en el tema
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  const pieData = [
    { name: 'Completados', value: stats.completed, color: '#10b981' },
    { name: 'Pendientes', value: stats.pending, color: '#6366f1' },
    { name: 'Cancelados', value: stats.cancelled, color: '#ef4444' },
  ];

  const serviceData = useMemo(() => {
    return Object.entries(stats.byService).map(([name, value]) => ({ name, value }));
  }, [stats]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold font-space text-slate-900 dark:text-white transition-colors">Centro de Comando</h2>
        <p className="text-slate-500 dark:text-slate-400">Visión panorámica de tus operaciones institucionales.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-[2rem] shadow-sm flex items-center gap-4 transition-all hover:shadow-md hover:-translate-y-1 duration-300" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm font-medium opacity-60">Pendientes</p>
            <p className="text-3xl font-bold font-space">{stats.pending}</p>
          </div>
        </div>
        <div className="p-6 rounded-[2rem] shadow-sm flex items-center gap-4 transition-all hover:shadow-md hover:-translate-y-1 duration-300" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-sm font-medium opacity-60">Completados</p>
            <p className="text-3xl font-bold font-space">{stats.completed}</p>
          </div>
        </div>
        <div className="p-6 rounded-[2rem] shadow-sm flex items-center gap-4 transition-all hover:shadow-md hover:-translate-y-1 duration-300" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400">
            <XCircle size={24} />
          </div>
          <div>
            <p className="text-sm font-medium opacity-60">Cancelados</p>
            <p className="text-3xl font-bold font-space">{stats.cancelled}</p>
          </div>
        </div>
        <div className="p-6 rounded-[2rem] shadow-sm flex items-center gap-4 transition-all hover:shadow-md hover:-translate-y-1 duration-300" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-sm font-medium opacity-60">Total Turnos</p>
            <p className="text-3xl font-bold font-space">{turns.length}</p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-8 rounded-[2rem] shadow-sm transition-colors card-hover animate-fade-in-up stagger-2" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="text-indigo-500" size={20} />
            <h3 className="font-bold text-lg">Servicios más Solicitados</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={serviceData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={isDark ? '#334155' : '#e2e8f0'}
                />
                <XAxis
                  dataKey="name"
                  fontSize={10}
                  stroke={isDark ? '#64748b' : '#475569'}
                />
                <YAxis
                  fontSize={12}
                  stroke={isDark ? '#64748b' : '#475569'}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#0f172a' : '#ffffff',
                    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
                    borderRadius: '12px',
                    color: isDark ? '#fff' : '#0f172a'
                  }}
                  cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }}
                />
                <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-8 rounded-[2rem] shadow-sm transition-colors card-hover animate-fade-in-up stagger-3" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
          <div className="flex items-center gap-2 mb-6">
            <Users className="text-indigo-500" size={20} />
            <h3 className="font-bold text-lg">Estado de Turnos</h3>
          </div>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#0f172a' : '#ffffff',
                    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
                    borderRadius: '12px',
                    color: isDark ? '#fff' : '#0f172a'
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  wrapperStyle={{ color: isDark ? '#cbd5e1' : '#475569' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
