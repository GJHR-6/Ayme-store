import ConfigForm from "./ConfigForm";
import { createClient } from "@/utils/supabase/server";

export default async function ConfigPage() {
  const supabase = await createClient();
  const { data: configs } = await supabase
    .from("store_config")
    .select("key, value");

  const get = (key: string) => configs?.find((c) => c.key === key)?.value ?? "";

  return (
    <div>
      <h1
        className="text-3xl font-bold text-stone-900 mb-2"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Configuración
      </h1>
      <p className="text-stone-500 text-sm mb-8">
        Ajustes visibles en la tienda pública.
      </p>
      <ConfigForm
        bannerEnabled={get("banner_enabled") === "true"}
        bannerText={get("banner_text")}
      />
    </div>
  );
}
