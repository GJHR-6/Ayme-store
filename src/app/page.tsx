import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { storeConfig } from "@/config/store";
import productsData from "@/data/products.json";
import type { Product } from "@/types/product";

const products = productsData as Product[];

export default function Home() {
  const featured = products.filter((p) => p.available && p.stock > 0).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-stone-950 text-white py-28 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a843' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}>
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <p className="text-gold-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">
            Colección Exclusiva
          </p>
          <h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-gold-200"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {storeConfig.name}
          </h1>
          <div className="w-16 h-px bg-gold-500 mx-auto mb-6" />
          <p className="text-stone-400 text-lg mb-10 leading-relaxed max-w-xl mx-auto">
            {storeConfig.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/catalogo"
              className="bg-gold-600 hover:bg-gold-500 text-white font-semibold px-8 py-3 rounded-full tracking-wide transition-colors"
            >
              Ver Catálogo
            </Link>
            <Link
              href="/carrito"
              className="border border-gold-700 text-gold-300 hover:bg-gold-900/30 font-semibold px-8 py-3 rounded-full tracking-wide transition-colors"
            >
              Mi Carrito
            </Link>
          </div>
        </div>
      </section>

      {/* Productos destacados */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold-500 text-xs font-semibold tracking-[0.25em] uppercase mb-3">Destacados</p>
            <h2
              className="text-3xl md:text-4xl font-bold text-stone-900 mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Lo más elegido
            </h2>
            <div className="w-10 h-px bg-gold-400 mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/catalogo"
              className="inline-block border border-stone-300 text-stone-700 hover:border-gold-500 hover:text-gold-700 font-semibold px-8 py-3 rounded-full tracking-wide transition-colors"
            >
              Ver catálogo completo →
            </Link>
          </div>
        </div>
      </section>

      {/* Nuestra Historia */}
      <section className="py-20 px-4 bg-gold-50 border-y border-gold-100">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold-500 text-xs font-semibold tracking-[0.25em] uppercase mb-4">Sobre nosotros</p>
          <h2
            className="text-3xl md:text-4xl font-bold text-stone-900 mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Nuestra Historia
          </h2>
          <p className="text-stone-600 text-lg leading-relaxed mb-4">
            {storeConfig.description}
          </p>
          <p className="text-stone-500 text-base leading-relaxed">
            Cada pieza que ofrecemos ha sido cuidadosamente seleccionada para garantizar calidad, estilo y elegancia. Porque creemos que lo bello merece ser accesible.
          </p>
        </div>
      </section>

      {/* CTA WhatsApp */}
      <section className="bg-stone-950 text-white py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-gold-400 text-xs font-semibold tracking-[0.25em] uppercase mb-4">Atención personal</p>
          <h2
            className="text-3xl font-bold mb-4 text-gold-200"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            ¿Tienes alguna pregunta?
          </h2>
          <p className="text-stone-400 mb-8 text-lg">
            Escríbenos por WhatsApp, con gusto te atendemos.
          </p>
          <a
            href={`https://wa.me/${storeConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-600 hover:bg-green-500 text-white font-semibold px-8 py-3 rounded-full tracking-wide transition-colors"
          >
            💬 Escribir por WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
