"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlowButton, cn } from "./ui";
import { AnalysisInput } from "@/lib/types";
import { ArrowRight, ArrowLeft, CheckCircle2, Shield, Search, Briefcase } from "lucide-react";

interface FormProps {
  onComplete: (data: AnalysisInput) => void;
}

export const AnalyzeForm = ({ onComplete }: FormProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<AnalysisInput>>({
    sector: "Restoran & Kafe", // Varsayılan değer
  });

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      nextStep();
    } else {
      onComplete(formData as AnalysisInput);
    }
  };

  const updateField = (field: keyof AnalysisInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-2xl mx-auto w-full">
      {/* Progress Bar */}
      <div className="flex gap-2 mb-12">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-all duration-500",
              step >= i ? "bg-accent shadow-[0_0_10px_rgba(230,57,70,0.5)]" : "bg-elevated"
            )}
          />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-card border border-border p-8 rounded-2xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-accent/5 blur-3xl pointer-events-none" />
        
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 relative z-10"
            >
              <div className="flex items-center gap-3 mb-6">
                <Search className="text-accent" size={28} />
                <h2 className="text-2xl font-bold">Firma Bilgileri</h2>
              </div>
              <div>
                <label>Firma Adı *</label>
                <input
                  required
                  placeholder="Örn: Gurme Lezzetler"
                  value={formData.companyName || ""}
                  onChange={(e) => updateField("companyName", e.target.value)}
                />
              </div>
              <div>
                <label>Website URL (Opsiyonel)</label>
                <input
                  placeholder="https://www.firma.com"
                  value={formData.website || ""}
                  onChange={(e) => updateField("website", e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label>Sektör</label>
                  <select
                    value={formData.sector}
                    onChange={(e) => updateField("sector", e.target.value)}
                  >
                    <option>Restoran & Kafe</option>
                    <option>E-Ticaret</option>
                    <option>Sağlık & Klinik</option>
                    <option>Emlak</option>
                    <option>Eğitim</option>
                    <option>Teknoloji</option>
                  </select>
                </div>
                <div>
                  <label>Konum / Şehir *</label>
                  <input
                    required
                    placeholder="Örn: İstanbul, Kadıköy"
                    value={formData.location || ""}
                    onChange={(e) => updateField("location", e.target.value)}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 relative z-10"
            >
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="text-accent" size={28} />
                <h2 className="text-2xl font-bold">Hizmetler & Hedef Kitle</h2>
              </div>
              <div>
                <label>Hizmetler / Ürünler (Virgülle ayırın) *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Örn: Ev yapımı burgerler, El yapımı soslar, Özel içecekler"
                  value={formData.services || ""}
                  onChange={(e) => updateField("services", e.target.value)}
                />
              </div>
              <div>
                <label>Hedef Kitle</label>
                <input
                  placeholder="Örn: 18-35 yaş arası üniversite öğrencileri"
                  value={formData.targetAudience || ""}
                  onChange={(e) => updateField("targetAudience", e.target.value)}
                />
              </div>
              <div>
                <label>Bilinen Rakipler (Opsiyonel)</label>
                <input
                  placeholder="Örn: Burger King, Shake Shack"
                  value={formData.knownCompetitors || ""}
                  onChange={(e) => updateField("knownCompetitors", e.target.value)}
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 relative z-10"
            >
              <div className="flex items-center gap-3 mb-6">
                <Shield className="text-accent" size={28} />
                <h2 className="text-2xl font-bold">API Konfigürasyonu</h2>
              </div>
              <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 mb-6 flex gap-3 items-start">
                <Shield className="text-accent shrink-0 mt-0.5" size={18} />
                <p className="text-sm text-text-secondary">
                  Verilerinizin gerçekliği için API anahtarları gereklidir. Bu bilgiler tarayıcınızda kalır, sunucularımızda <strong className="text-white">saklanmaz</strong>.
                </p>
              </div>
              <div>
                <label>Google Places API Key *</label>
                <input
                  required
                  type="password"
                  placeholder="AIzaSy..."
                  value={formData.placesApiKey || ""}
                  onChange={(e) => updateField("placesApiKey", e.target.value)}
                />
              </div>
              <div>
                <label>Gemini API Key *</label>
                <input
                  required
                  type="password"
                  placeholder="AIzaSy..."
                  value={formData.geminiApiKey || ""}
                  onChange={(e) => updateField("geminiApiKey", e.target.value)}
                />
              </div>
              <div>
                <label>Meta Ads Token (Opsiyonel)</label>
                <input
                  type="password"
                  placeholder="EAA..."
                  value={formData.metaToken || ""}
                  onChange={(e) => updateField("metaToken", e.target.value)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between pt-8 border-t border-border mt-8 relative z-10">
          {step > 1 ? (
            <GlowButton type="button" variant="secondary" onClick={prevStep}>
              <ArrowLeft size={18} /> Geri
            </GlowButton>
          ) : (
            <div />
          )}
          <GlowButton type="submit">
            {step === 3 ? "Analizi Başlat" : "Devam Et"}
            {step === 3 ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
          </GlowButton>
        </div>
      </form>
    </div>
  );
};