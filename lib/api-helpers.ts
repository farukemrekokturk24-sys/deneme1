// Google Places API Çağrısı
export async function searchCompetitors(sector: string, location: string, apiKey: string) {
  const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.websiteUri,places.nationalPhoneNumber'
    },
    body: JSON.stringify({
      textQuery: `${sector} ${location}`,
      maxResultCount: 8,
      languageCode: 'tr'
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Google Places API Hatası: ${errorText}`);
  }

  return response.json();
}

// Gemini API Çağrısı - DÜZELTİLDİ
export async function analyzeWithGemini(prompt: string, apiKey: string) {
  // En güncel ve stabil URL yapısı
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1, // Daha tutarlı JSON çıktıları için düşürüldü
        maxOutputTokens: 8192,
        // responseMimeType hataya sebep olduğu için kaldırıldı. 
        // JSON formatını prompt içinde garanti altına alıyoruz.
      }
    })
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(`Gemini API Hatası: ${errorData.error?.message || "Bilinmeyen Hata"}`);
  }

  const result = await res.json();
  
  if (!result.candidates || result.candidates.length === 0) {
    throw new Error("Gemini geçerli bir yanıt oluşturamadı.");
  }
  
  const rawText = result.candidates[0].content.parts[0].text;
  
  // JSON temizleme işlemi (Markdown bloklarını kaldırır)
  const cleanedText = rawText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  
  try {
    return JSON.parse(cleanedText);
  } catch (e) {
    console.error("JSON Parse Hatası. Temizlenen Metin:", cleanedText);
    throw new Error("Yapay zeka yanıtı geçerli bir JSON formatına dönüştürülemedi.");
  }
}