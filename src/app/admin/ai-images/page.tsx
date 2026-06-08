"use client";
import { useState } from "react";
import Image from "next/image";
import { Wand2, Download, AlertCircle } from "lucide-react";

type GenImage = { id: number; fileUrl: string; title: string | null };

export default function AIImagesPage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [images, setImages] = useState<GenImage[]>([]);

  async function generate() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ai/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setImages((p) => [data, ...p]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-2 flex items-center gap-2"><Wand2 className="text-accent-cyan" /> AI Promotional Image Generator</h1>
      <p className="text-white/60 mb-6 text-sm">Powered by Pollinations.ai (FLUX) — free open-source cloud AI. Images saved permanently to Supabase + Gallery.</p>
      {error && <div className="mb-4 p-4 bg-red-500/20 border border-red-500/40 rounded-lg flex items-center gap-2 text-red-300"><AlertCircle size={18} /> {error}</div>}
      <div className="card-premium mb-6 space-y-4">
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Describe the promotional image... e.g. Students celebrating board exam results, dark blue theme" className="input-field" rows={3} required />
        <button onClick={generate} disabled={loading || !prompt.trim()} className="btn-primary">{loading ? "Generating (30-60s)..." : "Generate Image"}</button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">{images.map((img) => (
        <div key={img.id} className="card-premium">
          <div className="relative aspect-square rounded-lg overflow-hidden mb-3"><Image src={img.fileUrl} alt={img.title || "AI Generated"} fill className="object-cover" unoptimized /></div>
          <p className="text-sm text-white/60 line-clamp-2">{img.title}</p>
          <a href={img.fileUrl} download target="_blank" rel="noopener" className="text-accent-cyan text-sm flex items-center gap-1 mt-2"><Download size={14} /> Download</a>
        </div>
      ))}</div>
    </div>
  );
}
