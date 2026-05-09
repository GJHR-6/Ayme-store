import { storeConfig } from "@/config/store";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 text-sm border-t border-stone-800 mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div
          className="flex items-center gap-2 font-semibold text-base text-gold-300 tracking-widest uppercase"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          <span className="text-gold-400">✦</span>
          <span>{storeConfig.name}</span>
        </div>
        <p className="text-stone-500 text-xs text-center italic">
          {storeConfig.tagline}
        </p>
        <p className="text-stone-600 text-xs">
          © {new Date().getFullYear()} {storeConfig.name}
        </p>
      </div>
    </footer>
  );
}
