import { NextRequest, NextResponse } from "next/server";
import { searchCompetitors, analyzeWithGemini } from "@/lib/api-helpers";
import { buildGeminiPrompt } from "@/lib/gemini-prompt";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sector, location, placesApiKey, geminiApiKey } = body;

    if (!placesApiKey || !geminiApiKey) {
      return NextResponse.json({ error: "API anahtarları eksik gönderildi." }, { status: 400 });
    }

    // 1. Google Places'dan rakipleri çek
    const placesData = await searchCompetitors(sector, location, placesApiKey);

    // 2. Gemini Prompt'unu hazırla
    const prompt = buildGeminiPrompt({ ...body, placesData });

    // 3. Gemini ile analiz et ve JSON al
    const analysis = await analyzeWithGemini(prompt, geminiApiKey);

    // Başarıyla sonucu frontend'e yolla
    return NextResponse.json(analysis);

  } catch (error: any) {
    console.error("API ROUTE ERROR:", error);
    return NextResponse.json({ error: error.message || "Analiz sırasında bir hata oluştu" }, { status: 500 });
  }
}