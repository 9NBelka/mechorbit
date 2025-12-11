import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, Users, Clock, AlertCircle } from 'lucide-react';

const dataEfficiency = [
  { time: '09:00', efficiency: 65, load: 40 },
  { time: '11:00', efficiency: 95, load: 80 },
  { time: '13:00', efficiency: 85, load: 70 },
  { time: '15:00', efficiency: 55, load: 50 }, // Downtime simulated
  { time: '17:00', efficiency: 90, load: 85 },
];

const kpiData = [
  { name: 'Пост 1', value: 85 },
  { name: 'Пост 2', value: 62 },
  { name: 'Пост 3', value: 91 },
];

export const DashboardMockup: React.FC = () => {
  return (
    <div className="bg-brand-darker border border-brand-900 rounded-xl shadow-2xl overflow-hidden text-slate-300 relative group">
      {/* Top Bar */}
      <div className="bg-brand-900/30 p-4 border-b border-brand-800 flex justify-between items-center">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="text-xs font-mono text-brand-500">MECHorbit v2.0 // LIVE</div>
      </div>

      <div className="grid grid-cols-12 gap-0">
        {/* Sidebar */}
        <div className="col-span-2 border-r border-brand-800 bg-brand-900/10 p-4 hidden md:block">
           <div className="space-y-4">
              <div className="h-8 w-8 bg-brand-500 rounded-md flex items-center justify-center text-white"><Activity size={16}/></div>
              <div className="h-8 w-8 bg-brand-900/50 rounded-md flex items-center justify-center"><Users size={16}/></div>
              <div className="h-8 w-8 bg-brand-900/50 rounded-md flex items-center justify-center"><Clock size={16}/></div>
           </div>
        </div>

        {/* Main Content */}
        <div className="col-span-12 md:col-span-10 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* KPI Cards */}
            <div className="bg-brand-900/20 p-4 rounded-lg border border-brand-800">
              <p className="text-xs text-slate-400 uppercase">Завантаженість</p>
              <h3 className="text-2xl font-bold text-white">87%</h3>
              <p className="text-xs text-green-400 flex items-center mt-1">+12% <span className="text-slate-500 ml-1">vs вчора</span></p>
            </div>
            <div className="bg-brand-900/20 p-4 rounded-lg border border-brand-800">
              <p className="text-xs text-slate-400 uppercase">Активні візити</p>
              <h3 className="text-2xl font-bold text-white">14</h3>
              <p className="text-xs text-slate-500 mt-1">2 в черзі</p>
            </div>
            <div className="bg-brand-900/20 p-4 rounded-lg border border-brand-800 flex items-center justify-between">
               <div>
                  <p className="text-xs text-slate-400 uppercase">Простій (AI Alert)</p>
                  <h3 className="text-2xl font-bold text-red-400">12 хв</h3>
               </div>
               <AlertCircle className="text-red-500 animate-pulse" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Chart 1: Efficiency */}
            <div className="bg-brand-900/10 p-4 rounded-lg border border-brand-800">
              <h4 className="text-sm font-semibold mb-4 text-slate-200">Ефективність постів (Live)</h4>
              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dataEfficiency}>
                    <defs>
                      <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#475569" fontSize={10} />
                    <YAxis stroke="#475569" fontSize={10} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                    />
                    <Area type="monotone" dataKey="efficiency" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorEff)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Post Load */}
             <div className="bg-brand-900/10 p-4 rounded-lg border border-brand-800">
              <h4 className="text-sm font-semibold mb-4 text-slate-200">Завантаження постів</h4>
              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={kpiData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="name" stroke="#475569" fontSize={10} />
                    <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}/>
                    <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Overlay Decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-transparent to-transparent pointer-events-none opacity-50"></div>
    </div>
  );
};