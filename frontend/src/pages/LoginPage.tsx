import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button, Input } from '../components/UI';
import { useAuth } from '../context/AuthContext';
import { LogIn, ArrowRight } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Geçersiz email adresi'),
  password: z.string().min(1, 'Şifre gereklidir'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setError(null);
      const response = await axios.post('http://localhost:5000/api/users/login', data);
      login(response.data.token, response.data.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Giriş yapılırken bir hata oluştu');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50/50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-gray-100"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 mb-4">
            <LogIn className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold text-foreground tracking-tight">GİRİŞ YAP</h2>
          <p className="text-gray-500 font-medium text-sm mt-2">UNİG topluluğuna hoş geldin!</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium mb-6 border border-red-100 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input 
            label="Email Adresi"
            placeholder="ornek@unig.com"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input 
            label="Şifre"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password')}
          />
          <Button 
            type="submit" 
            className="w-full text-base py-3 flex items-center justify-center space-x-2"
            disabled={isSubmitting}
          >
            <span>{isSubmitting ? 'Giriş yapılıyor...' : 'Giriş Yap'}</span>
            {!isSubmitting && <ArrowRight className="w-4 h-4 ml-1" />}
          </Button>
        </form>

        <p className="text-center text-sm font-medium text-gray-500 mt-8">
          Hesabın yok mu? {' '}
          <Link to="/register" className="text-primary hover:underline font-bold transition-all">
            Hemen Kayıt Ol
          </Link>
        </p>
      </motion.div>
    </div>
  );
};
