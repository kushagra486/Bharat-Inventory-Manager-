-- Delivery Partner app: schema + RLS.
-- Additive only -- does not touch any existing table, column, or policy.
-- Safe to re-run: every statement either uses IF NOT EXISTS or drops its own
-- policy first.

-- 1. Delivery partners (a marketplace-wide fleet, not scoped to one shop --
--    any partner can pick up a ready order from any shop, like a real
--    gig-delivery fleet).
create table if not exists delivery_partners (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  vehicle_type text not null default 'bike',
  is_online boolean not null default false,
  created_at timestamptz not null default now()
);

alter table delivery_partners enable row level security;

drop policy if exists "Delivery partners are visible to any authenticated user" on delivery_partners;
create policy "Delivery partners are visible to any authenticated user"
  on delivery_partners for select
  to authenticated
  using (true);

drop policy if exists "A partner can insert their own profile" on delivery_partners;
create policy "A partner can insert their own profile"
  on delivery_partners for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "A partner can update their own profile" on delivery_partners;
create policy "A partner can update their own profile"
  on delivery_partners for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 2. Link orders to the partner delivering them.
alter table sales_orders
  add column if not exists delivery_partner_id uuid references delivery_partners(id);

-- 3. RLS: a partner can see (a) orders already assigned to them and
--    (b) unclaimed orders that are ready for pickup ("packed") across every
--    shop -- this is what powers the marketplace-wide "available deliveries"
--    feed. They can claim an unclaimed order (set delivery_partner_id to
--    themselves) or update one they already own; the WITH CHECK keeps them
--    from ever reassigning an order to someone else.
drop policy if exists "Delivery partners can view assignable and own orders" on sales_orders;
create policy "Delivery partners can view assignable and own orders"
  on sales_orders for select
  to authenticated
  using (
    delivery_partner_id = auth.uid()
    or (delivery_partner_id is null and delivery_status = 'packed')
  );

drop policy if exists "Delivery partners can claim or update their own orders" on sales_orders;
create policy "Delivery partners can claim or update their own orders"
  on sales_orders for update
  to authenticated
  using (
    delivery_partner_id = auth.uid()
    or (delivery_partner_id is null and delivery_status = 'packed')
  )
  with check (delivery_partner_id = auth.uid());

-- 4. A partner needs to see the product list for an order they can view --
--    sales_order_items has its own RLS, separate from sales_orders', so this
--    is required even though (3) above already covers the order row itself.
drop policy if exists "Delivery partners can view items for assignable and own orders" on sales_order_items;
create policy "Delivery partners can view items for assignable and own orders"
  on sales_order_items for select
  to authenticated
  using (
    exists (
      select 1 from sales_orders so
      where so.id = sales_order_items.order_id
        and (
          so.delivery_partner_id = auth.uid()
          or (so.delivery_partner_id is null and so.delivery_status = 'packed')
        )
    )
  );

-- 5. Realtime: partners need live updates when new "packed" orders appear
--    or when their claimed order changes. sales_orders should already be in
--    the realtime publication from Roadmap #10; only add it if it isn't.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and tablename = 'sales_orders'
  ) then
    alter publication supabase_realtime add table sales_orders;
  end if;
end $$;
