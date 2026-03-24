import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Clock, Calendar, Zap } from 'lucide-react';

interface Stats {
  totalMembers: number;
  pendingApplications: number;
  announcedEvents: number;
  totalKP: string;
}

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://127.0.0.1:4001/api/users/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(res.data);
      } catch (error) {
        console.error('Error fetching admin stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-20">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const statCards = [
    { label: 'Toplam Üye', value: stats?.totalMembers || 0, icon: <Users className="w-8 h-8"/>, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Bekleyen Başvuru', value: stats?.pendingApplications || 0, icon: <Clock className="w-8 h-8"/>, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { label: 'Duyurulan Etkinlik', value: stats?.announcedEvents || 0, icon: <Calendar className="w-8 h-8"/>, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Toplam KP', value: stats?.totalKP || '0', icon: <Zap className="w-8 h-8"/>, color: 'text-red-500', bg: 'bg-red-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {statCards.map((stat, i) => (
        <div key={i} className="p-8 bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/20">
          <div className={`w-16 h-16 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-6 shadow-inner`}>
            {stat.icon}
          </div>
          <span className="text-sm font-black text-slate-400 uppercase tracking-widest block mb-2">{stat.label}</span>
          <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{stat.value}</h3>
        </div>
      ))}
    </div>
  );
};
