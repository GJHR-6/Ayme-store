"use client";

import { useState, useTransition } from "react";
import { saveConfig } from "../productos/actions";

export default function ConfigForm({
  bannerEnabled,
  bannerText,
}: {
  bannerEnabled: boolean;
  bannerText: string;
}) {
  const [enabled, setEnabled] = useState(bannerEnabled);
  const [text, setText] = useState(bannerText);
  const [saved, setSaved] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSave = () => {
    startTransition(async () => {
      await saveConfig("banner_enabled", String(enabled));
      await saveConfig("banner_text", text);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-6 max-w-xl flex flex-col gap-6">
      <h2 className="font-bold text-stone-800">Banner de aviso</h2>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setEnabled((v) => !v)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            enabled ? "bg-green-500" : "bg-stone-300"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
              enabled ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
        <span className="text-stone-600 text-sm">
          {enabled ? "Banner activo" : "Banner desactivado"}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-stone-600 text-sm font-medium">
          Texto del banner
        </label>
        <textarea
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ej: Cerramos del 20 al 25 de diciembre. ¡Felices fiestas!"
          className="bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-gold-400 transition-colors w-full text-sm resize-none"
        />
      </div>

      <button
        onClick={handleSave}
        disabled={isPending}
        className="self-start bg-stone-900 hover:bg-stone-800 disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
      >
        {saved ? "✓ Guardado" : isPending ? "Guardando…" : "Guardar cambios"}
      </button>
    </div>
  );
}
