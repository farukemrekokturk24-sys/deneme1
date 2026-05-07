"use client";

import React, { useState } from "react";
import { AnalyzeForm } from "@/components/analyze-form";
import { LoadingScreen } from "@/components/loading-screen";
import { ReportDashboard } from "@/components/report-dashboard";
import { PdfExportButton } from "@/components/pdf-export";
import { AnalysisInput, AnalysisResult } from "@/lib/types";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

type Status = "idle" | "loading" | "result";

export default function AnalyzePage() {
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const router = useRouter();

  const startAnalysis = async (data: AnalysisInput) => {
    setStatus("loading");
    
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      const finalResult = await response.json();
      
      if (!response.ok) {
        throw new Error(finalResult.error || "Bilinmeyen bir hata oluştu");
      }

      setResult(finalResult);
      setStatus("result");
    } catch (error: any) {
      console.error("Analiz hatası:", error);
      alert("Hata: " + error.message);
      setStatus("idle");
    }
  };

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-16">
          <button onClick={() => router.push('/')} className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors">
            <ArrowLeft size={20} />
            Ana Sayfaya Dön
          </button>
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white">R</div>
            <span>RakipRadar</span>
          </div>
          {status === "result" && (
            <PdfExportButton targetId="report-content" />
          )}
        </div>

        {status === "idle" && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Yeni Analiz Başlat</h1>
              <p className="text-text-secondary">Firma detaylarını girin ve yapay zeka destekli raporunuzu saniyeler içinde alın.</p>
            </div>
            <AnalyzeForm onComplete={startAnalysis} />
          </div>
        )}

        {status === "loading" && <LoadingScreen />}

        {status === "result" && result && (
          <div id="report-content" className="p-4 bg-base rounded-3xl">
            <ReportDashboard data={result} />
          </div>
        )}
      </div>
    </div>
  );
}