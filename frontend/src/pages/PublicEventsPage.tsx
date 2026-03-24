import React, { useState, useEffect } from 'react';
import api from '../lib/api';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  location: string;
  capacity: number;
}

const PublicEventsPage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get('/events');
      setEvents(data);
    } catch (error) {
      console.error('Failed to fetch events', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-32 pb-20 px-6 flex justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <h1 className="text-5xl font-black mb-6">Etkinlikler</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
          UNİG topluluğu olarak düzenlediğimiz etkinliklere katılın, ağınızı genişletin ve yeni şeyler öğrenin.
        </p>
      </div>

      {events.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-100">
           <Calendar className="w-16 h-16 text-slate-200 mx-auto mb-4" />
           <p className="text-slate-400 text-lg font-bold">Yakın zamanda planlanmış etkinlik bulunmuyor.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="card-premium flex flex-col group cursor-pointer">
              <div className="mb-6 flex justify-between items-start">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase tracking-wider">
                  {new Date(event.start_time).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{event.title}</h3>
              <p className="text-slate-500 mb-8 line-clamp-3 text-sm leading-relaxed">
                {event.description}
              </p>

              <div className="mt-auto pt-6 border-t border-slate-50 space-y-3">
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Users className="w-4 h-4 text-primary" />
                  <span>Kapasite: {event.capacity} Kişi</span>
                </div>
              </div>
              
              <button className="mt-8 btn btn-primary w-full py-4 text-sm">
                Detayları Gör <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PublicEventsPage;
