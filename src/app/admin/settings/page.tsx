"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Settings, AlertCircle } from "lucide-react";
import { uploadMedia } from "@/lib/upload";

type SiteSettings = Record<string, string | string[]>;

export default function SettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>({});
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetch("/api/settings").then((r) => r.json()).then(setSettings); }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMsg("");
    const form = e.currentTarget;
    const fd = new FormData(form);

    try {
      const logoFile = fd.get("logo") as File;
      const b1File = fd.get("building1") as File;
      const b2File = fd.get("building2") as File;

      if (logoFile?.size) { fd.set("logoUrl", await uploadMedia(logoFile, "logo")); fd.delete("logo"); }
      if (b1File?.size) { fd.set("building1Url", await uploadMedia(b1File, "buildings")); fd.delete("building1"); }
      if (b2File?.size) { fd.set("building2Url", await uploadMedia(b2File, "buildings")); fd.delete("building2"); }

      const res = await fetch("/api/settings", { method: "PUT", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      setSettings(data);
      setMsg("Settings saved successfully!");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  const logo = (settings.logo as string) || "/logo.svg";
  const b1 = (settings.building1 as string) || (settings.heroImages as string[])?.[0] || "/building-1.svg";
  const b2 = (settings.building2 as string) || (settings.heroImages as string[])?.[1] || "/building-2.svg";

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2"><Settings className="text-accent-cyan" /> Website Settings</h1>
      {error && <div className="mb-4 p-4 bg-red-500/20 border border-red-500/40 rounded-lg flex items-center gap-2 text-red-300"><AlertCircle size={18} /> {error}</div>}
      <form onSubmit={handleSubmit} className="card-premium max-w-xl space-y-4">
        <div>
          <label className="text-sm text-white/60">Logo</label>
          <div className="flex items-center gap-4 mt-2 mb-2">
            <Image src={logo} alt="Logo" width={64} height={64} className="rounded-full border border-accent-cyan" unoptimized />
          </div>
          <input name="logo" type="file" accept="image/*" className="input-field" />
        </div>
        <div>
          <label className="text-sm text-white/60">Building Photo 1 (Hero)</label>
          <div className="relative h-32 w-full mt-2 mb-2 rounded-lg overflow-hidden"><Image src={b1} alt="Building 1" fill className="object-cover" unoptimized /></div>
          <input name="building1" type="file" accept="image/*" className="input-field" />
        </div>
        <div>
          <label className="text-sm text-white/60">Building Photo 2 (Hero)</label>
          <div className="relative h-32 w-full mt-2 mb-2 rounded-lg overflow-hidden"><Image src={b2} alt="Building 2" fill className="object-cover" unoptimized /></div>
          <input name="building2" type="file" accept="image/*" className="input-field" />
        </div>
        <div><label className="text-sm text-white/60">Phone</label><input name="phone" defaultValue={(settings.phone as string) || "9098888246"} className="input-field mt-1" /></div>
        <div><label className="text-sm text-white/60">WhatsApp</label><input name="whatsapp" defaultValue={(settings.whatsapp as string) || "9098888246"} className="input-field mt-1" /></div>
        <div><label className="text-sm text-white/60">Instagram</label><input name="instagram" defaultValue={(settings.instagram as string) || "education_hub_korba_bsp_janjgi"} className="input-field mt-1" /></div>
        <div><label className="text-sm text-white/60">Tagline</label><input name="tagline" defaultValue={(settings.tagline as string) || "Your Gateway to Academic Success"} className="input-field mt-1" /></div>
        <div><label className="text-sm text-white/60">Footer Text</label><textarea name="footerText" defaultValue={(settings.footerText as string) || ""} className="input-field mt-1" rows={3} /></div>
        <button type="submit" disabled={saving} className="btn-primary">{saving ? "Saving..." : "Save Settings"}</button>
        {msg && <p className="text-accent-cyan text-sm">{msg}</p>}
      </form>
    </div>
  );
}
