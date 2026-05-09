import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [
    { count: totalProducts },
    { count: availableProducts },
    { data: lowStock },
    { count: totalOrders },
    { data: recentOrders },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase
      .from("products")
      .select("*", { count: "exact", head: true })
      .eq("available", true)
      .gt("stock", 0),
    supabase
      .from("products")
      .select("id, name, stock, emoji")
      .lte("stock", 3)
      .eq("available", true)
      .gt("stock", 0)
      .order("stock"),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase
      .from("orders")
      .select("id, total, status, created_at, items")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const statusLabel: Record<string, string> = {
    received: "Recibido",
    processing: "En proceso",
    delivered: "Entregado",
    cancelled: "Cancelado",
  };

  const statusColor: Record<string, string> = {
    received: "bg-blue-100 text-blue-700",
    processing: "bg-amber-100 text-amber-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-600",
  };

  return (
    <div>
      <h1
        className="text-3xl font-bold text-stone-900 mb-8"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total productos", value: totalProducts ?? 0, icon: "📦" },
          { label: "Disponibles", value: availableProducts ?? 0, icon: "✅" },
          {
            label: "Stock bajo",
            value: lowStock?.length ?? 0,
            icon: "⚠️",
            alert: (lowStock?.length ?? 0) > 0,
          },
          { label: "Pedidos", value: totalOrders ?? 0, icon: "📋" },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`bg-white rounded-2xl border p-5 ${
              stat.alert ? "border-amber-300" : "border-stone-200"
            }`}
          >
            <p className="text-2xl mb-1">{stat.icon}</p>
            <p
              className={`text-3xl font-bold mb-1 ${
                stat.alert ? "text-amber-600" : "text-stone-900"
              }`}
            >
              {stat.value}
            </p>
            <p className="text-stone-500 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Low stock */}
        {(lowStock?.length ?? 0) > 0 && (
          <div className="bg-white rounded-2xl border border-amber-200 p-6">
            <h2 className="font-bold text-stone-800 mb-4 flex items-center gap-2">
              <span>⚠️</span> Stock bajo
            </h2>
            <div className="flex flex-col gap-2">
              {lowStock!.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-stone-700">
                    {p.emoji} {p.name}
                  </span>
                  <span className="font-bold text-amber-600">
                    {p.stock} unid.
                  </span>
                </div>
              ))}
            </div>
            <Link
              href="/admin/productos"
              className="inline-block mt-4 text-gold-600 hover:text-gold-700 text-sm font-medium"
            >
              Gestionar inventario →
            </Link>
          </div>
        )}

        {/* Recent orders */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6">
          <h2 className="font-bold text-stone-800 mb-4">Pedidos recientes</h2>
          {(recentOrders?.length ?? 0) === 0 ? (
            <p className="text-stone-400 text-sm">Sin pedidos aún.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {recentOrders!.map((order) => {
                const items = order.items as { name: string; quantity: number }[];
                return (
                  <div key={order.id} className="text-sm">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-stone-600 truncate max-w-[60%]">
                        {items.map((i) => `${i.quantity}x ${i.name}`).join(", ")}
                      </span>
                      <span className="font-bold text-stone-800">
                        L.{Number(order.total).toLocaleString()}
                      </span>
                    </div>
                    <span
                      className={`inline-block text-xs px-2 py-0.5 rounded-full font-medium ${
                        statusColor[order.status] ?? "bg-stone-100 text-stone-500"
                      }`}
                    >
                      {statusLabel[order.status] ?? order.status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
          <Link
            href="/admin/pedidos"
            className="inline-block mt-4 text-gold-600 hover:text-gold-700 text-sm font-medium"
          >
            Ver todos los pedidos →
          </Link>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-6 flex gap-3">
        <Link
          href="/admin/productos/nuevo"
          className="bg-stone-900 hover:bg-stone-800 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
        >
          + Agregar producto
        </Link>
        <Link
          href="/"
          target="_blank"
          className="border border-stone-300 text-stone-600 hover:border-gold-400 hover:text-gold-700 font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
        >
          Ver tienda →
        </Link>
      </div>
    </div>
  );
}
