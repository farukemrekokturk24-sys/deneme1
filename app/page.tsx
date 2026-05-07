"use client";

import { HeroSection, Features, HowItWorks, AppPreview, Footer } from "@/components/landing";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-base/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white">R</div>
            <span>RakipRadar</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
            <button onClick={() => document.getElementById('ozellikler')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Özellikler</button>
            <button onClick={() => document.getElementById('nasil-calisir')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Nasıl Çalışır?</button>
            <button 
              onClick={() => router.push('/analyze')} 
              className="bg-accent text-white py-2 px-6 rounded-lg hover:shadow-[0_0_20px_rgba(230,57,70,0.3)] transition-all"
            >
              Hemen Başla
            </button>
          </div>
        </div>
      </nav>

      <HeroSection />
      
      <div id="ozellikler">
        <Features />
      </div>

      <HowItWorks />
      <AppPreview />
      <Footer />
    </div>
  );
}