import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Anchor, Shield, Eye, Target, Globe, Sparkles, ArrowDown } from 'lucide-react';

const PhilosophySection: React.FC<{ icon: React.ReactNode, title: string, subtitle: string, desc: string, quote?: string, author?: string }> = ({ icon, title, subtitle, desc, quote, author }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className="py-32 border-b border-slate-100 last:border-0"
  >
    <div className="flex flex-col lg:flex-row gap-20 items-start">
      <div className="flex-shrink-0 w-24 h-24 bg-primary/10 text-primary rounded-[32px] flex items-center justify-center shadow-2xl shadow-blue-500/10 sticky top-32 rotate-3 group hover:rotate-0 hover:bg-primary hover:text-white transition-all duration-700">
        {icon}
      </div>
      <div className="flex-1">
        <span className="text-sm font-black text-primary/50 tracking-[0.3em] uppercase mb-4 block">{subtitle}</span>
        <h2 className="text-5xl font-black tracking-tighter mb-10 text-slate-900 leading-tight">{title}</h2>
        <div className="prose prose-slate max-w-none text-slate-500 font-medium text-xl leading-relaxed mb-12 whitespace-pre-line tracking-tight">
          {desc}
        </div>
        {quote && (
          <div className="bg-slate-50/80 rounded-[40px] p-12 border-2 border-white shadow-xl shadow-slate-200/20 relative overflow-hidden group">
            <Quote className="absolute -top-6 -right-6 w-32 h-32 text-primary/5 group-hover:text-primary/10 transition-colors" />
            <p className="text-2xl font-black text-slate-800 italic relative z-10 leading-relaxed">"{quote}"</p>
            {author && (
              <div className="mt-8 flex items-center gap-4">
                 <div className="w-10 h-0.5 bg-primary/20 rounded-full"></div>
                 <span className="text-sm font-black text-primary uppercase tracking-[0.2em]">— {author}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

export const DoctrinePage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen selection:bg-primary/10">
      {/* Hero */}
      <section className="pt-48 pb-32 relative overflow-hidden bg-gradient-soft">
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-[200px] -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center space-x-2 px-6 py-2 rounded-full bg-slate-50 text-slate-500 text-[10px] font-black tracking-[0.3em] uppercase mb-12 border border-slate-100 shadow-sm">
              <Sparkles className="w-3 h-3 text-primary animate-pulse" />
              <span>İNSAN MODELİ FELSEFESİ</span>
            </div>
            <h1 className="text-8xl sm:text-9xl font-black tracking-tighter text-slate-900 mb-12 leading-[0.8]">
              ÜSTÜN NİTELİKLİ <br /> <span className="text-primary italic">İNSAN GÜCÜ</span> <br /> FELSEFESİ
            </h1>
            <p className="max-w-4xl mx-auto text-2xl text-slate-500 font-medium leading-relaxed italic opacity-80 backdrop-blur-sm border-x border-slate-100 px-10">
              "Bu metin, tamamlanmış bir varlık reçetesi değil, bitmeyen bir oluş yolculuğunun manifestosudur."
            </p>
            <div className="mt-20 flex justify-center">
              <div className="animate-bounce w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100 shadow-sm">
                <ArrowDown className="w-5 h-5 text-slate-400" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-slate-50 -z-10 hidden lg:block"></div>
        
        <PhilosophySection 
          icon={<Anchor className="w-10 h-10"/>}
          subtitle="I. Ontolojik Temel"
          title="İnsan Bir Oluş Sürecidir"
          desc="ÜNİG, insanı tamamlanmış bir varlık değil, oluş hâlinde bir bilinç olarak görür. İnsan doğmaz, inşa edilir.\n\nVaroluşçuluğun temel taşı olan 'Varoluş özden önce gelir' ilkesi, bizim felsefemizin temelidir. Biz, dünyaya önceden belirlenmiş bir 'öz' ile atılmış varlıklar değiliz. Özümüzü, yaptıklarından, aldığımız sorumluluklarla ve aştığımız engellerle her gün yeniden inşa ederiz."
          quote="İnsan, henüz tamamlanmamış bir hayvandır."
          author="Friedrich Nietzsche"
        />

        <PhilosophySection 
          icon={<Eye className="w-10 h-10"/>}
          subtitle="II. Psikolojik Temel"
          title="Potansiyelini Gerçeğe Dönüştür"
          desc="ÜNİG insanı, Maslow’un tanımladığı gibi kendini gerçekleştirmiş değil, kendini gerçekleştirme yolunda yürüyen insandır.\n\nMaslow'un piramidinin zirvesi bir varış noktası değil, bir yönelimdir. Onun için tatmin, durağanlıkta değil, sürekli bir tırmanışta saklıdır."
          quote="Kişi, olabileceği her şey olmalıdır. Bu ihtiyaca, kendini gerçekleştirme diyoruz."
          author="Abraham Maslow"
        />

        <PhilosophySection 
           icon={<Shield className="w-10 h-10"/>}
           subtitle="III. Etik Temel"
           title="Özdenetim ve İrade"
           desc="ÜNİG, Stoacıların bilge insanına yakındır. İradenin efendisi olmayı özgürlüğün ön koşulu sayar.\n\nDuygularını Bastırmaz, Anlar: Öfkeyi, korkuyu veya hayal kırıklığını bir 'veri' olarak okur. Bu veriyi anlar, işler ve onu proaktif bir stratejiye dönüştürür."
           quote="Bizi rahatsız eden olayların kendisi değil, onlar hakkında sahip olduğumuz yargılardır."
           author="Epiktetos"
        />

        <PhilosophySection 
           icon={<Target className="w-10 h-10"/>}
           subtitle="IV. Değer Temeli"
           title="Kurban Değil, Yaratıcı İnsan"
           desc="ÜNİG’in insanı, kurban psikolojisini reddeder. Hayatın karşısında mağdur değil, yaratıcı özne olarak durur. Kaderini kucaklar ve her krizden karakterini güçlendirerek çıkar."
           quote="Başıma gelenler beni tanımlamaz. Ne olmayı seçtiğim beni tanımlar."
           author="Carl Jung"
        />

        <PhilosophySection 
          icon={<Globe className="w-10 h-10"/>}
          subtitle="Nihai Hedef"
          title="Kendi Evrimini Yaşayan İnsan"
          desc="ÜNİG’in nihai hedefi, insanın kendi evrimini gerçekleştirmesidir. Biz, koşulları değil, kendimizi dönüştürerek dünyayı değiştiririz. Üstün Nitelikli İnsan, insanlığın evrimindeki bir sonraki adıma bilinçli olarak katılan kişidir."
          quote="Olman gereken şey ol."
          author="Pindaros"
        />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-40 p-20 bg-primary rounded-[64px] text-center text-white shadow-2xl shadow-blue-500/30 overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
          <h2 className="text-6xl font-black mb-10 relative z-10 tracking-tighter">İnsan Modelinin Özü</h2>
          <div className="flex flex-wrap justify-center gap-6 text-sm font-black opacity-90 uppercase tracking-[0.4em] relative z-10">
            <span>Yaratıcı</span> • <span>Öğrenen</span> • <span>Etkin</span> • <span>İradeli</span> • <span>Estetik</span> • <span>Bilinçli</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
