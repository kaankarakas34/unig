import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../components/UI';
import { 
  ArrowRight, Users, Trophy, 
  Layers, Brain, Rocket, Handshake, Newspaper, Globe, 
  Activity, Cpu, Database, Compass, BookOpen, Star
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, desc: string, colorClass: string }> = ({ icon, title, desc, colorClass }) => (
  <motion.div 
    whileHover={{ y: -12 }}
    className="group p-10 bg-white rounded-[48px] border border-slate-100 shadow-[0_4px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_100px_rgba(37,99,235,0.12)] transition-all duration-700"
  >
    <div className={`w-20 h-20 ${colorClass} rounded-3xl flex items-center justify-center mb-10 shadow-lg group-hover:scale-110 transition-transform duration-700`}>
      {icon}
    </div>
    <h3 className="text-3xl font-black mb-5 tracking-tight text-slate-800">{title}</h3>
    <p className="text-slate-500 text-lg leading-relaxed font-medium">{desc}</p>
  </motion.div>
);

const JourneyStep: React.FC<{ number: string, title: string, desc: string }> = ({ number, title, desc }) => (
  <div className="flex gap-8 items-start group">
    <div className="flex-shrink-0 w-16 h-16 bg-slate-50 text-slate-800 rounded-3xl flex items-center justify-center font-black text-2xl shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
      {number}
    </div>
    <div>
      <h4 className="text-2xl font-black mb-3 text-slate-800 tracking-tight">{title}</h4>
      <p className="text-slate-500 text-lg font-medium leading-relaxed">{desc}</p>
    </div>
  </div>
);

const FloatingCard: React.FC<{ icon: React.ReactNode, label: string, value: string, delay?: number }> = ({ icon, label, value, delay = 0 }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.8 }}
    whileHover={{ scale: 1.05, rotate: 2 }}
    className="absolute bg-white/80 backdrop-blur-xl p-4 rounded-3xl border border-white shadow-2xl flex items-center gap-4 z-20 pointer-events-auto cursor-default"
    style={{ 
      boxShadow: '0 20px 50px rgba(37,99,235,0.1)',
    }}
  >
    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
      {icon}
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{label}</p>
      <p className="text-sm font-black text-slate-800 leading-none">{value}</p>
    </div>
  </motion.div>
);

export const HomePage: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <div className="bg-white min-h-screen selection:bg-primary/20 bg-gradient-soft overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Modern Background Elements */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-transparent"></div>
        <div className="absolute top-0 right-0 w-full h-full -z-10 opacity-30 select-none pointer-events-none">
           <svg className="w-full h-full text-slate-100" viewBox="0 0 100 100" fill="currentColor">
              <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
                <path d="M 4 0 L 0 0 0 4" fill="none" stroke="currentColor" strokeWidth="0.1"/>
              </pattern>
              <rect width="100" height="100" fill="url(#grid)" />
           </svg>
        </div>
        
        {/* Glowing Orbs */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-[10%] right-[15%] w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse-slow"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-[10%] left-[5%] w-[500px] h-[500px] bg-blue-400/5 rounded-full blur-[150px] -z-10"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            {/* Left Side: Content */}
            <div className="lg:col-span-7 text-left relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center space-x-3 px-6 py-2.5 rounded-2xl bg-white text-slate-600 text-[10px] font-black tracking-[0.3em] uppercase mb-10 border border-slate-100 shadow-xl shadow-slate-200/20">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <span>ÜNİG PROTOKOLÜ 4.0 / ÇEVRİMİÇİ</span>
                </div>
                
                <h1 className="text-8xl sm:text-[140px] font-black tracking-[-0.04em] text-slate-900 mb-10 leading-[0.8] relative">
                  <span className="block italic font-light tracking-tighter text-slate-300">UNİG</span> 
                   BİLGİYİ <br />
                  <span className="relative">
                    PAYLAŞ
                    <motion.div 
                      className="absolute -bottom-4 left-0 h-4 bg-primary/10 w-full -z-10"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 0.5, duration: 1 }}
                    />
                  </span>
                </h1>
                
                <p className="max-w-xl text-xl text-slate-500 leading-relaxed mb-14 font-medium border-l-4 border-slate-100 pl-8 ml-2">
                  Zihinsel formasyonu benzer, farkındalığı yüksek bireylerin buluştuğu yüksek nitelikli topluluk protokolü.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-6 ml-2">
                  <Link to="/register">
                    <Button className="px-14 py-8 text-xl rounded-[32px] group relative overflow-hidden shadow-2xl shadow-primary/20">
                       <span className="relative z-10 flex items-center gap-3">
                         Protokole Katıl <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                       </span>
                    </Button>
                  </Link>
                  <Link to="/philosophy">
                    <Button variant="ghost" className="px-12 py-8 text-xl rounded-3xl font-black text-slate-400 hover:text-primary transition-colors">
                      FELSEFE 4.0'I OKU
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Right Side: Abstract Protocol Visualization */}
            <div className="lg:col-span-5 relative h-[600px] hidden lg:block">
               <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="relative w-full h-full flex items-center justify-center"
               >
                  {/* Main Decorative Sphere */}
                  <div className="absolute w-[450px] h-[450px] border-2 border-slate-50 rounded-full animate-spin-slow" />
                  <div className="absolute w-[400px] h-[400px] border border-dashed border-primary/20 rounded-full animate-spin-slow-reverse" />
                  
                  {/* Floating Elements */}
                  <FloatingCard icon={<Activity className="w-5 h-5"/>} label="Aktif Üye" value="1.2k+" delay={0.4} />
                  <div className="absolute top-[15%] right-0"> <FloatingCard icon={<Globe className="w-5 h-5"/>} label="Lokasyon" value="Global" delay={0.6} /> </div>
                  <div className="absolute bottom-[20%] right-10"> <FloatingCard icon={<Cpu className="w-5 h-5"/>} label="Bilişsel Skor" value="98.2" delay={0.8} /> </div>
                  <div className="absolute bottom-[25%] left-0"> <FloatingCard icon={<Database className="w-5 h-5"/>} label="Data Akışı" value="4.0 PB" delay={1.0} /> </div>
                  
                  {/* Central "Core" Image */}
                  <div className="relative z-10 group cursor-pointer">
                     <div className="absolute inset-0 bg-primary blur-[40px] opacity-0 group-hover:opacity-20 transition-opacity rounded-full"></div>
                     <div className="w-[300px] h-[400px] bg-white rounded-[80px] p-4 shadow-2xl border border-slate-50 rotate-3 overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" 
                          className="w-full h-full object-cover rounded-[64px] grayscale hover:grayscale-0 transition-all duration-700" 
                          alt="UNIG Community"
                        />
                     </div>
                     {/* Decorative Tag */}
                     <div className="absolute -top-6 -right-6 bg-slate-900 text-white p-6 rounded-[28px] font-black text-xs rotate-12 shadow-2xl">
                        STATUS: <br /> <span className="text-primary tracking-widest">ENCRYPTED</span>
                     </div>
                  </div>
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Felsefe Özeti (Pillars) - NEW */}
      <section className="py-32 bg-slate-900 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <svg className="w-full h-full text-primary" viewBox="0 0 100 100" fill="currentColor">
              <pattern id="dotGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" />
              </pattern>
              <rect width="100" height="100" fill="url(#dotGrid)" />
           </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
           <div className="mb-20">
              <span className="text-primary font-black text-[10px] tracking-[0.4em] uppercase mb-4 block">FELSEFE ÖZETİ</span>
              <h2 className="text-6xl font-black text-white tracking-tight leading-none mb-4 italic">3 Temel Sütun</h2>
              <p className="text-slate-500 font-bold">UNİG protokolünün üzerine inşa edildiği sarsılmaz temeller.</p>
           </div>

           <div className="grid md:grid-cols-3 gap-12">
              {[
                { title: 'İnsani Samimiyet', desc: 'Maskelerden arınmış, dürüst ve kalbi bir iletişim protokolü.', icon: <Handshake className="w-12 h-12"/>, color: 'text-blue-400' },
                { title: 'Zihinsel Farkındalık', desc: 'Düşünce biçimlerinin ve zihinsel süreçlerin kontrolü.', icon: <Brain className="w-12 h-12"/>, color: 'text-purple-400' },
                { title: 'Sürekli Öğrenme', desc: 'Her anı bir laboratuvar ve her insanı bir öğretmen görme.', icon: <Star className="w-12 h-12"/>, color: 'text-orange-400' }
              ].map((pill, i) => (
                 <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="p-12 bg-white/5 backdrop-blur-3xl rounded-[48px] border border-white/10 hover:border-primary/30 transition-all group"
                 >
                    <div className={`${pill.color} mb-10 group-hover:scale-110 transition-transform flex justify-center`}>{pill.icon}</div>
                    <h3 className="text-3xl font-black text-white mb-6 tracking-tight">{pill.title}</h3>
                    <p className="text-slate-400 font-medium text-lg leading-relaxed">{pill.desc}</p>
                 </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Section 3: İnsan Modelinin Özü - Moved & Rebranded */}
      <section className="py-32 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-24">
                <span className="px-5 py-2 bg-slate-50 text-primary rounded-full font-black text-[10px] tracking-[0.3em] uppercase mb-6 inline-block">İNSAN MODELİNİN ÖZÜ</span>
                <h2 className="text-7xl font-black tracking-tight text-slate-900 leading-tight">Gelişimin 3 Boyutu</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-12">
                <FeatureCard 
                    icon={<Rocket className="w-10 h-10 text-primary" />}
                    title="Profesyonel"
                    desc="Workshop'lar, startup projeleri ve fikir kuluçka programları ile mesleki uzmanlık."
                    colorClass="bg-primary/10"
                />
                <FeatureCard 
                    icon={<Compass className="w-10 h-10 text-blue-600" />}
                    title="Felsefi"
                    desc="Sokratik tartışma atölyeleri ve kitap kulüpleri ile düşünsel derinlik."
                    colorClass="bg-blue-100/50"
                />
                <FeatureCard 
                    icon={<Layers className="w-10 h-10 text-slate-700" />}
                    title="Toplumsal"
                    desc="Mentorluk ve sosyal sorumluluk projeleri ile topluma sürdürülebilir katkı."
                    colorClass="bg-slate-100"
                />
            </div>
        </div>
      </section>

      {/* Section 4: Bir Topluluk Olarak Biz (Biz Kimiz?) - Moved Here */}
      <section className="py-24 relative overflow-hidden bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
              <div className="lg:w-1/3 text-left">
                 <h2 className="text-6xl font-black tracking-tighter text-slate-900 mb-6 underline decoration-primary decoration-8 underline-offset-4">Biz Kimiz?</h2>
                 <p className="text-slate-500 font-medium text-xl leading-relaxed">
                   UNİG, sadece bir topluluk değil; 81 ilde, onlarca üniversitede ve farklı profesyonel disiplinlerde aktif olan koca bir aile.
                 </p>
              </div>
              
              <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
                 {[
                    { label: 'Aktif Üye', value: '1,240+', icon: <Users className="w-6 h-6"/> },
                    { label: 'Şehir Sayısı', value: '42', icon: <Globe className="w-6 h-6"/> },
                    { label: 'Startup', value: '18', icon: <Rocket className="w-6 h-6"/> },
                    { label: 'Eğitim / h', value: '450+', icon: <BookOpen className="w-6 h-6"/> },
                 ].map((stat, i) => (
                    <motion.div 
                        key={i} 
                        whileHover={{ y: -5 }}
                        className="p-8 bg-white rounded-[32px] border border-slate-100 shadow-sm text-center group transition-all hover:shadow-xl hover:border-primary/10"
                    >
                       <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                          {stat.icon}
                       </div>
                       <h3 className="text-3xl font-black text-slate-900 mb-1">{stat.value}</h3>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                    </motion.div>
                 ))}
              </div>
           </div>

           {/* Diversity Badges */}
           <div className="mt-20 flex flex-wrap justify-center gap-4">
              {['Girişimciler', 'Sanatçılar', 'Mühendisler', 'Akademisyenler', 'Tasarımcılar', 'Hukukçular', 'Yazılımcılar', 'Öğrenciler'].map((type, i) => (
                 <span key={i} className="px-6 py-3 rounded-2xl bg-white text-slate-600 font-black text-[10px] tracking-widest uppercase border border-slate-100 hover:text-primary hover:border-primary transition-all cursor-default">
                    {type}
                 </span>
              ))}
           </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="absolute -top-10 -left-10 text-[180px] font-black text-slate-50 -z-10 leading-none select-none">VİZYON</div>
              <h2 className="text-6xl font-black tracking-tighter mb-10 text-slate-800 leading-tight">Entelektüel Bir <br/> Yaşam Sistemi</h2>
              <p className="text-slate-500 text-xl leading-relaxed mb-12 font-medium">
                Zihinsel formasyonu benzer yüksek farkındalıklı bireylerin yalnızlaşmadan buluşabileceği, 
                fikir kuluçka merkezlerinin kalbindeyiz.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 hover:bg-primary/5 hover:border-primary/20 transition-all duration-500 group">
                    <Handshake className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                    <span className="block font-black text-lg text-slate-800">İnsani Samimiyet</span>
                </div>
                <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 hover:bg-primary/5 hover:border-primary/20 transition-all duration-500 group">
                    <Brain className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                    <span className="block font-black text-lg text-slate-800">Zihinsel Farkındalık</span>
                </div>
              </div>
            </motion.div>
            
            <div className="relative group">
              <div className="absolute inset-x-0 -top-20 bg-primary/20 blur-[130px] rounded-full scale-90 animate-pulse-slow"></div>
              
              {/* Presentation Interaction Layer */}
              <div className="relative bg-white p-6 rounded-[72px] shadow-2xl border border-slate-50 rotate-2 overflow-hidden transition-transform duration-700 hover:rotate-0">
                 <img 
                    src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1200" 
                    className="rounded-[56px] w-full aspect-[4/5] object-cover grayscale brightness-95 group-hover:grayscale-0 transition-all duration-700" 
                    alt="Presentation" 
                 />
                 
                 {/* Floating Seminar Tags */}
                 <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    className="absolute top-20 right-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white shadow-xl flex items-center gap-3"
                 >
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Sokratik Diyalog: Aktif</span>
                 </motion.div>

                 <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="absolute bottom-32 left-10 bg-slate-900/90 backdrop-blur-md p-5 rounded-[28px] border border-slate-800 shadow-2xl"
                 >
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">NOTLAR</p>
                    <p className="text-white font-bold text-xs leading-relaxed italic">"Bilgi paylaştıkça mülkiyet olmaktan çıkar."</p>
                 </motion.div>

                 <div className="absolute inset-0 border-[24px] border-white/10 rounded-[72px] pointer-events-none"></div>
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>


      {/* Membership Journey */}
      <section className="py-40 bg-slate-50/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/2">
                <h2 className="text-6xl font-black tracking-tight text-slate-900 mb-12">Üyelik Yolculuğu</h2>
                <div className="space-y-16">
                    <JourneyStep number="01" title="Analiz" desc="Sadece teknik becerilerin değil, felsefi uyumun önceliklendirildiği başvuru süreci." />
                    <JourneyStep number="02" title="Aday Üyelik" desc="3 aylık entegrasyon döneminde topluluk ritüellerine aktif katılım ve üretim." />
                    <JourneyStep number="03" title="Asil Üyelik" desc="Mentor referansıyla, UNIG ekosisteminin karar verici asil bir parçası haline gelme." />
                </div>
            </div>
            <div className="lg:w-1/2">
                <div className="card-premium h-full flex flex-col justify-between">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-50 text-yellow-600 text-[10px] font-black tracking-widest uppercase mb-8 border border-yellow-100">
                             <Trophy className="w-3.5 h-3.5 fill-yellow-500" />
                             <span>KATKI PUANI SİSTEMİ</span>
                        </div>
                        <h3 className="text-4xl font-black text-slate-900 mb-8 leading-tight">Her Katkı <br/> Bir İzim Bırakır</h3>
                        <p className="text-slate-500 text-lg font-medium leading-relaxed mb-10">
                            Etkinlik katılımı, mentorluk ve içerik üretimi üzerinden puan toplar; bu puanlarla UNIG Akademi eğitimlerine erişim sağlayabilirsin.
                        </p>
                    </div>
                    <div className="flex -space-x-4 mb-8">
                        {[1,2,3,4,5].map(i => (
                            <div key={i} className="w-14 h-14 rounded-2xl border-4 border-white bg-slate-100 flex items-center justify-center text-slate-400 font-bold overflow-hidden shadow-md">
                                <img src={`https://i.pravatar.cc/150?u=${i}`} />
                            </div>
                        ))}
                        <div className="w-14 h-14 rounded-2xl border-4 border-white bg-primary flex items-center justify-center text-white font-black text-xl shadow-lg ring-4 ring-primary/10">
                            +
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* circles */}
      <section className="py-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-white rounded-[64px] border border-slate-50 shadow-2xl p-20 shadow-slate-200/50">
            <h2 className="text-5xl font-black text-slate-900 mb-10 tracking-tight">Sorumluluk Çemberleri</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                {[
                    { label: "Akademi", icon: <Brain className="w-8 h-8"/> },
                    { label: "Operasyon", icon: <Newspaper className="w-8 h-8"/> },
                    { label: "Teknoloji", icon: <Layers className="w-8 h-8"/> },
                    { label: "İletişim", icon: <Users className="w-8 h-8"/> }
                ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-4 group cursor-default">
                        <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all duration-500 group-hover:scale-110 shadow-sm group-hover:shadow-xl group-hover:shadow-blue-500/20">
                            {item.icon}
                        </div>
                        <span className="font-black text-slate-800 tracking-tight text-lg">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center space-x-2 px-6 py-2 rounded-full border border-slate-100 mb-12 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs font-black text-slate-500 tracking-widest uppercase">KAPILARIMIZ AÇIK</span>
            </div>
            <h2 className="text-6xl sm:text-7xl font-black text-slate-900 tracking-tight mb-16 leading-tight">
                Varlığını İradene <br /> Emanet Etme Vakti
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link to="/register">
                    <Button className="px-16 py-8 text-2xl rounded-[32px]">Hemen Keşfet</Button>
                </Link>
            </div>
            <div className="mt-40 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-slate-400 font-bold text-sm tracking-widest">
                <p>© 2026 UNİG PROTOKOLÜ. TÜM HAKLARI SAKLIDIR.</p>
                <div className="flex space-x-10 mt-6 md:mt-0">
                    <a href="#" className="hover:text-primary transition-colors">KVKK</a>
                    <a href="#" className="hover:text-primary transition-colors">GİZLİLİK</a>
                    <a href="#" className="hover:text-primary transition-colors">İLETİŞİM</a>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};

