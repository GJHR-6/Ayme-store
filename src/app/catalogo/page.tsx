import ProductCard from "@/components/ProductCard";
import productsData from "@/data/products.json";
import type { Product } from "@/types/product";

const products = productsData as Product[];

const categoryLabels: Record<string, string> = {
  joyeria: "Joyería",
  lociones: "Lociones & Perfumes",
  sets: "Sets y Regalos",
  accesorios: "Accesorios",
};

export default function CatalogoPage() {
  const grouped = products.reduce<Record<string, Product[]>>((acc, p) => {
    if (!acc[p.category]) acc[p.category] = [];
    acc[p.category].push(p);
    return acc;
  }, {});

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="text-gold-500 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
          Colección completa
        </p>
        <h1
          className="text-4xl md:text-5xl font-bold text-stone-900 mb-3"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Catálogo
        </h1>
        <div className="w-10 h-px bg-gold-400 mx-auto mb-4" />
        <p className="text-stone-500 text-lg">
          Joyería artesanal, lociones exclusivas y más.
        </p>
      </div>

      {/* Categories */}
      {Object.entries(grouped).map(([category, items]) => (
        <section key={category} className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <h2
              className="text-2xl font-bold text-stone-800 whitespace-nowrap"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {categoryLabels[category] ?? category}
            </h2>
            <div className="flex-1 h-px bg-gold-200" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
