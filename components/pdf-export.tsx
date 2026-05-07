"use client";

import React, { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { GlowButton } from "./ui";
import { Download, Loader2 } from "lucide-react";

export const PdfExportButton = ({ targetId }: { targetId: string }) => {
  const [isExporting, setIsExporting] = useState(false);

  const exportPDF = async () => {
    const element = document.getElementById(targetId);
    if (!element) return;

    setIsExporting(true);
    try {
      // Html2canvas ile dashboard'u resme çeviriyoruz. 
      // Arka plan rengini dark temamızın ana rengi yapıyoruz ki şeffaf çıkmasın.
      const canvas = await html2canvas(element, {
        scale: 2, // Yüksek çözünürlük
        backgroundColor: "#08060F", 
        logging: false,
        useCORS: true,
      });

      const imgData = canvas.toDataURL("image/png");
      
      // A4 boyutunda PDF oluştur
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("RakipRadar-Analiz-Raporu.pdf");
    } catch (error) {
      console.error("PDF oluşturulurken hata:", error);
      alert("PDF oluşturulurken bir hata meydana geldi.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <GlowButton onClick={exportPDF} variant="secondary" disabled={isExporting} className="hidden md:flex">
      {isExporting ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />}
      {isExporting ? "Hazırlanıyor..." : "PDF İndir"}
    </GlowButton>
  );
};