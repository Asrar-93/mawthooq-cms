
import React from 'react';
import { 
  Users, 
  FileCheck, 
  AlertCircle, 
  Clock, 
  TrendingUp 
} from 'lucide-react';
import { Contract, ContractStatus } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

interface DashboardProps {
  contracts: Contract[];
}

const Dashboard: React.FC<DashboardProps> = ({ contracts }) => {
  const activeCount = contracts.filter(c => c.status === ContractStatus.ACTIVE).length;
  const expiringCount = contracts.filter(c => c.status === ContractStatus.EXPIRING_SOON).length;
  const expiredCount = contracts.filter(c => c.status === ContractStatus.EXPIRED).length;

  const chartData = [
    { name: 'سارية', value: activeCount, color: '#10b981' },
    { name: 'قريبة الانتهاء', value: expiringCount, color: '#f59e0b' },
    { name: 'منتهية', value: expiredCount, color: '#ef4444' },
  ];

  const barData = [
    { name: 'يناير', total: 4 },
    { name: 'فبراير', total: 7 },
    { name: 'مارس', total: 12 },
    { name: 'أبريل', total: 9 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="إجمالي العقود" 
          value={contracts.length} 
          icon={<FileCheck className="text-blue-600" />} 
          trend="+5.2%"
          bgColor="bg-blue-50"
        />
        <StatCard 
          title="العقود السارية" 
          value={activeCount} 
          icon={<TrendingUp className="text-emerald-600" />} 
          trend="+12%"
          bgColor="bg-emerald-50"
        />
        <StatCard 
          title="تنبيهات الانتهاء" 
          value={expiringCount} 
          icon={<AlertCircle className="text-amber-600" />} 
          trend="-2"
          bgColor="bg-amber-50"
        />
        <StatCard 
          title="عقود منتهية" 
          value={expiredCount} 
          icon={<Clock className="text-rose-600" />} 
          trend="0"
          bgColor="bg-rose-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Distribution Chart */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6">توزيع حالة العقود</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {chartData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bar Chart Activity */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6">نشاط تسجيل العقود (شهري)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="total" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ 
  title: string; 
  value: number; 
  icon: React.ReactNode; 
  trend: string;
  bgColor: string;
}> = ({ title, value, icon, trend, bgColor }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between">
    <div>
      <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
      <h4 className="text-3xl font-bold text-slate-800">{value}</h4>
      <p className={`text-xs mt-2 font-medium ${trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-500'}`}>
        {trend} مقارنة بالشهر السابق
      </p>
    </div>
    <div className={`${bgColor} p-3 rounded-xl`}>
      {icon}
    </div>
  </div>
);

export default Dashboard;
