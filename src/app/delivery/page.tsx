import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DeliveryApp } from "@/app/delivery/_components/delivery-app";
import type { DeliveryOrderVM } from "@/app/delivery/_components/types";

export default async function DeliveryHomePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/delivery/login");

  const { data: partner } = await supabase.from("delivery_partners").select("*").eq("id", user.id).maybeSingle();
  if (!partner) redirect("/delivery/signup");

  const [ordersRes, profilesRes] = await Promise.all([
    supabase
      .from("sales_orders")
      .select(
        "id, order_number, total, created_at, user_id, delivery_status, delivery_partner_id, customers(name, phone, address), sales_order_items(id)",
      )
      .or(`delivery_partner_id.eq.${user.id},and(delivery_partner_id.is.null,delivery_status.eq.packed)`)
      .order("created_at", { ascending: false }),
    supabase.from("user_profiles").select("id, business_name, full_name, business_address"),
  ]);

  const shopById = new Map(
    (profilesRes.data ?? []).map((p) => [
      p.id,
      { name: p.business_name || p.full_name || "Local shop", address: p.business_address },
    ]),
  );

  const orders: DeliveryOrderVM[] = (ordersRes.data ?? []).map((o) => ({
    id: o.id,
    orderNumber: o.order_number,
    total: Number(o.total),
    createdAt: o.created_at,
    deliveryStatus: o.delivery_status,
    isMine: o.delivery_partner_id === user.id,
    shopName: shopById.get(o.user_id)?.name ?? "Local shop",
    shopAddress: shopById.get(o.user_id)?.address ?? null,
    customerName: o.customers?.name ?? "Customer",
    customerPhone: o.customers?.phone ?? null,
    customerAddress: o.customers?.address ?? null,
    itemCount: o.sales_order_items?.length ?? 0,
  }));

  return (
    <DeliveryApp
      partner={{
        id: partner.id,
        fullName: partner.full_name,
        phone: partner.phone,
        vehicleType: partner.vehicle_type,
        isOnline: partner.is_online,
      }}
      orders={orders}
    />
  );
}
