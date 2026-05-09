import { createClient } from "@/utils/supabase/server";
import type { Product } from "@/types/product";

type DbProduct = Omit<Product, "image"> & { image_url: string | null };

function mapProduct(p: DbProduct): Product {
  const { image_url, ...rest } = p;
  return { ...rest, image: image_url };
}

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, name, description, price, category, emoji, image_url, available, stock")
    .order("created_at");

  if (error) throw error;
  return (data ?? []).map(mapProduct);
}

export async function getFeaturedProducts(limit = 3): Promise<Product[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, name, description, price, category, emoji, image_url, available, stock")
    .eq("available", true)
    .gt("stock", 0)
    .order("created_at")
    .limit(limit);

  if (error) throw error;
  return (data ?? []).map(mapProduct);
}
