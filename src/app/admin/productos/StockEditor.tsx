"use client";

import { useState, useTransition } from "react";
import { updateStock } from "./actions";

export default function StockEditor({
  id,
  stock,
}: {
  id: string;
  stock: number;
}) {
  const [value, setValue] = useState(stock);
  const [isPending, startTransition] = useTransition();

  const save = (newVal: number) => {
    if (newVal === stock) return;
    startTransition(() => updateStock(id, newVal));
  };

  return (
    <input
      type="number"
      min={0}
      value={value}
      disabled={isPending}
      onChange={(e) => setValue(Number(e.target.value))}
      onBlur={(e) => save(Number(e.target.value))}
      onKeyDown={(e) => {
        if (e.key === "Enter") (e.target as HTMLInputElement).blur();
      }}
      className={`w-16 text-center border rounded-lg px-2 py-1 text-sm font-semibold transition-colors focus:outline-none focus:border-gold-400 ${
        value <= 3 && value > 0
          ? "border-amber-300 text-amber-700 bg-amber-50"
          : value === 0
          ? "border-red-300 text-red-600 bg-red-50"
          : "border-stone-200 text-stone-700 bg-white"
      } disabled:opacity-50`}
    />
  );
}
