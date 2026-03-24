import React, { useState } from 'react';
import { 
  ArrowLeft, Calendar, Clock, MapPin, 
  Users, AlignLeft, Layout, Send, CheckCircle, Image as ImageIcon
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

const AddEventPage: React.FC = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        startTime: '',
        endTime: '',
        location: '',
        capacity: 50,
        imageUrl: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            [name]: name === 'capacity' ? parseInt(value) : value 
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://127.0.0.1:4001/api/events', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSuccess(true);
            setTimeout(() => navigate('/admin/events'), 2000);
        } catch (err) {
            console.error('Error creating event:', err);
            alert('Etkinlik oluşturulurken bir hata oluştu.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-[40vh] flex flex-col items-center justify-center text-center gap-6">
                <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} 
                    className="w-32 h-32 bg-green-500 text-white rounded-[40px] flex items-center justify-center shadow-2xl shadow-green-500/20"
                >
                    <CheckCircle className="w-16 h-16" />
                </motion.div>
                <div className="space-y-2">
                    <h3 className="text-4xl font-black text-slate-800">Başarıyla Kaydedildi!</h3>
                    <p className="text-slate-400 font-bold">Etkinlik listesine yönlendiriliyorsunuz...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-12 pb-20">
            {/* Header */}
            <div className="flex items-center gap-8">
                <Link to="/admin/events" className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-sm border border-slate-50">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div>
                  <h2 className="text-4xl font-black text-slate-800 tracking-tight">Yeni Etkinlik Düzenle</h2>
                  <p className="text-slate-400 font-bold mt-1">Gerekli tüm detayları aşağıdan doldur.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div className="md:col-span-2 space-y-10">
                    {/* Image Preview / URL Input */}
                    <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-50 space-y-6">
                        <label className="flex items-center gap-3 text-slate-400 font-black text-xs uppercase tracking-widest pl-2">
                            <ImageIcon className="w-4 h-4 text-primary" />
                            <span>Kapak Görseli</span>
                        </label>
                        <div className="relative h-64 bg-slate-50 rounded-[35px] overflow-hidden group flex items-center justify-center">
                            {formData.imageUrl ? (
                                <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-center space-y-2">
                                    <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto">
                                        <ImageIcon className="w-8 h-8 text-slate-300" />
                                    </div>
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Görsel Önizleme</p>
                                </div>
                            )}
                        </div>
                        <input 
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleInputChange}
                            type="url" 
                            placeholder="Görsel URL adresini yapıştırın (Örn: https://...)"
                            className="w-full bg-slate-50 border border-slate-50 rounded-3xl py-4 px-8 font-bold text-slate-800 outline-none focus:border-primary/20 focus:bg-white transition-all text-sm"
                        />
                    </div>

                    <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-50 space-y-8">
                        <div className="space-y-4">
                            <label className="flex items-center gap-3 text-slate-400 font-black text-xs uppercase tracking-widest pl-2">
                                <Layout className="w-4 h-4 text-primary" />
                                <span>Etkinlik Başlığı</span>
                            </label>
                            <input required name="title" value={formData.title} onChange={handleInputChange} type="text" placeholder="Örn: Entelektüel Düşünce Atölyesi" className="w-full bg-slate-50 border border-slate-50 rounded-3xl py-6 px-10 font-bold text-xl text-slate-800 outline-none focus:border-primary/20 focus:bg-white transition-all" />
                        </div>
                        <div className="space-y-4">
                            <label className="flex items-center gap-3 text-slate-400 font-black text-xs uppercase tracking-widest pl-2">
                                <AlignLeft className="w-4 h-4 text-primary" />
                                <span>Detaylı Açıklama</span>
                            </label>
                            <textarea required name="description" value={formData.description} onChange={handleInputChange} placeholder="Etkinlik içeriği..." rows={8} className="w-full bg-slate-50 border border-slate-50 rounded-3xl py-6 px-10 font-bold text-lg text-slate-800 outline-none focus:border-primary/20 focus:bg-white transition-all resize-none" />
                        </div>
                    </div>
                </div>

                <div className="space-y-10 h-fit sticky top-36">
                    <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-50 space-y-10">
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <label className="flex items-center gap-3 text-slate-400 font-black text-xs uppercase tracking-widest pl-2">
                                    <Clock className="w-4 h-4 text-primary" />
                                    <span>Başlangıç</span>
                                </label>
                                <input required name="startTime" value={formData.startTime} onChange={handleInputChange} type="datetime-local" className="w-full bg-slate-50 border border-slate-50 rounded-2xl py-4 px-6 font-bold text-slate-800 outline-none focus:border-primary/20 focus:bg-white transition-all" />
                            </div>
                            <div className="space-y-4">
                                <label className="flex items-center gap-3 text-slate-400 font-black text-xs uppercase tracking-widest pl-2">
                                    <Clock className="w-4 h-4 text-primary" />
                                    <span>Bitiş</span>
                                </label>
                                <input required name="endTime" value={formData.endTime} onChange={handleInputChange} type="datetime-local" className="w-full bg-slate-50 border border-slate-50 rounded-2xl py-4 px-6 font-bold text-slate-800 outline-none focus:border-primary/20 focus:bg-white transition-all" />
                            </div>
                        </div>
                        <button disabled={loading} type="submit" className="w-full bg-primary text-white py-6 rounded-3xl font-black shadow-2xl shadow-blue-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:bg-slate-200">
                            {loading ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><Send className="w-5 h-5 translate-x-1 -translate-y-1 rotate-45" /><span>Yayınla</span></>}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AddEventPage;
