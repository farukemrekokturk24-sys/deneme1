"use client";

import React, { useState } from "react";
import { AnalysisResult } from "@/lib/types";
import { MetricCard, Badge, RatingStars, cn } from "./ui";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export const ReportDashboard = ({ data }: { data: AnalysisResult }) => {
  const [activeTab, setActiveTab] = useState("ozet");

  const tabs = [
    { id: "ozet", label: "Özet" },
    { id: "rakipler", label: "Rakipler" },
    { id: "swot", label: "SWOT Analizi" },
    { id: "aksiyon", label: "Aksiyon Planı" },
  ];

  // Grafik verisi (Rakiplerin ratingleri)
  const chartData = data.competitors
    .filter(c => c.gmb_rating)
    .map(c => ({
      name: c.name.substring(0, 15) + (c.name.length > 15 ? '...' : ''),
      rating: c.gmb_rating,
      reviews: c.review_count
    }));

  return (
    <div className="max-w-6xl mx-auto w-full">
      {/* Tabs Navigasyon */}
      <div className="flex overflow-x-auto pb-4 mb-8 gap-2 no-scrollbar border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-6 py-3 rounded-t-xl text-sm font-medium transition-all whitespace-nowrap",
              activeTab === tab.id 
                ? "bg-card border-t border-x border-border text-white shadow-[0_-4px_10px_rgba(230,57,70,0.05)]" 
                : "text-text-secondary hover:text-white hover:bg-white/5"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab İçerikleri */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "ozet" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard title="Analiz Edilen Rakip" value={data.executive_summary.total_competitors} accentColor="purple" />
                <MetricCard title="Dijital Skorunuz" value={`${data.executive_summary.digital_score}/100`} accentColor="blue" />
                <MetricCard title="Yerel SEO Skoru" value={`${data.seo_analysis.local_seo_score}/100`} accentColor="green" />
                <MetricCard title="Sektör Rekabeti" value={data.advertising_analysis.sector_activity.toUpperCase()} accentColor="red" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Önemli Bulgular */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="text-xl font-bold mb-6">Önemli Bulgular</h3>
                  <div className="space-y-4">
                    {data.executive_summary.key_findings.map((finding, i) => (
                      <div key={i} className="flex gap-4 p-4 rounded-xl bg-elevated border border-border/50">
                        <div className="mt-1">
                          <Badge variant={finding.type === 'critical' ? 'danger' : finding.type === 'opportunity' ? 'success' : 'warning'}>
                            {finding.type === 'critical' ? 'Kritik' : finding.type === 'opportunity' ? 'Fırsat' : 'Uyarı'}
                          </Badge>
                        </div>
                        <div>
                          <h4 className="font-semibold text-white mb-1">{finding.title}</h4>
                          <p className="text-sm text-text-secondary">{finding.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Grafik */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="text-xl font-bold mb-6">Rakip Puan Karşılaştırması</h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis dataKey="name" tick={{fill: '#8B82A8', fontSize: 12}} />
                        <YAxis domain={[0, 5]} tick={{fill: '#8B82A8', fontSize: 12}} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0E0B18', borderColor: '#ffffff1a', borderRadius: '12px' }}
                          itemStyle={{ color: '#F0ECF9' }}
                        />
                        <Bar dataKey="rating" fill="#E63946" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "rakipler" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.competitors.map((comp, i) => (
                <div key={i} className="bg-card border border-border rounded-2xl p-6 relative overflow-hidden group hover:border-border-hover transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity" />
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <div>
                      <h3 className="text-lg font-bold text-white">{comp.name}</h3>
                      <p className="text-sm text-text-muted">{comp.location}</p>
                    </div>
                    {comp.gmb_rating && <RatingStars rating={comp.gmb_rating} count={comp.review_count || 0} />}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4 relative z-10">
                    <div>
                      <span className="text-xs text-text-muted block mb-1">Dijital Varlık</span>
                      <Badge>{comp.digital_presence}</Badge>
                    </div>
                    <div>
                      <span className="text-xs text-text-muted block mb-1">Reklam Durumu</span>
                      <Badge variant={comp.has_active_ads ? "danger" : "default"}>
                        {comp.has_active_ads ? "Aktif" : "Yok"}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-3 relative z-10">
                    <div>
                      <span className="text-xs text-emerald-400 font-medium uppercase tracking-wider">Güçlü Yönler</span>
                      <p className="text-sm text-text-secondary mt-1">{comp.strengths.join(", ")}</p>
                    </div>
                    <div>
                      <span className="text-xs text-accent font-medium uppercase tracking-wider">Zayıf Yönler</span>
                      <p className="text-sm text-text-secondary mt-1">{comp.weaknesses.join(", ")}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "swot" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card border border-border border-l-4 border-l-emerald-500 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Güçlü Yönler (Strengths)</h3>
                <ul className="space-y-3">
                  {data.swot.strengths.map((s, i) => <li key={i} className="text-text-secondary flex items-start gap-2"><span className="text-emerald-500 mt-1">•</span> <span>{s}</span></li>)}
                </ul>
              </div>
              <div className="bg-card border border-border border-l-4 border-l-accent rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Zayıf Yönler (Weaknesses)</h3>
                <ul className="space-y-3">
                  {data.swot.weaknesses.map((s, i) => <li key={i} className="text-text-secondary flex items-start gap-2"><span className="text-accent mt-1">•</span> <span>{s}</span></li>)}
                </ul>
              </div>
              <div className="bg-card border border-border border-l-4 border-l-blue-500 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Fırsatlar (Opportunities)</h3>
                <ul className="space-y-3">
                  {data.swot.opportunities.map((s, i) => <li key={i} className="text-text-secondary flex items-start gap-2"><span className="text-blue-500 mt-1">•</span> <span>{s}</span></li>)}
                </ul>
              </div>
              <div className="bg-card border border-border border-l-4 border-l-orange-500 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Tehditler (Threats)</h3>
                <ul className="space-y-3">
                  {data.swot.threats.map((s, i) => <li key={i} className="text-text-secondary flex items-start gap-2"><span className="text-orange-500 mt-1">•</span> <span>{s}</span></li>)}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "aksiyon" && (
            <div className="space-y-8">
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-6">İlk 30 Günlük Plan</h3>
                <div className="space-y-4">
                  {data.action_plan.first_30_days.map((action, i) => (
                    <div key={i} className="flex gap-4 p-4 border border-border/50 rounded-xl bg-elevated/50">
                      <div className="w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold shrink-0">{i+1}</div>
                      <div>
                        <h4 className="font-bold text-white flex items-center gap-2">
                          {action.title} 
                          <span className="text-xs px-2 py-0.5 rounded border border-border/50 text-text-muted">{action.tag}</span>
                        </h4>
                        <p className="text-sm text-text-secondary mt-2">{action.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-2xl p-6 opacity-80">
                <h3 className="text-xl font-bold text-white mb-6">30-90 Gün Arası Plan</h3>
                <div className="space-y-4">
                  {data.action_plan.days_30_to_90.map((action, i) => (
                    <div key={i} className="flex gap-4 p-4 border border-border/50 rounded-xl">
                      <div className="w-8 h-8 rounded-full bg-elevated text-text-muted flex items-center justify-center font-bold shrink-0">{i+1}</div>
                      <div>
                        <h4 className="font-bold text-white flex items-center gap-2">
                          {action.title} 
                          <span className="text-xs px-2 py-0.5 rounded border border-border/50 text-text-muted">{action.tag}</span>
                        </h4>
                        <p className="text-sm text-text-secondary mt-2">{action.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};