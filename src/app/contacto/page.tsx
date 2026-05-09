import { storeConfig } from "@/config/store";

export default function ContactoPage() {
  const { social, whatsapp, name } = storeConfig;

  const links = [
    {
      label: "WhatsApp",
      href: `https://wa.me/${whatsapp}`,
      emoji: "💬",
      description: "Escríbenos para hacer pedidos o resolver dudas",
      color: "bg-green-600 hover:bg-green-500",
      show: !!whatsapp,
    },
    {
      label: "Instagram",
      href: social.instagram,
      emoji: "📸",
      description: "Síguenos para ver nuestras colecciones",
      color: "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500",
      show: !!social.instagram,
    },
    {
      label: "Facebook",
      href: social.facebook,
      emoji: "👍",
      description: "Únete a nuestra comunidad en Facebook",
      color: "bg-blue-700 hover:bg-blue-600",
      show: !!social.facebook,
    },
    {
      label: "TikTok",
      href: social.tiktok,
      emoji: "🎵",
      description: "Mira nuestros videos y novedades",
      color: "bg-stone-800 hover:bg-stone-700",
      show: !!social.tiktok,
    },
  ].filter((l) => l.show);

  return (
    <div className="max-w-2xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="text-gold-500 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
          Estamos aquí para ti
        </p>
        <h1
          className="text-4xl md:text-5xl font-bold text-stone-900 mb-3"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Contáctanos
        </h1>
        <div className="w-10 h-px bg-gold-400 mx-auto mb-4" />
        <p className="text-stone-500 text-lg">
          Encuéntranos en nuestras redes o escríbenos directamente.
        </p>
      </div>

      {/* Social Links */}
      <div className="flex flex-col gap-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${link.color} text-white rounded-2xl p-5 flex items-center gap-5 transition-all hover:scale-[1.02] shadow-sm`}
          >
            <span className="text-4xl">{link.emoji}</span>
            <div>
              <p className="font-bold text-lg">{link.label}</p>
              <p className="text-white/75 text-sm">{link.description}</p>
            </div>
            <span className="ml-auto text-white/50 text-xl">→</span>
          </a>
        ))}
      </div>

      {/* Note */}
      <div className="mt-12 text-center bg-gold-50 border border-gold-200 rounded-2xl p-6">
        <p className="text-stone-600 text-sm leading-relaxed">
          <span className="font-semibold text-gold-700">{name}</span> atiende pedidos
          personalizados. Contáctanos por WhatsApp para disponibilidad,
          tallas y opciones especiales.
        </p>
      </div>
    </div>
  );
}
