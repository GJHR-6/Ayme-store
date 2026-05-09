"use client";

import { useTransition } from "react";
import { deleteProduct } from "./actions";

export default function DeleteButton({ id, name }: { id: string; name: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!confirm(`¿Eliminar "${name}"? Esta acción no se puede deshacer.`))
      return;
    startTransition(() => deleteProduct(id));
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-stone-400 hover:text-red-500 transition-colors text-sm disabled:opacity-50"
    >
      {isPending ? "…" : "Eliminar"}
    </button>
  );
}
