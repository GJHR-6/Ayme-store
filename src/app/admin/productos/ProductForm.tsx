"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { createProduct, updateProduct } from "./actions";

type Category = { id: string; label: string };

type ProductValues = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  emoji: string;
  image_url: string | null;
  available: boolean;
  stock: number;
};

export default function ProductForm({
  product,
  categories,
}: {
  product?: ProductValues;
  categories: Category[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    product?.image_url ?? null
  );

  const [form, setForm] = useState({
    name: product?.name ?? "",
    description: product?.description ?? "",
    price: product?.price ?? 0,
    category: product?.category ?? (categories[0]?.id ?? ""),
    emoji: product?.emoji ?? "🛍️",
    available: product?.available ?? true,
    stock: product?.stock ?? 0,
  });

  const set = (field: string, value: string | number | boolean) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const uploadImage = async (file: File): Promise<string | null> => {
    const supabase = createClient();
    const ext = file.name.split(".").pop();
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { data, error } = await supabase.storage
      .from("product-images")
      .upload(filename, file, { upsert: true });

    if (error) return null;

    const {
      data: { publicUrl },
    } = supabase.storage.from("product-images").getPublicUrl(data.path);

    return publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    let image_url = product?.image_url ?? null;

    if (imageFile) {
      const url = await uploadImage(imageFile);
      if (!url) {
        setError("Error al subir la imagen. Verifica el bucket de Storage.");
        return;
      }
      image_url = url;
    }

    const data = { ...form, price: Number(form.price), stock: Number(form.stock), image_url };

    startTransition(async () => {
      try {
        if (product) {
          await updateProduct(product.id, data);
        } else {
          await createProduct(data);
        }
        router.push("/admin/productos");
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al guardar.");
      }
    });
  };

  const inputClass =
    "bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-gold-400 transition-colors w-full text-sm";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-xl">
      {/* Nombre */}
      <div className="flex flex-col gap-1.5">
        <label className="text-stone-600 text-sm font-medium">Nombre</label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          className={inputClass}
          placeholder="Aretes Dorados Luna"
        />
      </div>

      {/* Descripción */}
      <div className="flex flex-col gap-1.5">
        <label className="text-stone-600 text-sm font-medium">Descripción</label>
        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          className={`${inputClass} resize-none`}
          placeholder="Describe el producto…"
        />
      </div>

      {/* Precio y Stock */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-stone-600 text-sm font-medium">Precio (L.)</label>
          <input
            type="number"
            required
            min={0}
            step={0.01}
            value={form.price}
            onChange={(e) => set("price", e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-stone-600 text-sm font-medium">Stock</label>
          <input
            type="number"
            required
            min={0}
            value={form.stock}
            onChange={(e) => set("stock", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* Categoría y Emoji */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-stone-600 text-sm font-medium">Categoría</label>
          <select
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            className={inputClass}
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-stone-600 text-sm font-medium">Emoji</label>
          <input
            type="text"
            value={form.emoji}
            onChange={(e) => set("emoji", e.target.value)}
            className={inputClass}
            placeholder="🛍️"
          />
        </div>
      </div>

      {/* Imagen */}
      <div className="flex flex-col gap-2">
        <label className="text-stone-600 text-sm font-medium">
          Imagen (opcional)
        </label>
        {imagePreview && (
          <img
            src={imagePreview}
            alt="preview"
            className="w-24 h-24 object-cover rounded-xl border border-stone-200"
          />
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="text-sm text-stone-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-stone-900 file:text-white hover:file:bg-stone-800 file:cursor-pointer"
        />
      </div>

      {/* Disponible */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="available"
          checked={form.available}
          onChange={(e) => set("available", e.target.checked)}
          className="w-4 h-4 accent-stone-900"
        />
        <label htmlFor="available" className="text-stone-600 text-sm font-medium cursor-pointer">
          Disponible para compra
        </label>
      </div>

      {error && (
        <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          {error}
        </p>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="bg-stone-900 hover:bg-stone-800 disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
        >
          {isPending ? "Guardando…" : product ? "Guardar cambios" : "Crear producto"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="border border-stone-300 text-stone-600 hover:border-stone-400 font-medium px-6 py-2.5 rounded-xl text-sm transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
