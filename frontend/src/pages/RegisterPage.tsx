import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Input } from '../components/UI';
import { 
  User, Mail, Phone, MapPin, GraduationCap, 
  Heart, Lightbulb, Share2, Users, Radio, 
  Rocket, Search, ArrowRight, ArrowLeft, CheckCircle2, Compass
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const schema = z.object({
  fullName: z.string().min(3, 'Ad soyad en az 3 karakter olmalıdır'),
  email: z.string().email('Geçerli bir e-posta adresi giriniz'),
  phone: z.string().min(10, 'Geçerli bir telefon numarası giriniz'),
  city: z.string().min(2, 'İl seçiniz'),
  district: z.string().min(2, 'İlçe seçiniz'),
  school: z.string().min(2, 'Okul bilgisi gereklidir'),
  department: z.string().min(2, 'Bölüm bilgisi gereklidir'),
  hobbies: z.string().min(2, 'Hobilerinizden bahsedin'),
  curiosityTopic: z.string().min(10, 'Lütfen detaylandırın'),
  contribution: z.string().min(10, 'Lütfen detaylandırın'),
  sharingPreference: z.string().min(10, 'Lütfen nedenini açıklayın'),
  mentorshipExperience: z.string().min(2, 'Evet/Hayır ve kısaca bahsedin'),
  contentFollowed: z.string().min(2, 'Takip ettiğiniz içeriklerden bahsedin'),
  futureVision: z.string().min(10, 'Gelecek vizyonunuzdan bahsedin'),
  communityExpectation: z.string().min(10, 'Beklentilerinizi belirtin'),
});

type FormData = z.infer<typeof schema>;

export const RegisterPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors }, trigger } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onChange',
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof FormData)[] = [];
    if (step === 1) fieldsToValidate = ['fullName', 'email', 'phone', 'city', 'district'];
    else if (step === 2) fieldsToValidate = ['school', 'department', 'hobbies'];
    else if (step === 3) fieldsToValidate = ['curiosityTopic', 'contribution', 'sharingPreference'];
    
    const result = await trigger(fieldsToValidate);
    if (result) setStep(prev => prev + 1);
  };

  const prevStep = () => setStep(prev => prev - 1);

  const onSubmit = async (data: FormData) => {
    try {
      await axios.post('http://localhost:4000/api/applications/apply', data);
      setIsSubmitted(true);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Bir hata oluştu. Lütfen tekrar deneyiniz.');
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Ad Soyad" placeholder="Adınız ve Soyadınız" {...register('fullName')} error={errors.fullName?.message} icon={<User className="w-5 h-5"/>} />
              <Input label="E-Posta" type="email" placeholder="ornek@mail.com" {...register('email')} error={errors.email?.message} icon={<Mail className="w-5 h-5"/>} />
              <Input label="Telefon" placeholder="05xx xxx xx xx" {...register('phone')} error={errors.phone?.message} icon={<Phone className="w-5 h-5"/>} />
              <div className="grid grid-cols-2 gap-4">
                 <Input label="İl" placeholder="İstanbul" {...register('city')} error={errors.city?.message} icon={<MapPin className="w-5 h-5"/>} />
                 <Input label="İlçe" placeholder="Beşiktaş" {...register('district')} error={errors.district?.message} />
              </div>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <Input label="Okuduğun veya Bitirdiğin Okul" placeholder="Üniversite / Lise adı" {...register('school')} error={errors.school?.message} icon={<GraduationCap className="w-5 h-5"/>} />
            <Input label="Bölüm" placeholder="Örn: Bilgisayar Mühendisliği" {...register('department')} error={errors.department?.message} />
            <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
                    <Heart className="w-4 h-4 text-primary" /> Hobilerin
                </label>
                <textarea 
                    className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none min-h-[100px] font-medium text-slate-600"
                    placeholder="Seni heyecanlandıran neler var?"
                    {...register('hobbies')}
                />
                {errors.hobbies && <p className="text-xs text-red-500 font-bold">{errors.hobbies.message}</p>}
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
                    <Search className="w-4 h-4 text-primary" /> İnsanlar seni en çok hangi konuda meraklı olarak tanımlar?
                </label>
                <textarea 
                    className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none min-h-[100px] font-medium text-slate-600"
                    placeholder="Hangi konuların peşinden gidersin?"
                    {...register('curiosityTopic')}
                />
                {errors.curiosityTopic && <p className="text-xs text-red-500 font-bold ml-1">{errors.curiosityTopic.message}</p>}
            </div>
            <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-primary" /> Bu topluluğa ne katabileceğini düşünüyorsun?
                </label>
                <textarea 
                    className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none min-h-[100px] font-medium text-slate-600"
                    placeholder="Yetkinliklerin veya enerjinle neler yaratabilirsin?"
                    {...register('contribution')}
                />
                {errors.contribution && <p className="text-xs text-red-500 font-bold ml-1">{errors.contribution.message}</p>}
            </div>
            <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-primary" /> Bilgini paylaşmayı mı yoksa saklamayı mı tercih edersin? Neden?
                </label>
                <textarea 
                    className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none min-h-[100px] font-medium text-slate-600"
                    placeholder="Felsefeni bizimle paylaş."
                    {...register('sharingPreference')}
                />
                {errors.sharingPreference && <p className="text-xs text-red-500 font-bold ml-1">{errors.sharingPreference.message}</p>}
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" /> Birine mentorluk yaptın mı?
                </label>
                <textarea 
                    className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none min-h-[80px] font-medium text-slate-600"
                    placeholder="Tecrübelerini aktardın mı?"
                    {...register('mentorshipExperience')}
                />
                {errors.mentorshipExperience && <p className="text-xs text-red-500 font-bold ml-1">{errors.mentorshipExperience.message}</p>}
            </div>
            <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
                    <Radio className="w-4 h-4 text-primary" /> Düzenli takip ettiğin podcast / YouTube / içerik var mı?
                </label>
                <textarea 
                    className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none min-h-[80px] font-medium text-slate-600"
                    placeholder="Entelektüel beslenme kanalların neler?"
                    {...register('contentFollowed')}
                />
                {errors.contentFollowed && <p className="text-xs text-red-500 font-bold ml-1">{errors.contentFollowed.message}</p>}
            </div>
            <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-primary" /> Gelecekte nasıl bir insan olmak istiyorsun?
                </label>
                <textarea 
                    className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none min-h-[100px] font-medium text-slate-600"
                    placeholder="Vizyonun nedir?"
                    {...register('futureVision')}
                />
                {errors.futureVision && <p className="text-xs text-red-500 font-bold ml-1">{errors.futureVision.message}</p>}
            </div>
            <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
                    <Compass className="w-4 h-4 text-primary" /> Bir topluluktan beklentin nedir?
                </label>
                <textarea 
                    className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none min-h-[100px] font-medium text-slate-600"
                    placeholder="Seni burada ne tutar?"
                    {...register('communityExpectation')}
                />
                {errors.communityExpectation && <p className="text-xs text-red-500 font-bold ml-1">{errors.communityExpectation.message}</p>}
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-xl w-full bg-white rounded-[48px] p-16 text-center shadow-2xl border border-white"
        >
          <div className="w-24 h-24 bg-green-50 text-green-500 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-lg">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">Başvurunuz Alındı!</h2>
          <p className="text-slate-500 text-lg font-medium leading-relaxed mb-12">
            UNİG 4.0 Analiz sürecine hoş geldiniz. Ekibimiz başvurunuzu en kısa sürede inceleyip size dönüş yapacaktır. Bu süreçte doktrinimizi incelemeye devam edebilirsiniz.
          </p>
          <Link to="/">
            <Button variant="primary" className="w-full py-6 rounded-3xl" size="lg">Ana Sayfaya Dön</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-32 px-4 bg-gradient-soft">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-16 flex items-center justify-between px-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col items-center gap-3 relative z-10">
              <div 
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all duration-500 shadow-sm ${
                  step >= i ? 'bg-primary text-white shadow-xl shadow-blue-500/20' : 'bg-white text-slate-300'
                }`}
              >
                {i}
              </div>
              <span className={`text-[10px] font-black tracking-widest uppercase ${step >= i ? 'text-primary' : 'text-slate-300'}`}>
                {i === 1 ? 'Kişisel' : i === 2 ? 'Akademik' : i === 3 ? 'Felsefe' : 'Vizyon'}
              </span>
            </div>
          ))}
          {/* Progress Line */}
          <div className="absolute left-0 right-0 h-1 bg-white top-[152px] -z-10 mx-auto max-w-3xl">
             <motion.div 
                className="h-full bg-primary" 
                initial={{ width: '0%' }}
                animate={{ width: `${(step - 1) * 33.3}%` }}
             />
          </div>
        </div>

        <div className="bg-white rounded-[64px] shadow-[0_40px_100px_rgba(0,0,0,0.04)] border border-white p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-slate-50">
            <motion.div 
                className="h-full bg-primary"
                initial={{ width: '0%' }}
                animate={{ width: `${(step / 4) * 100}%` }}
            />
          </div>

          <div className="mb-12">
            <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-4">Aramıza Katıl</h1>
            <p className="text-slate-400 font-medium text-lg italic">"Kendi evrimine bilinçli bir adım at."</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              {renderStep()}
            </AnimatePresence>

            <div className="mt-16 flex items-center justify-between border-t border-slate-50 pt-10">
              <Button 
                type="button" 
                variant="ghost" 
                onClick={prevStep} 
                disabled={step === 1}
                className="px-8 py-4 rounded-2xl"
              >
                <ArrowLeft className="w-5 h-5 mr-2" /> Geri
              </Button>
              
              {step < 4 ? (
                <Button 
                  type="button" 
                  onClick={nextStep}
                  className="px-12 py-4 rounded-2xl"
                >
                  Sonraki Adım <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              ) : (
                <Button 
                  type="submit"
                  className="px-16 py-4 rounded-2xl shadow-2xl shadow-blue-500/20"
                >
                  Başvuruyu Tamamla <CheckCircle2 className="w-5 h-5 ml-2" />
                </Button>
              )}
            </div>
          </form>
        </div>

        <div className="mt-12 text-center text-slate-400 font-bold text-sm">
            Zaten üye misin? <Link to="/login" className="text-primary hover:underline">Giriş Yap</Link>
        </div>
      </div>
    </div>
  );
};
