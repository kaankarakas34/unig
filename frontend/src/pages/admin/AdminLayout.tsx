import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, FileText, Calendar, 
  LogOut, ShieldCheck, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminLayout: React.FC = () => {
  const { logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { label: 'Gösterge Paneli', icon: <LayoutDashboard className="w-5 h-5"/>, path: '/admin' },
    { label: 'Başvurular', icon: <FileText className="w-5 h-5"/>, path: '/admin/applications' },
    { label: 'Üyeler', icon: <Users className="w-5 h-5"/>, path: '/admin/members' },
    { label: 'Etkinlik Yönetimi', icon: <Calendar className="w-5 h-5"/>, path: '/admin/events' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-slate-100 flex flex-col sticky top-0 h-screen">
        <div className="p-10">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center p-2 shadow-lg shadow-blue-500/20">
               <ShieldCheck className="text-white w-full h-full" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tighter text-slate-800 leading-none">UNİG</span>
              <span className="text-[8px] font-black tracking-[0.2em] text-primary uppercase mt-1">ADMIN</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-6 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center justify-between p-4 rounded-2xl font-bold transition-all duration-300 ${
                    isActive 
                    ? 'bg-primary text-white shadow-xl shadow-blue-500/20' 
                    : 'text-slate-400 hover:bg-slate-50 hover:text-primary'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-4 h-4" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-8 border-t border-slate-50">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 p-4 text-slate-400 font-bold hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Çıkış Yap</span>
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-1 overflow-auto bg-gradient-soft">
        <header className="h-24 bg-white/50 backdrop-blur-md border-b border-slate-100 px-12 flex justify-between items-center sticky top-0 z-40">
           <h1 className="text-2xl font-black text-slate-800 tracking-tight">
              {navItems.find(n => n.path === location.pathname)?.label || 'Yönetim Paneli'}
           </h1>
           <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                <span className="text-sm font-black text-slate-800">Murat Aksoy</span>
                <span className="text-[10px] font-black text-primary uppercase tracking-widest leading-none">KURUCU</span>
              </div>
              <div className="w-12 h-12 bg-slate-100 rounded-2xl border-2 border-white shadow-md"></div>
           </div>
        </header>

        <div className="p-12">
           <Outlet />
        </div>
      </main>
    </div>
  );
};
