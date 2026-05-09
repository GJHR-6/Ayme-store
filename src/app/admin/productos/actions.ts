"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

type ProductData = {
  name: string;
  description: string;
  price: number;
  category: string;
  emoji: string;
  image_url: string | null;
  available: boolean;
  stock: number;
};

function revalidateAll() {
  revalidatePath("/admin/productos");
  revalidatePath("/catalogo");
  revalidatePath("/");
}

export async function createProduct(data: ProductData) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").insert(data);
  if (error) throw new Error(error.message);
  revalidateAll();
}

export async function updateProduct(id: string, data: ProductData) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").update(data).eq("id", id);
  if (error) throw new Error(error.message);
  revalidateAll();
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidateAll();
}

export async function updateStock(id: string, stock: number) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ stock })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidateAll();
}

export async function toggleAvailable(id: string, available: boolean) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ available })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidateAll();
}

export async function updateOrderStatus(id: string, status: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/pedidos");
}

export async function saveConfig(key: string, value: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("store_config")
    .upsert({ key, value, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);
  revalidatePath("/");
}
