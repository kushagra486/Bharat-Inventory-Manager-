"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function toggleOnline(isOnline: boolean) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase.from("delivery_partners").update({ is_online: isOnline }).eq("id", user.id);
  if (error) throw new Error(error.message);

  revalidatePath("/delivery");
}

export async function claimOrder(orderId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  // The .is("delivery_partner_id", null) guard, backed by the same condition
  // in the RLS policy, is what turns two partners tapping the same order at
  // the same moment into "first one wins, second gets a no-op" instead of a
  // race that reassigns it back and forth.
  const { error, data } = await supabase
    .from("sales_orders")
    .update({ delivery_partner_id: user.id, delivery_status: "out_for_delivery" })
    .eq("id", orderId)
    .is("delivery_partner_id", null)
    .select("id");
  if (error) throw new Error(error.message);
  if (!data || data.length === 0) {
    throw new Error("Someone else already picked this one up.");
  }

  revalidatePath("/delivery");
}
