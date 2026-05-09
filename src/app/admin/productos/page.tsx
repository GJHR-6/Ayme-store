import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/utils/supabase/server";
import { storeConfig } from "@/config/store";
import ToggleAvailable from "./ToggleAvailable";
import StockEditor from "./StockEditor";
import DeleteButton from "./DeleteButton";

export default async function ProductosPage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from("products")
    .select(
      "id, name, description, price, category, emoji, image_url, available, stock"
    )
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1
          className="text-3xl font-bold text-stone-900"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Productos
        </h1>
        <Link
          href="/admin/productos/nuevo"
          className="bg-stone-900 hover:bg-stone-800 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
        >
          + Nuevo producto
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 border-b border-stone-200">
            <tr>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">
                Producto
              </th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium hidden md:table-cell">
                Categoría
              </th>
              <th className="text-right px-4 py-3 text-stone-500 font-medium">
                Precio
              </th>
              <th className="text-center px-4 py-3 text-stone-500 font-medium">
                Stock
              </th>
              <th className="text-center px-4 py-3 text-stone-500 font-medium">
                Activo
              </th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {(products ?? []).map((p) => (
              <tr key={p.id} className="hover:bg-stone-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gold-50 flex items-center justify-center overflow-hidden shrink-0">
                      {p.image_url ? (
                        <Image
                          src={p.image_url}
                          alt={p.name}
                          width={40}
                          height={40}
                          className="object-cover"
                        />
                      ) : (
                        <span className="text-lg">{p.emoji}</span>
                      )}
                    </div>
                    <span className="font-medium text-stone-800 truncate max-w-[160px]">
                      {p.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className="text-xs bg-gold-100 text-gold-800 rounded-full px-2 py-0.5 capitalize font-medium">
                    {p.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-semibold text-stone-700">
                  {storeConfig.currencySymbol}
                  {Number(p.price).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-center">
                  <StockEditor id={p.id} stock={p.stock} />
                </td>
                <td className="px-4 py-3 text-center">
                  <ToggleAvailable id={p.id} available={p.available} />
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/admin/productos/${p.id}/editar`}
                      className="text-gold-600 hover:text-gold-700 font-medium"
                    >
                      Editar
                    </Link>
                    <DeleteButton id={p.id} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
            {(products ?? []).length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-12 text-center text-stone-400"
                >
                  Sin productos. Agrega el primero.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
