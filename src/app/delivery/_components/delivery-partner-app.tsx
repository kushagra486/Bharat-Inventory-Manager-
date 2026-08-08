"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { updateDeliveryStatus } from "@/app/dashboard/orders/actions";
import { claimOrder, toggleOnline } from "@/app/delivery/actions";
import { PartnerAuthOverlay } from "@/app/delivery/_components/partner-auth-overlay";
import { CompleteProfileScreen } from "@/app/delivery/_components/complete-profile-screen";
import { DeliveryBottomNav } from "@/app/delivery/_components/delivery-bottom-nav";
import { DeliveryHomeScreen } from "@/app/delivery/_components/home-screen";
import { AvailableScreen } from "@/app/delivery/_components/available-screen";
import { DeliveriesScreen } from "@/app/delivery/_components/deliveries-screen";
import { ProfileScreen } from "@/app/delivery/_components/profile-screen";
import type { DeliveryOrderVM, DeliveryScreen, PartnerVM } from "@/app/delivery/_components/types";

export function DeliveryPartnerApp() {
  const supabase = useMemo(() => createClient(), []);
  const [session, setSession] = useState<Session | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [showAuthOverlay, setShowAuthOverlay] = useState(false);
  const [screen, setScreen] = useState<DeliveryScreen>("home");
  const [partner, setPartner] = useState<PartnerVM | null>(null);
  const [orders, setOrders] = useState<DeliveryOrderVM[]>([]);
  const ordersRef = useRef(orders);
  useEffect(() => {
    ordersRef.current = orders;
  }, [orders]);
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [isTogglingOnline, setIsTogglingOnline] = useState(false);
  const [partnerChecked, setPartnerChecked] = useState(false);
  const [isCreatingProfile, setIsCreatingProfile] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthChecked(true);
      setShowAuthOverlay(!data.session);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, sess) => {
      setSession(sess);
      if (sess) setShowAuthOverlay(false);
    });
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  const fetchPartner = useCallback(async (): Promise<PartnerVM | null> => {
    if (!session) return null;
    const { data } = await supabase.from("delivery_partners").select("*").eq("id", session.user.id).maybeSingle();
    if (!data) return null;
    return {
      id: data.id,
      fullName: data.full_name,
      phone: data.phone,
      vehicleType: data.vehicle_type,
      isOnline: data.is_online,
    };
  }, [session, supabase]);

  const fetchOrders = useCallback(async (): Promise<DeliveryOrderVM[]> => {
    if (!session) return [];
    const [ordersRes, profilesRes] = await Promise.all([
      supabase
        .from("sales_orders")
        .select(
          "id, order_number, total, created_at, user_id, delivery_status, delivery_partner_id, payment_method, customers(name, phone, address), sales_order_items(product_name, quantity, unit_price)",
        )
        .or(`delivery_partner_id.eq.${session.user.id},and(delivery_partner_id.is.null,delivery_status.eq.packed)`)
        .order("created_at", { ascending: false }),
      supabase.from("user_profiles").select("id, business_name, full_name, business_address"),
    ]);

    const shopById = new Map(
      (profilesRes.data ?? []).map((p) => [
        p.id,
        { name: p.business_name || p.full_name || "Local shop", address: p.business_address },
      ]),
    );

    return (ordersRes.data ?? []).map((o) => ({
      id: o.id,
      orderNumber: o.order_number,
      total: Number(o.total),
      createdAt: o.created_at,
      deliveryStatus: o.delivery_status,
      paymentMethod: o.payment_method,
      isMine: o.delivery_partner_id === session.user.id,
      shopName: shopById.get(o.user_id)?.name ?? "Local shop",
      shopAddress: shopById.get(o.user_id)?.address ?? null,
      customerName: o.customers?.name ?? "Customer",
      customerPhone: o.customers?.phone ?? null,
      customerAddress: o.customers?.address ?? null,
      items: (o.sales_order_items ?? []).map((i) => ({
        productName: i.product_name,
        quantity: i.quantity,
        unitPrice: Number(i.unit_price),
      })),
    }));
  }, [session, supabase]);

  const refreshAll = useCallback(async () => {
    try {
      const [p, o] = await Promise.all([fetchPartner(), fetchOrders()]);
      setPartner(p);
      setOrders(o);
    } catch (err) {
      // Signing up fires the session-change listener the instant auth
      // succeeds, which can race ahead of the overlay's own insert into
      // delivery_partners — so a transient failure here (or a still-missing
      // row) is expected right after signup, not fatal. Surface it instead
      // of leaving the UI hanging forever.
      toast.error(err instanceof Error ? err.message : "Couldn't load your account. Try refreshing.");
    } finally {
      setPartnerChecked(true);
    }
  }, [fetchPartner, fetchOrders]);

  useEffect(() => {
    Promise.resolve().then(() => {
      if (!session) {
        setPartner(null);
        setOrders([]);
        setPartnerChecked(false);
        return;
      }
      refreshAll();
    });
  }, [session, refreshAll]);

  // Realtime: a new packed order, another partner's claim, or a status
  // change on our own order should all update this app without a reload.
  useEffect(() => {
    if (!session) return;
    const channel = supabase
      .channel(`delivery-partner-${session.user.id}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "sales_orders" }, () => {
        refreshAll();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [session, supabase, refreshAll]);

  function handleToggleOnline(next: boolean) {
    if (!partner) return;
    setPartner({ ...partner, isOnline: next });
    setIsTogglingOnline(true);
    toggleOnline(next)
      .catch((err) => {
        setPartner((prev) => (prev ? { ...prev, isOnline: !next } : prev));
        toast.error(err instanceof Error ? err.message : "Couldn't update your status");
      })
      .finally(() => setIsTogglingOnline(false));
  }

  function handleClaim(orderId: string) {
    setClaimingId(orderId);
    claimOrder(orderId)
      .then(() => {
        toast.success("Order claimed — head to the shop to pick it up");
        setScreen("mine");
        refreshAll();
      })
      .catch((err) => {
        toast.error(err instanceof Error ? err.message : "Couldn't claim that order");
      })
      .finally(() => setClaimingId(null));
  }

  function handleMarkDelivered(orderId: string) {
    updateDeliveryStatus(orderId, "delivered")
      .then(() => {
        toast.success("Marked delivered — nice work");
        refreshAll();
      })
      .catch((err) => {
        toast.error(err instanceof Error ? err.message : "Couldn't update delivery status");
      });
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    setPartner(null);
    setOrders([]);
    setPartnerChecked(false);
    setScreen("home");
    toast.success("Signed out");
  }

  async function handleCreateProfile(fullName: string, phone: string, vehicleType: string) {
    if (!session) return;
    setIsCreatingProfile(true);
    try {
      const { error } = await supabase
        .from("delivery_partners")
        .insert({ id: session.user.id, full_name: fullName, phone: phone || null, vehicle_type: vehicleType });
      if (error) throw error;
      await refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't save your profile");
    } finally {
      setIsCreatingProfile(false);
    }
  }

  const available = orders.filter((o) => !o.isMine);
  const mine = orders.filter((o) => o.isMine);
  const activeMine = mine.filter((o) => o.deliveryStatus !== "delivered");
  const completedToday = mine.filter(
    (o) => o.deliveryStatus === "delivered" && new Date(o.createdAt).toDateString() === new Date().toDateString(),
  );
  const earningsToday = completedToday.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-card pb-24">
      {authChecked && !session && showAuthOverlay && (
        <PartnerAuthOverlay
          onAuthed={() => {
            setShowAuthOverlay(false);
            // The auth-state-change listener above already kicks off a
            // fetch the instant the session appears, which can race ahead
            // of this overlay's own delivery_partners insert and see
            // nothing yet. This one runs after that insert has resolved,
            // so it's the fetch that actually finds the new row.
            refreshAll();
          }}
        />
      )}

      {!session ? (
        <DeliveryHomeScreen
          partner={null}
          available={[]}
          active={[]}
          completedToday={0}
          earningsToday={0}
          onGoToAvailable={() => setShowAuthOverlay(true)}
        />
      ) : !partnerChecked ? (
        <div className="px-4 py-16 text-center text-sm text-muted-foreground">Setting up your account…</div>
      ) : !partner ? (
        <CompleteProfileScreen
          isSubmitting={isCreatingProfile}
          onSubmit={handleCreateProfile}
          onSignOut={handleSignOut}
        />
      ) : (
        <>
          {screen === "home" && (
            <DeliveryHomeScreen
              partner={partner}
              available={available}
              active={activeMine}
              completedToday={completedToday.length}
              earningsToday={earningsToday}
              onGoToAvailable={() => setScreen("available")}
            />
          )}
          {screen === "available" && (
            <AvailableScreen
              isOnline={partner.isOnline}
              orders={available}
              claimingId={claimingId}
              onClaim={handleClaim}
            />
          )}
          {screen === "mine" && <DeliveriesScreen orders={mine} onMarkDelivered={handleMarkDelivered} />}
          {screen === "profile" && (
            <ProfileScreen
              partner={partner}
              orders={mine}
              isTogglingOnline={isTogglingOnline}
              onToggleOnline={handleToggleOnline}
              onSignOut={handleSignOut}
            />
          )}

          <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10 mx-auto w-full max-w-[430px]">
            <div className="pointer-events-auto">
              <DeliveryBottomNav
                screen={screen}
                onNavigate={setScreen}
                availableCount={partner.isOnline ? available.length : 0}
                mineCount={activeMine.length}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
