"use client";
import { useState, useEffect } from "react";
import { Sparkles, Copy, AlertCircle } from "lucide-react";

type Content = { id: number; type: string; content: string; createdAt: string };

export default function AIAdsPage() {
  const [type, setType] = useState("instagram");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<Content[]>([]);

  useEffect(() => { fetch("/api/ai/advertisement").then((r) => r.json()).then((d) => Array.isArray(d) ? setHistory(d) : []); }, []);

  async function generate() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ai/advertisement", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type, prompt }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setHistory((p) => [data, ...p]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-2 flex items-center gap-2"><Sparkles className="text-accent-cyan" /> AI Advertisement Generator</h1>
      <p className="text-white/60 mb-6 text-sm">Powered by Pollinations.ai + Hugging Face (open-source cloud AI)</p>
      {error && <div className="mb-4 p-4 bg-red-500/20 border border-red-500/40 rounded-lg flex items-center gap-2 text-red-300"><AlertCircle size={18} /> {error}</div>}
      <div className="card-premium mb-6 space-y-4">
        <select value={type} onChange={(e) => setType(e.target.value)} className="input-field">
          {["admission", "instagram", "facebook", "google", "whatsapp", "banner"].map((t) => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
        </select>
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Additional instructions..." className="input-field" rows={3} />
        <button onClick={generate} disabled={loading} className="btn-primary">{loading ? "Generating..." : "Generate"}</button>
      </div>
      <h2 className="font-bold mb-4">History</h2>
      <div className="space-y-4">{history.map((h) => (
        <div key={h.id} className="card-premium">
          <div className="flex justify-between mb-2"><span className="text-accent-cyan text-sm uppercase">{h.type}</span><button onClick={() => navigator.clipboard.writeText(h.content)} className="text-white/60 hover:text-accent-cyan"><Copy size={16} /></button></div>
          <pre className="whitespace-pre-wrap text-sm text-white/80">{h.content}</pre>
        </div>
      ))}</div>
    </div>
  );
}
