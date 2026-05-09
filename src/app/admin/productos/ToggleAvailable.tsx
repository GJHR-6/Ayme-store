"use client";

import { useTransition } from "react";
import { toggleAvailable } from "./actions";

export default function ToggleAvailable({
  id,
  available,
}: {
  id: string;
  available: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      disabled={isPending}
      onClick={() =>
        startTransition(() => toggleAvailable(id, !available))
      }
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors disabled:opacity-50 ${
        available ? "bg-green-500" : "bg-stone-300"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
          available ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}
