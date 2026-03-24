import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from './UI';
import { LogOut, User, Bell, BookOpen, Calendar, Shield, Search } from 'lucide-react';
import logoImg from '../assets/logo.png';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-6 inset-x-0 z-50 px-4 max-w-7xl mx-auto">
      <div className="bg-white/70 backdrop-blur-2xl border border-white/40 shadow-[0_12px_48px_rgba(0,0,0,0.06)] rounded-[32px] px-6 sm:px-10 h-20 flex justify-between items-center group transition-all duration-500 hover:shadow-[0_24px_80px_rgba(37,99,235,0.1)]">
        
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 group-hover:scale-105 transition-transform duration-500">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center p-2.5 shadow-xl shadow-blue-500/20">
            <img src={logoImg} alt="UNİG Logo" className="w-full h-full object-contain brightness-0 invert" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter text-slate-800 leading-none">UNİG</span>
            <span className="text-[10px] font-black tracking-[0.2em] text-primary uppercase mt-1 leading-none">TOPLULUĞU</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-12">
          <Link to="/trainings" className="flex items-center space-x-2 text-sm font-bold text-slate-500 hover:text-primary transition-all hover:-translate-y-0.5">
            <BookOpen className="w-4 h-4 opacity-70" />
            <span>Eğitimler</span>
          </Link>
          <Link to="/events" className="flex items-center space-x-2 text-sm font-bold text-slate-500 hover:text-primary transition-all hover:-translate-y-0.5">
            <Calendar className="w-4 h-4 opacity-70" />
            <span>Etkinlikler</span>
          </Link>
          <Link to="/philosophy" className="flex items-center space-x-2 text-sm font-bold text-slate-500 hover:text-primary transition-all hover:-translate-y-0.5">
            <Shield className="w-4 h-4 opacity-70" />
            <span>Felsefe</span>
          </Link>
        </div>

        {/* User Section */}
        <div className="flex items-center space-x-4">
          <button className="hidden sm:flex p-3 text-slate-400 hover:text-primary transition-colors hover:bg-slate-50 rounded-2xl">
            <Search className="w-5 h-5" />
          </button>
          
          {user ? (
            <div className="flex items-center space-x-4">
              <div className="w-px h-8 bg-slate-100 mx-2 hidden sm:block"></div>
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="flex items-center hover:scale-110 transition-transform cursor-pointer">
                   <div className="w-11 h-11 bg-slate-50 rounded-2xl border-2 border-white shadow-md flex items-center justify-center overflow-hidden">
                      {user.avatar_url ? <img src={user.avatar_url} alt={user.name} /> : <User className="w-5 h-5 text-slate-400"/>}
                   </div>
                </Link>
                <button onClick={logout} className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link to="/login" className="hidden sm:block">
                <Button variant="ghost" className="text-sm">Giriş Yap</Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" className="text-sm shadow-xl shadow-blue-500/20">Aramıza Katıl</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
