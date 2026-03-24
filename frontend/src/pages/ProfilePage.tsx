import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Calendar } from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
      <div className="card-premium">
        <div className="flex flex-col md:flex-row items-center gap-8 border-b border-slate-50 pb-10 mb-10">
          <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
            {user.avatar_url ? (
              <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <User className="w-16 h-16 text-primary" />
            )}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-black mb-2">{user.name}</h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-full">
                {user.role}
              </span>
              <span className="text-slate-500 text-sm flex items-center gap-1">
                <Mail className="w-4 h-4" /> {user.email}
              </span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" /> Üyelik Bilgileri
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Hesap Türü</p>
                <p className="font-semibold text-slate-700">{user.role === 'ADMIN' ? 'Site Yöneticisi' : 'Topluluk Üyesi'}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">E-posta</p>
                <p className="font-semibold text-slate-700">{user.email}</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" /> Son Aktiviteler
            </h2>
            <div className="flex flex-col items-center justify-center py-10 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-100">
              <p className="text-slate-400 font-medium">Henüz bir aktivite bulunmuyor.</p>
              <button className="mt-4 text-primary font-bold text-sm hover:underline hover:translate-x-1 transition-all">
                Etkinliklere Göz At →
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-12 flex justify-end">
           <button className="btn btn-outline text-red-500 border-red-100 hover:bg-red-50 hover:border-red-200">
              Şifre Değiştir
           </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
