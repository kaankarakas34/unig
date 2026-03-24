import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search, Filter, ShieldCheck, Mail, Phone, Calendar, User, Award, Zap } from 'lucide-react';
import { Button } from '../../components/UI';

interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

export const MembersPage: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://127.0.0.1:4001/api/users', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMembers(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Fetch members error:', error);
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  return (
    <div className="space-y-12">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="relative w-full max-w-md">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5"/>
             <input className="w-full pl-12 pr-6 py-4 rounded-3xl bg-white border border-slate-100 shadow-sm focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-bold placeholder:text-slate-300" placeholder="Üye Ara..." />
          </div>
          <div className="flex gap-4">
             <Button className="rounded-2xl border border-slate-100 bg-white" variant="ghost">
                <Filter className="w-4 h-4 mr-2" /> Role Göre
             </Button>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
             <div className="p-20 text-center text-slate-400 font-black animate-pulse uppercase tracking-[0.2em] col-span-full">Yükleniyor...</div>
        ) : members.length === 0 ? (
             <div className="p-20 text-center text-slate-400 bg-white rounded-[40px] border border-slate-100 col-span-full font-bold">Henüz kayıtlı üye bulunmamaktadır.</div>
        ) : (
           members.map(member => (
              <motion.div 
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-premium p-8 group border-transparent hover:border-primary/10"
              >
                  <div className="flex items-start justify-between mb-8">
                     <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center text-primary font-black text-2xl shadow-inner group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        {member.name[0]}
                     </div>
                     <span className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase border ${
                        member.role === 'ADMIN' ? 'bg-orange-50 text-orange-600 border-orange-100' : 'bg-primary/5 text-primary border-primary/10'
                     }`}>
                        {member.role === 'ADMIN' ? 'Kurucu' : 'Asil Üye'}
                     </span>
                  </div>

                  <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-6">{member.name}</h3>

                  <div className="space-y-4 mb-8 pb-8 border-b border-slate-50">
                     <div className="flex items-center gap-3 text-slate-500 font-bold text-sm">
                        <Mail className="w-4 h-4 opacity-50" /> {member.email}
                     </div>
                     <div className="flex items-center gap-3 text-slate-500 font-bold text-sm">
                        <Calendar className="w-4 h-4 opacity-50" /> {new Date(member.created_at).toLocaleDateString()}
                     </div>
                  </div>

                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl text-slate-400 text-xs font-black">
                         <Zap className="w-3.5 h-3.5 fill-slate-200" /> 120 KP
                     </div>
                     <button className="p-3 text-slate-300 hover:text-primary transition-all hover:bg-primary/5 rounded-2xl">
                        <Award className="w-5 h-5" />
                     </button>
                  </div>
              </motion.div>
           ))
        )}
      </div>
    </div>
  );
};
