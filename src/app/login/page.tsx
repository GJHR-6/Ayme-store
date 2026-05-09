"use client";

import { useState, useTransition } from "react";
import { login } from "@/app/actions/auth";
import { storeConfig } from "@/config/store";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await login(formData);
      if (result?.error) setError(result.error);
    });
  };

  return (
    <div className="min-h-screen bg-stone-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <p className="text-gold-400 text-xs font-semibold tracking-[0.3em] uppercase mb-2">
            Panel de administración
          </p>
          <h1
            className="text-3xl font-bold text-gold-200"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {storeConfig.name}
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-stone-900 border border-stone-800 rounded-2xl p-8 flex flex-col gap-5"
        >
          <div className="flex flex-col gap-1.5">
            <label className="text-stone-400 text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              className="bg-stone-800 border border-stone-700 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-gold-500 transition-colors"
              placeholder="admin@ejemplo.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-stone-400 text-sm font-medium">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="bg-stone-800 border border-stone-700 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-gold-500 transition-colors"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="bg-gold-600 hover:bg-gold-500 disabled:opacity-60 text-white font-semibold py-3 rounded-xl tracking-wide transition-colors mt-1"
          >
            {isPending ? "Iniciando sesión…" : "Iniciar sesión"}
          </button>
        </form>
      </div>
    </div>
  );
}
