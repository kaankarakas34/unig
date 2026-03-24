import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, XCircle, Search, Filter, 
  MapPin, GraduationCap, Heart, MessageSquare,
  Clock, ArrowRight, User
} from 'lucide-react';
import { Button } from '../../components/UI';

interface Application {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  city: string;
  district: string;
  school: string;
  department: string;
  hobbies: string;
  curiosity_topic: string;
  contribution: string;
  sharing_preference: string;
  mentorship_experience: string;
  content_followed: string;
  future_vision: string;
  community_expectation: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  created_at: string;
}

export const ApplicationsPage: React.FC = () => {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  const fetchApps = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://127.0.0.1:4001/api/applications', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setApps(res.data);
      setLoading(false);
    } catch (error) {
       console.error('Fetch error:', error);
       setLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  const handleApprove = async (id: string) => {
    if (!window.confirm('Bu başvuruyu onaylamak istediğinize emin misiniz?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.post(`http://127.0.0.1:4001/api/applications/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchApps();
      setSelectedApp(null);
    } catch (error) {
      alert('Onaylama sırasında hata oluştu');
    }
  };

  const handleReject = async (id: string) => {
     if (!window.confirm('Bu başvuruyu reddetmek istediğinize emin misiniz?')) return;
     try {
       const token = localStorage.getItem('token');
       await axios.post(`http://127.0.0.1:4001/api/applications/${id}/reject`, {}, {
         headers: { Authorization: `Bearer ${token}` }
       });
       fetchApps();
       setSelectedApp(null);
     } catch (error) {
       alert('Reddetme sırasında hata oluştu');
     }
  };

  return (
    <div className="space-y-12">
      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="relative w-full max-w-md">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5"/>
             <input className="w-full pl-12 pr-6 py-4 rounded-3xl bg-white border border-slate-100 shadow-sm focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-bold placeholder:text-slate-300" placeholder="Başvuru Ara..." />
          </div>
          <div className="flex gap-4">
             <Button variant="ghost" className="rounded-2xl border border-slate-100 bg-white">
                <Filter className="w-4 h-4 mr-2" /> Filtrele
             </Button>
          </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* List */}
        <div className="space-y-4">
          {loading ? (
             <div className="p-20 text-center text-slate-400 font-black animate-pulse uppercase tracking-[0.2em]">Yükleniyor...</div>
          ) : apps.length === 0 ? (
             <div className="p-20 text-center text-slate-400 bg-white rounded-[40px] border border-slate-100">Henüz başvuru bulunmamaktadır.</div>
          ) : (
             apps.map(app => (
                <motion.div 
                    key={app.id} 
                    onClick={() => setSelectedApp(app)}
                    className={`p-6 bg-white rounded-[32px] border cursor-pointer transition-all duration-300 group ${
                        selectedApp?.id === app.id ? 'border-primary ring-4 ring-primary/5' : 'border-white hover:border-slate-100 hover:shadow-xl'
                    }`}
                >
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                         <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 font-black text-xl group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                            {app.full_name[0]}
                         </div>
                         <div>
                            <h3 className="font-black text-slate-800 text-lg">{app.full_name}</h3>
                            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{app.email}</span>
                         </div>
                      </div>
                      <div className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase border ${
                          app.status === 'PENDING' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' : 
                          app.status === 'APPROVED' ? 'bg-green-50 text-green-600 border-green-100' : 
                          'bg-red-50 text-red-600 border-red-100'
                      }`}>
                         {app.status === 'PENDING' ? 'Bekliyor' : app.status === 'APPROVED' ? 'Onaylandı' : 'Reddedildi'}
                      </div>
                   </div>
                </motion.div>
             ))
          )}
        </div>

        {/* Details Area */}
        <div className="sticky top-32 h-[calc(100vh-160px)]">
           <AnimatePresence mode="wait">
             {selectedApp ? (
                <motion.div 
                    initial={{ opacity: 0, x: 20 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    exit={{ opacity: 0, x: 20 }}
                    key={selectedApp.id}
                    className="h-full bg-white rounded-[40px] border border-slate-100 shadow-2xl overflow-hidden flex flex-col"
                >
                    <div className="p-10 border-b border-slate-50 flex justify-between items-start">
                       <div>
                          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-full mb-4 border border-slate-100">
                             <Clock className="w-3.5 h-3.5 text-slate-400" />
                             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Başvuru Tarihi: {new Date(selectedApp.created_at).toLocaleDateString()}</span>
                          </div>
                          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">{selectedApp.full_name}</h2>
                          <div className="flex flex-wrap items-center gap-4 mt-6">
                             <div className="flex items-center gap-2 text-slate-400 font-bold text-sm bg-slate-50 px-4 py-2 rounded-xl">
                                <MapPin className="w-4 h-4" /> {selectedApp.city}, {selectedApp.district}
                             </div>
                             <div className="flex items-center gap-2 text-primary font-bold text-sm bg-primary/5 px-4 py-2 rounded-xl">
                                <GraduationCap className="w-4 h-4" /> {selectedApp.school} - {selectedApp.department}
                             </div>
                          </div>
                       </div>
                       
                       {selectedApp.status === 'PENDING' && (
                          <div className="flex gap-2">
                            <Button onClick={() => handleApprove(selectedApp.id)} className="bg-green-500 hover:bg-green-600 rounded-2xl shadow-green-500/10"><CheckCircle2 className="w-5 h-5" /></Button>
                            <Button onClick={() => handleReject(selectedApp.id)} className="bg-red-500 hover:bg-red-600 rounded-2xl shadow-red-500/10"><XCircle className="w-5 h-5" /></Button>
                          </div>
                       )}
                    </div>

                    <div className="flex-1 overflow-auto p-12 space-y-12 bg-gradient-soft">
                       <div>
                          <label className="text-xs font-black text-primary uppercase tracking-[0.3em] mb-4 block">Felsefi Portre</label>
                          <div className="space-y-6">
                             <div className="bg-white/50 p-6 rounded-[28px] border border-white">
                                <span className="font-black text-slate-800 text-sm mb-2 block flex items-center gap-2"><ArrowRight className="w-4 h-4 text-primary" /> Merak Konuları</span>
                                <p className="text-slate-600 font-medium leading-relaxed italic">"{selectedApp.curiosity_topic}"</p>
                             </div>
                             <div className="bg-white/50 p-6 rounded-[28px] border border-white">
                                <span className="font-black text-slate-800 text-sm mb-2 block flex items-center gap-2"><ArrowRight className="w-4 h-4 text-primary" /> Paylaşım Felsefesi</span>
                                <p className="text-slate-600 font-medium leading-relaxed italic">"{selectedApp.sharing_preference}"</p>
                             </div>
                             <div className="bg-white/50 p-6 rounded-[28px] border border-white">
                                <span className="font-black text-slate-800 text-sm mb-2 block flex items-center gap-2"><ArrowRight className="w-4 h-4 text-primary" /> Katkı Beklentisi</span>
                                <p className="text-slate-600 font-medium leading-relaxed italic">"{selectedApp.contribution}"</p>
                             </div>
                          </div>
                       </div>

                       <div>
                          <label className="text-xs font-black text-primary uppercase tracking-[0.3em] mb-4 block">Vizyon & Tecrübe</label>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="p-6 bg-white rounded-3xl border border-slate-50">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Mentorluk</span>
                                <p className="text-slate-700 font-bold">{selectedApp.mentorship_experience}</p>
                             </div>
                             <div className="p-6 bg-white rounded-3xl border border-slate-50">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Hobiler</span>
                                <p className="text-slate-700 font-bold">{selectedApp.hobbies}</p>
                             </div>
                          </div>
                       </div>

                       <div className="bg-white rounded-[32px] p-8 border border-primary/10 shadow-xl shadow-blue-500/5">
                          <label className="text-xs font-black text-primary uppercase tracking-[0.3em] mb-4 block flex items-center gap-2"><Heart className="w-4 h-4 fill-primary/20" /> Gelecek Vizyonu</label>
                          <p className="text-slate-700 font-bold leading-relaxed">{selectedApp.future_vision}</p>
                       </div>
                    </div>
                </motion.div>
             ) : (
                <div className="h-full bg-slate-50/50 rounded-[40px] border-4 border-dashed border-slate-200 flex flex-col items-center justify-center p-20 text-center">
                    <div className="w-20 h-20 bg-slate-100 rounded-[32px] flex items-center justify-center text-slate-300 mb-8"><User className="w-10 h-10" /></div>
                    <h3 className="text-2xl font-black text-slate-400 tracking-tight">Detayları görmek için <br /> bir başvuru seçin.</h3>
                </div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
