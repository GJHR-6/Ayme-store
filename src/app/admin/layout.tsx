import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { logout } from "@/app/actions/auth";
import { storeConfig } from "@/config/store";
import { redirect } from "next/navigation";

const navLinks = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/productos", label: "Productos", icon: "📦" },
  { href: "/admin/pedidos", label: "Pedidos", icon: "📋" },
  { href: "/admin/config", label: "Configuración", icon: "⚙️" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <div className="min-h-screen bg-stone-100 flex">
      {/* Sidebar */}
      <aside className="w-60 bg-stone-950 flex flex-col shrink-0">
        <div className="px-6 py-6 border-b border-stone-800">
          <p className="text-gold-400 text-[10px] font-semibold tracking-[0.25em] uppercase mb-1">
            Admin
          </p>
          <p
            className="text-gold-200 font-bold text-lg"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {storeConfig.name}
          </p>
        </div>

        <nav className="flex-1 py-4 px-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 transition-colors text-sm font-medium"
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-stone-800">
          <p className="text-stone-500 text-xs truncate mb-3 px-1">
            {user.email}
          </p>
          <form action={logout}>
            <button
              type="submit"
              className="w-full text-left px-3 py-2 rounded-xl text-stone-400 hover:text-red-400 hover:bg-stone-800 transition-colors text-sm"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
