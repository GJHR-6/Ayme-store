-- ============================================================
-- AYME STORE — Schema completo
-- Ejecutar en Supabase → SQL Editor → New query
-- ============================================================

-- CATEGORÍAS
create table if not exists categories (
  id         text primary key,           -- slug: "joyeria", "lociones"
  label      text not null,              -- display: "Joyería"
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- PRODUCTOS
create table if not exists products (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text not null default '',
  price       numeric(10,2) not null,
  category    text not null references categories(id),
  emoji       text not null default '🛍️',
  image_url   text,
  available   boolean not null default true,
  stock       integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- PEDIDOS (registro de WhatsApp)
create table if not exists orders (
  id         uuid primary key default gen_random_uuid(),
  items      jsonb not null,             -- snapshot del carrito
  total      numeric(10,2) not null,
  status     text not null default 'received'
               check (status in ('received','processing','delivered','cancelled')),
  note       text,
  created_at timestamptz not null default now()
);

-- CONFIG DE TIENDA (banner, anuncios, etc.)
create table if not exists store_config (
  key        text primary key,
  value      text,
  updated_at timestamptz not null default now()
);

-- Trigger para updated_at en products
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger products_updated_at
  before update on products
  for each row execute function update_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table categories   enable row level security;
alter table products     enable row level security;
alter table orders       enable row level security;
alter table store_config enable row level security;

-- Lectura pública (tienda visible para todos)
create policy "public read categories"   on categories   for select using (true);
create policy "public read products"     on products     for select using (true);
create policy "public read store_config" on store_config for select using (true);

-- Escritura solo para admins autenticados
create policy "admin all categories"   on categories   for all using (auth.role() = 'authenticated');
create policy "admin all products"     on products     for all using (auth.role() = 'authenticated');
create policy "admin all orders"       on orders       for all using (auth.role() = 'authenticated');
create policy "admin all store_config" on store_config for all using (auth.role() = 'authenticated');

-- Pedidos: insertar desde público (cuando cliente envía WhatsApp)
create policy "public insert orders" on orders for insert with check (true);

-- ============================================================
-- DATOS INICIALES
-- ============================================================

insert into categories (id, label, sort_order) values
  ('joyeria',   'Joyería',              1),
  ('lociones',  'Lociones & Perfumes',  2),
  ('sets',      'Sets y Regalos',       3),
  ('accesorios','Accesorios',           4)
on conflict (id) do nothing;

insert into products (id, name, description, price, category, emoji, image_url, available, stock) values
  ('11111111-0000-0000-0000-000000000001', 'Aretes Dorados Luna',  'Aretes en forma de luna creciente bañados en oro de 18k. Delicados y elegantes para cualquier ocasión.', 350, 'joyeria',  '🌙', null, true,  10),
  ('11111111-0000-0000-0000-000000000002', 'Collar Estrella',      'Cadena fina con dije de estrella bañado en oro. Perfecto para el uso diario o una noche especial.',       480, 'joyeria',  '⭐', null, true,   8),
  ('11111111-0000-0000-0000-000000000003', 'Pulsera Tejida Oro',   'Pulsera con tejido artesanal y detalles bañados en oro. Ajustable, cómoda y elegante.',                   290, 'joyeria',  '✨', null, true,  15),
  ('11111111-0000-0000-0000-000000000004', 'Anillo Minimalista',   'Anillo delgado bañado en oro. Diseño minimalista que se adapta a cualquier estilo.',                      200, 'joyeria',  '💍', null, false,  0),
  ('11111111-0000-0000-0000-000000000005', 'Loción Noche Dorada',  'Perfume de larga duración con notas de vainilla, ámbar y sándalo. Intenso y sofisticado. 50ml.',          650, 'lociones', '🌸', null, true,   6),
  ('11111111-0000-0000-0000-000000000006', 'Perfume Floral Gold',  'Fragancia floral con base de almizcle y toques cítricos. Elegante, fresco y duradero. 30ml.',             550, 'lociones', '🌺', null, true,   7),
  ('11111111-0000-0000-0000-000000000007', 'Crema Luminosa',       'Crema hidratante con partículas doradas. Deja la piel suave, nutrida y con brillo natural. 200ml.',       420, 'lociones', '💫', null, true,  12),
  ('11111111-0000-0000-0000-000000000008', 'Set Aretes + Collar',  'Conjunto coordinado de aretes de aro y collar con dije. Bañados en oro de 18k. Ideal como regalo.',       780, 'sets',     '💛', null, true,   4)
on conflict (id) do nothing;

insert into store_config (key, value) values
  ('banner_enabled', 'false'),
  ('banner_text',    '')
on conflict (key) do nothing;
