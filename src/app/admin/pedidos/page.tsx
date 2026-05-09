import { createClient } from "@/utils/supabase/server";
import { storeConfig } from "@/config/store";
import OrderStatusSelect from "./OrderStatusSelect";

export default async function PedidosPage() {
  const supabase = await createClient();

  const { data: orders } = await supabase
    .from("orders")
    .select("id, items, total, status, note, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1
        className="text-3xl font-bold text-stone-900 mb-8"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Pedidos
      </h1>

      {(orders ?? []).length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center text-stone-400">
          Sin pedidos registrados aún.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {(orders ?? []).map((order) => {
            const items = order.items as {
              name: string;
              quantity: number;
              price: number;
            }[];
            const date = new Date(order.created_at).toLocaleDateString("es-HN", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            });

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-stone-200 p-5"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="text-xs text-stone-400 mb-1">{date}</p>
                    <p className="font-bold text-stone-800 text-lg">
                      {storeConfig.currencySymbol}
                      {Number(order.total).toLocaleString()}{" "}
                      <span className="text-stone-400 font-normal text-sm">
                        {storeConfig.currency}
                      </span>
                    </p>
                  </div>
                  <OrderStatusSelect id={order.id} status={order.status} />
                </div>

                <ul className="text-sm text-stone-600 flex flex-col gap-1 border-t border-stone-100 pt-3">
                  {items.map((item, i) => (
                    <li key={i} className="flex justify-between">
                      <span>
                        {item.quantity}× {item.name}
                      </span>
                      <span className="text-stone-500">
                        {storeConfig.currencySymbol}
                        {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </li>
                  ))}
                </ul>

                {order.note && (
                  <p className="mt-3 text-xs text-stone-500 bg-stone-50 rounded-lg px-3 py-2">
                    {order.note}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
