import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DoctrinePage } from './pages/DoctrinePage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { ApplicationsPage } from './pages/admin/ApplicationsPage';
import { MembersPage } from './pages/admin/MembersPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import EventsPage from './pages/admin/EventsPage';
import AddEventPage from './pages/admin/AddEventPage';
import ProfilePage from './pages/ProfilePage';
import PublicEventsPage from './pages/PublicEventsPage';

// Simple Training/Event placeholders
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="pt-24 pb-12 px-6 flex flex-col items-center justify-center min-h-[60vh]">
    <h1 className="text-4xl font-black tracking-tight">{title} Yakında Burada!</h1>
    <p className="text-gray-500 mt-4 font-medium text-lg">Bu sayfa üzerinde çalışıyoruz. Çok yakında yayında olacağız.</p>
  </div>
);

const AppRoutes: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Routes with Navbar */}
      <Route element={<><Navbar /><Outlet /></>}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/philosophy" element={<DoctrinePage />} />
        <Route path="/trainings" element={<PlaceholderPage title="Eğitimler" />} />
        <Route path="/events" element={<PublicEventsPage />} />
        <Route path="/profile" element={user ? <ProfilePage /> : <Navigate to="/login" />} />
      </Route>
      
      {/* Admin Routes (No Global Navbar) */}
      <Route path="/admin" element={<AdminLayout />}>
         <Route index element={<AdminDashboard />} />
         <Route path="applications" element={<ApplicationsPage />} />
         <Route path="members" element={<MembersPage />} />
         <Route path="events" element={<EventsPage />} />
         <Route path="events/new" element={<AddEventPage />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
