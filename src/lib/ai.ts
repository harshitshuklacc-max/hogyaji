/** Open-source / free cloud AI — works on Vercel without localhost */

export async function generateImage(prompt: string): Promise<string> {
  const fullPrompt = `Professional educational coaching center promotional banner, dark navy blue and black theme, modern, high quality: ${prompt}`;
  const encoded = encodeURIComponent(fullPrompt);

  // Pollinations.ai — free FLUX/SDXL (open, no API key)
  const pollinationsUrl = `https://image.pollinations.ai/prompt/${encoded}?width=1024&height=1024&model=flux&nologo=true&seed=${Date.now()}`;

  const hfKey = process.env.HUGGINGFACE_API_KEY;
  if (hfKey) {
    try {
      const res = await fetch(
        "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${hfKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({ inputs: fullPrompt }),
        }
      );
      if (res.ok) {
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length > 1000) {
          const { uploadBuffer } = await import("./storage");
          return uploadBuffer(buf, "image/png", "ai-generated", `hf-${Date.now()}.png`);
        }
      }
    } catch { /* fall through to pollinations */ }
  }

  const { uploadFromUrl } = await import("./storage");
  return uploadFromUrl(pollinationsUrl, "ai-generated", `ai-${Date.now()}.png`);
}

export async function generateAdText(type: string, prompt: string): Promise<string> {
  const systemPrompt = `You are a marketing expert for Education Hub Chhattisgarh, a premier coaching center in Bilaspur, Janjgir, and Korba, Chhattisgarh. Phone: 9098888246. Instagram: education_hub_korba_bsp_janjgi. Generate a compelling ${type} advertisement. ${prompt}`;

  const hfKey = process.env.HUGGINGFACE_API_KEY;
  if (hfKey) {
    try {
      const res = await fetch(
        "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${hfKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            inputs: `<s>[INST] ${systemPrompt} [/INST]`,
            parameters: { max_new_tokens: 500, return_full_text: false },
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = Array.isArray(data) ? data[0]?.generated_text : data?.generated_text;
        if (text?.trim()) return text.trim();
      }
    } catch { /* fallback */ }
  }

  // Pollinations text API (free)
  try {
    const res = await fetch(
      `https://text.pollinations.ai/${encodeURIComponent(systemPrompt)}`
    );
    if (res.ok) {
      const text = await res.text();
      if (text.trim().length > 50) return text.trim();
    }
  } catch { /* fallback */ }

  return `[${type.toUpperCase()} CAMPAIGN — Education Hub Chhattisgarh]

Headline: Your Gateway to Academic Success Starts Here!

${prompt ? `Focus: ${prompt}\n` : ""}
Join Chhattisgarh's trusted coaching center with 4 branches — Bilaspur (Mangla Chowk & Sarkanda), Janjgir, and Korba.

Why Education Hub?
- Expert faculty with proven track record
- Small batches, personal attention
- Modern infrastructure & updated study material
- 95% board exam success rate

Admissions Open Now!

Call: 9098888246
WhatsApp: 9098888246
Instagram: @education_hub_korba_bsp_janjgi

#EducationHubCG #CoachingChhattisgarh #Bilaspur #Korba #Janjgir #AdmissionOpen`;
}
