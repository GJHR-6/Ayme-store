"use client";

import { useTransition } from "react";
import { updateOrderStatus } from "../productos/actions";

const options = [
  { value: "received", label: "Recibido" },
  { value: "processing", label: "En proceso" },
  { value: "delivered", label: "Entregado" },
  { value: "cancelled", label: "Cancelado" },
];

const colors: Record<string, string> = {
  received: "bg-blue-100 text-blue-700 border-blue-200",
  processing: "bg-amber-100 text-amber-700 border-amber-200",
  delivered: "bg-green-100 text-green-700 border-green-200",
  cancelled: "bg-red-100 text-red-600 border-red-200",
};

export default function OrderStatusSelect({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      value={status}
      disabled={isPending}
      onChange={(e) =>
        startTransition(() => updateOrderStatus(id, e.target.value))
      }
      className={`text-xs font-semibold border rounded-full px-3 py-1 focus:outline-none cursor-pointer transition-colors disabled:opacity-50 ${
        colors[status] ?? "bg-stone-100 text-stone-600 border-stone-200"
      }`}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
