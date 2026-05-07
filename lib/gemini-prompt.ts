export function buildGeminiPrompt(data: any): string {
  return `
Sen bir Senior Digital Marketing Analyst'sin.
Aşağıdaki GERÇEK VERİLERİ kullanarak kapsamlı bir rekabet analizi üret.
SADECE JSON döndür, başka HİÇBİR ŞEY yazma. Markdown formatı (\`\`\`json) KULLANMA. Sadece süslü parantez ile başlayan saf JSON ver.

## FİRMA BİLGİLERİ
Firma: ${data.companyName}
Website: ${data.website || 'Belirtilmemiş'}
Sektör: ${data.sector}
Konum: ${data.location}
Hizmetler: ${data.services}
Hedef Kitle: ${data.targetAudience}
Bilinen Rakipler: ${data.knownCompetitors || 'Belirtilmemiş'}

## GOOGLE PLACES VERİLERİ (API'DEN ÇEKİLMİŞ)
${JSON.stringify(data.placesData, null, 2)}

## KURALLAR:
- Google Places'tan gelen rating ve review count kesin veridir, asla uydurma.
- SWOT analizi gerçekçi ve bu sektöre/konuma tam uygun olsun.
- Veri yetersizse sektör ortalamasına göre tahmini mantıklı değerler üret.

## JSON ÇIKTI FORMATI:
{
  "executive_summary": {
    "total_competitors": 0,
    "digital_score": 0,
    "key_findings": [{ "title": "string", "description": "string", "type": "critical|warning|opportunity" }],
    "top_opportunities": [{ "title": "string", "description": "string" }]
  },
  "competitors": [{
    "name": "string",
    "website": "string",
    "location": "string",
    "gmb_rating": 0,
    "review_count": 0,
    "phone": "string",
    "strengths": ["string"],
    "weaknesses": ["string"],
    "digital_presence": "strong|medium|weak|none",
    "has_active_ads": false,
    "estimated_monthly_budget": "string"
  }],
  "seo_analysis": {
    "target_keywords": [{ "keyword": "string", "competition": "low|medium|high", "opportunity": "critical|high|medium|low", "current_leader": "string" }],
    "content_gaps": ["string"],
    "local_seo_score": 0
  },
  "advertising_analysis": {
    "sector_activity": "none|minimal|moderate|active",
    "recommended_monthly_budget": "string",
    "recommended_creatives": [{ "format": "string", "theme": "string", "priority": "high|medium|low", "cta": "string" }],
    "copy_tone": "string"
  },
  "swot": {
    "strengths": ["string"],
    "weaknesses": ["string"],
    "opportunities": ["string"],
    "threats": ["string"]
  },
  "action_plan": {
    "first_30_days": [{ "title": "string", "description": "string", "tag": "string" }],
    "days_30_to_90": [{ "title": "string", "description": "string", "tag": "string" }]
  },
  "positioning": "string",
  "data_confidence": [{ "source": "string", "confidence": "string", "date": "string" }]
}
`;
}