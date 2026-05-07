"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  Search, 
  Target, 
  Zap, 
  ShieldCheck, 
  Globe, 
  ArrowRight
} from "lucide-react";
import { GlowButton, GlowCard } from "./ui";
import { useRouter } from "next/navigation";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } }
};

export const HeroSection = () => {
  const router = useRouter();

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="hero-blob" />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium mb-8"
        >
          <Zap size={14} fill="currentColor" />
          <span>AI Destekli Rekabet Analizi</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6"
        >
          Rakiplerinizi Tanıyın. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple">
            Stratejinizi Güçlendirin.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-xl text-text-secondary max-w-2xl mx-auto mb-10"
        >
          Sektörünüzdeki rakiplerinizi analiz edin, güçlü ve zayıf yönlerini keşfedin, 
          dijital stratejinizi veriye dayalı oluşturun.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <GlowButton onClick={() => router.push('/analyze')} className="btn-primary text-lg px-10 py-4">
            Ücretsiz Analiz Başlat
            <ArrowRight size={20} />
          </GlowButton>
          <GlowButton onClick={() => document.getElementById('nasil-calisir')?.scrollIntoView({ behavior: 'smooth' })} variant="secondary" className="px-10 py-4">
            Nasıl Çalışır?
          </GlowButton>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-20 pt-10 border-t border-border"
        >
          <p className="text-text-muted text-sm uppercase tracking-widest mb-8">REFERANSLARIMIZ</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale">
            {["Acme Corp", "DataPulse", "EnterValley", "APEX", "CloudNine"].map((brand) => (
              <span key={brand} className="text-xl font-bold text-text-secondary italic">{brand}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const Features = () => {
  const features = [
    { title: "Google Business", desc: "Rakiplerin GMB puanlarını, yorumlarını ve local görünürlüğünü analiz edin.", icon: <Search className="text-accent" /> },
    { title: "Sektörel Kıyaslama", desc: "Sektör ortalaması ile firmanız arasındaki farkları metriklerle görün.", icon: <BarChart3 className="text-accent" /> },
    { title: "SEO Fırsatları", desc: "Rakiplerin odaklandığı anahtar kelimeleri ve içerik boşluklarını keşfedin.", icon: <Globe className="text-accent" /> },
    { title: "Reklam Analizi", desc: "Aktif Meta reklamlarını ve tahmini bütçeleri yapay zeka ile yorumlayın.", icon: <Target className="text-accent" /> },
    { title: "SWOT Analizi", desc: "Otomatik oluşturulan güçlü/zayıf yönler ve fırsat/tehdit matrisi.", icon: <Zap className="text-accent" /> },
    { title: "Aksiyon Planı", desc: "Analiz sonrası yapmanız gerekenlerin 30-90 günlük yol haritası.", icon: <ShieldCheck className="text-accent" /> },
  ];

  return (
    <section className="py-24 container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Her Şey Dahil Analiz</h2>
        <p className="text-text-secondary">Tek platformda tüm dijital varlığınızı rakiplerinizle kıyaslayın.</p>
      </div>
      <motion.div 
        variants={stagger}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {features.map((f, i) => (
          <GlowCard key={i} variants={fadeUp}>
            <div className="w-12 h-12 bg-accent/10 border border-accent/20 rounded-xl flex items-center justify-center mb-6">
              {f.icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-3">{f.title}</h3>
            <p className="text-text-secondary text-sm leading-relaxed">{f.desc}</p>
          </GlowCard>
        ))}
      </motion.div>
    </section>
  );
};

export const HowItWorks = () => {
  const router = useRouter();
  const steps = [
    {
      num: "01",
      title: "Formu Doldurun",
      desc: "Firma adınızı, sektörünüzü ve bulunduğunuz konumu sisteme girin.",
    },
    {
      num: "02",
      title: "AI Analizi",
      desc: "Google ve Meta verileri çekilip Gemini AI tarafından saniyeler içinde yorumlanır.",
    },
    {
      num: "03",
      title: "Raporu Alın",
      desc: "SWOT matrisi, SEO fırsatları ve eylem planınızı içeren raporu inceleyin.",
    },
  ];

  return (
    <section className="py-24 container mx-auto px-6" id="nasil-calisir">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Her Şey Dahil.</h2>
        <p className="text-xl text-text-secondary">Tek platform, eksiksiz analiz.</p>
      </div>

      <div className="relative mb-16">
        <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-border-hover to-transparent -translate-y-1/2 z-0" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-base border border-border hover:border-accent/50 transition-colors rounded-2xl p-8 text-center shadow-lg relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-16 h-16 mx-auto bg-card border border-border rounded-full flex items-center justify-center text-2xl font-bold text-accent mb-6 shadow-[0_0_15px_rgba(230,57,70,0.2)]">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-text-secondary">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="text-center"
      >
        <GlowButton onClick={() => router.push('/analyze')} className="btn-primary text-lg px-10 py-4">
          Ücretsiz Analiz Başlat
          <ArrowRight size={20} />
        </GlowButton>
      </motion.div>
    </section>
  );
};

export const AppPreview = () => {
  return (
    <section className="py-24 container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Rapor Görünümü</h2>
        <p className="text-text-secondary">Analiz sonucunda karşılaşacağınız premium arayüz.</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="app-preview relative group"
      >
        <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        
        <div className="bg-[#0A0710] rounded-xl border border-white/[0.04] overflow-hidden shadow-2xl">
           <div className="h-12 border-b border-white/[0.04] bg-[#0E0B18] flex items-center px-6 gap-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"/>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"/>
                <div className="w-3 h-3 rounded-full bg-green-500/80"/>
              </div>
              <div className="h-5 w-48 bg-white/[0.03] rounded flex items-center px-3">
                <div className="w-2 h-2 rounded-full bg-accent/80 animate-pulse"/>
                <span className="text-[10px] text-text-muted ml-2">rakipradar.com/report/1284</span>
              </div>
           </div>

           <div className="p-8">
             <div className="flex gap-4 mb-6 border-b border-white/[0.04] pb-4">
               <div className="h-8 w-24 bg-accent/90 rounded-t-lg border-b-2 border-accent"></div>
               <div className="h-8 w-28 bg-white/[0.02] rounded-t-lg"></div>
               <div className="h-8 w-32 bg-white/[0.02] rounded-t-lg"></div>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
               {[
                 { color: "border-l-purple" },
                 { color: "border-l-blue-500" },
                 { color: "border-l-emerald-500" },
                 { color: "border-l-accent" }
               ].map((m, i) => (
                 <div key={i} className={`h-24 bg-card rounded-xl border border-white/[0.04] border-l-2 ${m.color} p-5 flex flex-col justify-between`}>
                   <div className="h-3 w-16 bg-white/[0.05] rounded"></div>
                   <div className="h-8 w-12 bg-white/[0.1] rounded"></div>
                 </div>
               ))}
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-2 h-56 bg-card rounded-xl border border-white/[0.04] p-6 flex flex-col justify-between">
                    <div className="h-4 w-40 bg-white/[0.08] rounded mb-6"></div>
                    <div className="flex items-end gap-6 h-32 px-4 border-b border-white/[0.04]">
                       <div className="w-full h-[60%] bg-accent hover:bg-accent/80 transition-colors rounded-t-sm relative"><div className="absolute -top-6 left-1/2 -translate-x-1/2 w-8 h-4 bg-white/10 rounded text-[8px] flex items-center justify-center text-white">4.2</div></div>
                       <div className="w-full h-[85%] bg-white/[0.08] hover:bg-white/[0.12] transition-colors rounded-t-sm relative"><div className="absolute -top-6 left-1/2 -translate-x-1/2 w-8 h-4 bg-white/10 rounded text-[8px] flex items-center justify-center text-white">4.8</div></div>
                       <div className="w-full h-[40%] bg-white/[0.08] hover:bg-white/[0.12] transition-colors rounded-t-sm relative"><div className="absolute -top-6 left-1/2 -translate-x-1/2 w-8 h-4 bg-white/10 rounded text-[8px] flex items-center justify-center text-white">3.5</div></div>
                       <div className="w-full h-[70%] bg-white/[0.08] hover:bg-white/[0.12] transition-colors rounded-t-sm relative"><div className="absolute -top-6 left-1/2 -translate-x-1/2 w-8 h-4 bg-white/10 rounded text-[8px] flex items-center justify-center text-white">4.5</div></div>
                    </div>
                </div>

                <div className="col-span-1 h-56 bg-card rounded-xl border border-white/[0.04] p-6">
                    <div className="h-4 w-32 bg-white/[0.08] rounded mb-6"></div>
                    <div className="space-y-4">
                       <div className="h-10 w-full bg-emerald-500/10 rounded-lg border border-emerald-500/20 flex items-center px-3 gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                          <div className="h-2 w-24 bg-emerald-500/50 rounded"></div>
                       </div>
                       <div className="h-10 w-full bg-red-500/10 rounded-lg border border-red-500/20 flex items-center px-3 gap-2">
                          <div className="w-2 h-2 rounded-full bg-red-500"></div>
                          <div className="h-2 w-32 bg-red-500/50 rounded"></div>
                       </div>
                       <div className="h-10 w-full bg-blue-500/10 rounded-lg border border-blue-500/20 flex items-center px-3 gap-2">
                          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                          <div className="h-2 w-20 bg-blue-500/50 rounded"></div>
                       </div>
                    </div>
                </div>
             </div>
           </div>
        </div>
      </motion.div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-border container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 font-bold text-xl">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white">R</div>
          <span>RakipRadar</span>
        </div>
        <p className="text-text-muted text-sm">© 2026 RakipRadar SaaS. Tüm hakları saklıdır.</p>
        <div className="flex gap-6 text-text-secondary text-sm">
          <a href="#" className="hover:text-accent transition-colors">KVKK</a>
          <a href="#" className="hover:text-accent transition-colors">Kullanım Şartları</a>
          <a href="#" className="hover:text-accent transition-colors">Destek</a>
        </div>
      </div>
    </footer>
  );
};