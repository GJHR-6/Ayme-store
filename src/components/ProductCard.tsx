"use client";

import Image from "next/image";
import { useCartStore } from "@/lib/cartStore";
import { storeConfig } from "@/config/store";
import { useState } from "react";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const cartItems = useCartStore((s) => s.items);
  const [added, setAdded] = useState(false);

  const cartItem = cartItems.find((i) => i.id === product.id);
  const inCart = cartItem?.quantity ?? 0;
  const remaining = product.stock - inCart;

  const handleAdd = () => {
    if (remaining <= 0) return;
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
      image: product.image,
      maxStock: product.stock,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gold-200 overflow-hidden flex flex-col hover:shadow-md hover:border-gold-300 transition-all duration-200">
      {/* Image */}
      <div className="relative bg-gold-50 h-48 flex items-center justify-center overflow-hidden">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <span className="text-6xl">{product.emoji}</span>
        )}
        {product.stock <= 3 && product.stock > 0 && (
          <span className="absolute top-2 right-2 bg-amber-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            Últimas {product.stock}
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-stone-800 text-base leading-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            {product.name}
          </h3>
          <span className="text-gold-700 font-bold text-base whitespace-nowrap">
            {storeConfig.currencySymbol}{product.price.toLocaleString()}
          </span>
        </div>

        <p className="text-stone-500 text-sm leading-relaxed flex-1 mb-3">
          {product.description}
        </p>

        <span className="inline-block text-xs bg-gold-100 text-gold-800 rounded-full px-2 py-0.5 mb-4 self-start capitalize font-medium">
          {product.category}
        </span>

        {product.available && product.stock > 0 ? (
          <button
            onClick={handleAdd}
            disabled={remaining <= 0}
            className={`w-full py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all ${
              added
                ? "bg-green-600 text-white"
                : remaining <= 0
                ? "bg-stone-200 text-stone-400 cursor-not-allowed"
                : "bg-stone-900 hover:bg-stone-800 text-white"
            }`}
          >
            {added ? "✓ Agregado" : remaining <= 0 ? "Límite alcanzado" : "Agregar al carrito"}
          </button>
        ) : (
          <button
            disabled
            className="w-full py-2.5 rounded-xl text-sm font-semibold bg-stone-100 text-stone-400 cursor-not-allowed"
          >
            No disponible
          </button>
        )}
      </div>
    </div>
  );
}
