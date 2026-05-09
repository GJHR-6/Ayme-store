import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import ProductForm from "../../ProductForm";

export default async function EditarProductoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: product }, { data: categories }] = await Promise.all([
    supabase
      .from("products")
      .select("id, name, description, price, category, emoji, image_url, available, stock")
      .eq("id", id)
      .single(),
    supabase.from("categories").select("id, label").order("sort_order"),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1
        className="text-3xl font-bold text-stone-900 mb-8"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Editar producto
      </h1>
      <ProductForm
        product={{ ...product, price: Number(product.price) }}
        categories={categories ?? []}
      />
    </div>
  );
}
