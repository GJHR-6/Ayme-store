import { createClient } from "@/utils/supabase/server";
import ProductForm from "../ProductForm";

export default async function NuevoProductoPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("id, label")
    .order("sort_order");

  return (
    <div>
      <h1
        className="text-3xl font-bold text-stone-900 mb-8"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Nuevo producto
      </h1>
      <ProductForm categories={categories ?? []} />
    </div>
  );
}
