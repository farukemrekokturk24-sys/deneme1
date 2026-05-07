"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Search, BrainCircuit, FileText } from "lucide-react";

export const LoadingScreen = () => {
  const [step, setStep] = useState(0);

  const steps = [
    { title: "Veriler Toplanıyor", desc: "Google Places üzerinden bölgedeki rakipler bulunuyor...", icon: <Search /> },
    { title: "Yapay Zeka Analizi", desc: "Rakip yorumları ve puanları Gemini AI ile inceleniyor...", icon: <BrainCircuit /> },
    { title: "Rapor Oluşturuluyor", desc: "SWOT analizi ve aksiyon planı hazırlanıyor...", icon: <FileText /> }
  ];

  // API bekleme süresinde kullanıcının sıkılmaması için sahte adımları simüle ediyoruz
  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 3000);
    const timer2 = setTimeout(() => setStep(2), 7000);
    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, []);

  return (
    <div className="max-w-xl mx-auto py-12">
      <div className="flex flex-col items-center mb-12">
        <div className="relative w-24 h-24 flex items-center justify-center mb-6">
          <div className="absolute inset-0 border-4 border-elevated rounded-full" />
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-4 border-accent border-t-transparent rounded-full"
          />
          <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center animate-pulse">
            <BrainCircuit className="text-accent" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Analiz Ediliyor</h2>
        <p className="text-text-muted text-center max-w-sm">
          Çok fazla veri işliyoruz, bu işlem analiz derinliğine göre 10-20 saniye sürebilir...
        </p>
      </div>

      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-elevated before:to-transparent">
        {steps.map((s, i) => (
          <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-base bg-elevated text-text-muted shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow z-10 transition-colors duration-500">
               {step > i ? <CheckCircle2 className="text-emerald-500" size={20} /> : <div className={step === i ? "text-accent animate-pulse" : ""}>{s.icon}</div>}
            </div>
            
            <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border ${step >= i ? 'bg-card border-accent/20' : 'bg-transparent border-transparent opacity-40'} transition-all duration-500`}>
              <div className="flex items-center justify-between mb-1">
                <div className={`font-bold ${step >= i ? 'text-white' : 'text-text-secondary'}`}>{s.title}</div>
              </div>
              <div className="text-text-muted text-sm">{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};