import React, { useState, useEffect } from 'react';
import { Plus, Calendar, MapPin, Users, ChevronRight, Search, Filter, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

interface Event {
  id: string;
  title: string;
  description: string;
  start_time: string;
  location: string;
  capacity: number;
  image_url: string;
}

const EventsPage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://127.0.0.1:4001/api/events', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setEvents(res.data);
      } catch (err) {
        console.error('Error fetching events:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Etkinlikler</h2>
          <p className="text-slate-400 font-bold mt-2">Toplam {events.length} aktif etkinlik.</p>
        </div>
        <Link to="/admin/events/new" className="flex items-center gap-3 bg-primary text-white px-8 py-5 rounded-3xl font-black shadow-xl shadow-blue-500/20 hover:scale-105 transition-all group">
          <div className="bg-white/20 p-2 rounded-xl group-hover:rotate-90 transition-transform"><Plus className="w-5 h-5" /></div>
          <span>Yeni Etkinlik Düzenle</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {loading ? (
            <div className="h-80 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        ) : events.length === 0 ? (
            <div className="bg-white p-20 rounded-[40px] border-2 border-dashed border-slate-100 flex flex-col items-center text-center gap-6">
                <div className="w-24 h-24 bg-slate-50 rounded-[35px] flex items-center justify-center text-slate-200"><Calendar className="w-12 h-12" /></div>
                <div><h3 className="text-2xl font-black text-slate-800">Henüz Etkinlik Yok</h3></div>
                <Link to="/admin/events/new" className="text-primary font-black hover:underline">Oluştur</Link>
            </div>
        ) : events.map((event, index) => (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} key={event.id} className="group bg-white p-6 rounded-[40px] shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 transition-all flex items-center gap-10">
            <div className="w-32 h-32 bg-slate-50 rounded-[30px] flex-shrink-0 relative overflow-hidden flex items-center justify-center border border-slate-100">
                {event.image_url ? (
                  <img src={event.image_url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                ) : (
                  <div className="text-center">
                    <span className="block text-2xl font-black text-primary">{new Date(event.start_time).getDate()}</span>
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{new Date(event.start_time).toLocaleString('tr-TR', { month: 'long' })}</span>
                  </div>
                )}
            </div>
            <div className="flex-1 space-y-4">
              <div><h3 className="text-2xl font-black text-slate-800 transition-colors">{event.title}</h3><p className="text-slate-400 font-bold line-clamp-1 mt-1">{event.description}</p></div>
              <div className="flex items-center gap-8 text-slate-500 font-bold text-sm">
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary/50" /><span>{event.location}</span></div>
                <div className="flex items-center gap-2"><Users className="w-4 h-4 text-primary/50" /><span>{event.capacity} Kişi</span></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default EventsPage;
