"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Bike, LogOut, MapPin, Package, Phone, Store } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { signOut } from "@/app/auth-actions";
import { updateDeliveryStatus } from "@/app/dashboard/orders/actions";
import { DeliveryLocationButton } from "@/app/dashboard/orders/delivery-location-button";
import { claimOrder, toggleOnline } from "@/app/delivery/actions";
import type { DeliveryOrderVM, PartnerVM } from "@/app/delivery/_components/types";

type Tab = "available" | "mine";

export function DeliveryApp({ partner, orders }: { partner: PartnerVM; orders: DeliveryOrderVM[] }) {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [tab, setTab] = useState<Tab>("available");
  const [isOnline, setIsOnline] = useState(partner.isOnline);
  const [isPending, startTransition] = useTransition();
  const [claimingId, setClaimingId] = useState<string | null>(null);

  // Realtime: refresh whenever any order is inserted or changes, so a newly
  // packed order shows up in "Available" and a claim by another partner
  // disappears from this partner's list without a manual reload.
  useEffect(() => {
    const channel = supabase
      .channel("delivery-partner-orders")
      .on("postgres_changes", { event: "*", schema: "public", table: "sales_orders" }, () => {
        router.refresh();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, router]);

  const available = orders.filter((o) => !o.isMine);
  const mine = orders.filter((o) => o.isMine);
  const active = mine.filter((o) => o.deliveryStatus !== "delivered");
  const completed = mine.filter((o) => o.deliveryStatus === "delivered");

  function handleToggleOnline(next: boolean) {
    setIsOnline(next);
    startTransition(async () => {
      try {
        await toggleOnline(next);
      } catch (err) {
        setIsOnline(!next);
        toast.error(err instanceof Error ? err.message : "Couldn't update your status");
      }
    });
  }

  function handleClaim(orderId: string) {
    setClaimingId(orderId);
    startTransition(async () => {
      try {
        await claimOrder(orderId);
        toast.success("Order claimed — head to the shop to pick it up");
        setTab("mine");
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Couldn't claim that order");
      } finally {
        setClaimingId(null);
      }
    });
  }

  function handleMarkDelivered(orderId: string) {
    startTransition(async () => {
      try {
        await updateDeliveryStatus(orderId, "delivered");
        toast.success("Marked delivered — nice work");
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Couldn't update delivery status");
      }
    });
  }

  return (
    <div className="mx-auto min-h-svh max-w-[480px] bg-background pb-8">
      <header className="sticky top-0 z-10 border-b border-border bg-card px-4 py-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-[12px] bg-gradient-to-br from-[#623de6] to-[#3169f3] text-white">
              <Bike className="size-4.5" />
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-foreground">{partner.fullName}</span>
              <span className="text-[11px] text-muted-foreground capitalize">{partner.vehicleType} · Partner</span>
            </div>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              aria-label="Sign out"
              className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted"
            >
              <LogOut className="size-4" />
            </button>
          </form>
        </div>

        <button
          type="button"
          onClick={() => handleToggleOnline(!isOnline)}
          disabled={isPending}
          className={`mt-3 flex w-full items-center justify-between rounded-[13px] px-3.5 py-2.5 text-xs font-extrabold transition-colors ${
            isOnline ? "bg-[#e5f9f1] text-[#07845e]" : "bg-muted text-muted-foreground"
          }`}
        >
          <span className="flex items-center gap-2">
            <span className={`size-2 rounded-full ${isOnline ? "bg-[#07845e]" : "bg-muted-foreground/50"}`} />
            {isOnline ? "Online — visible for new deliveries" : "Offline"}
          </span>
          <span className="underline underline-offset-2">{isOnline ? "Go offline" : "Go online"}</span>
        </button>
      </header>

      <nav className="flex gap-1.5 px-4 pt-3.5">
        <button
          onClick={() => setTab("available")}
          className={`flex-1 rounded-[11px] py-2.5 text-xs font-extrabold ${
            tab === "available" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          }`}
        >
          Available ({available.length})
        </button>
        <button
          onClick={() => setTab("mine")}
          className={`flex-1 rounded-[11px] py-2.5 text-xs font-extrabold ${
            tab === "mine" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          }`}
        >
          My Deliveries ({active.length})
        </button>
      </nav>

      <main className="px-4 py-4">
        {tab === "available" ? (
          !isOnline ? (
            <EmptyState
              icon={<Bike className="mx-auto mb-3 size-10 text-muted-foreground/60" />}
              title="You're offline"
              body="Go online to see orders ready for pickup across every shop on the marketplace."
            />
          ) : available.length === 0 ? (
            <EmptyState
              icon={<Package className="mx-auto mb-3 size-10 text-muted-foreground/60" />}
              title="Nothing to pick up right now"
              body="New orders will show up here the moment a shop marks them packed."
            />
          ) : (
            <ul className="flex flex-col gap-3">
              {available.map((order) => (
                <li key={order.id} className="rounded-2xl border border-border bg-card p-3.5">
                  <OrderHeader order={order} />
                  <RouteLines order={order} />
                  <button
                    onClick={() => handleClaim(order.id)}
                    disabled={isPending && claimingId === order.id}
                    className="mt-3 w-full rounded-[11px] bg-primary py-2.5 text-xs font-extrabold text-primary-foreground disabled:opacity-60"
                  >
                    {claimingId === order.id ? "Claiming…" : "Claim this delivery"}
                  </button>
                </li>
              ))}
            </ul>
          )
        ) : mine.length === 0 ? (
          <EmptyState
            icon={<Package className="mx-auto mb-3 size-10 text-muted-foreground/60" />}
            title="No deliveries yet"
            body="Claim one from the Available tab to get started."
          />
        ) : (
          <div className="flex flex-col gap-5">
            {active.length > 0 && (
              <div>
                <h2 className="mb-2 text-xs font-extrabold tracking-wide text-muted-foreground uppercase">
                  In progress
                </h2>
                <ul className="flex flex-col gap-3">
                  {active.map((order) => (
                    <li key={order.id} className="rounded-2xl border border-border bg-card p-3.5">
                      <OrderHeader order={order} />
                      <RouteLines order={order} />
                      <div className="mt-3 flex items-center gap-2">
                        <DeliveryLocationButton orderId={order.id} />
                        <button
                          onClick={() => handleMarkDelivered(order.id)}
                          disabled={isPending}
                          className="flex-1 rounded-[11px] bg-primary py-2.5 text-xs font-extrabold text-primary-foreground disabled:opacity-60"
                        >
                          Mark delivered
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {completed.length > 0 && (
              <div>
                <h2 className="mb-2 text-xs font-extrabold tracking-wide text-muted-foreground uppercase">
                  Completed
                </h2>
                <ul className="flex flex-col gap-2">
                  {completed.map((order) => (
                    <li
                      key={order.id}
                      className="flex items-center justify-between rounded-[13px] bg-muted px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-bold text-foreground">{order.orderNumber}</span>
                      <span className="text-muted-foreground">{order.shopName}</span>
                      <span className="font-mono text-foreground">₹{order.total.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

function OrderHeader({ order }: { order: DeliveryOrderVM }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col">
        <span className="text-xs font-extrabold text-foreground">{order.orderNumber}</span>
        <span className="text-[11px] text-muted-foreground">
          {order.itemCount} item{order.itemCount === 1 ? "" : "s"} · {new Date(order.createdAt).toLocaleTimeString()}
        </span>
      </div>
      <span className="font-mono text-sm font-extrabold text-foreground">₹{order.total.toFixed(2)}</span>
    </div>
  );
}

function RouteLines({ order }: { order: DeliveryOrderVM }) {
  return (
    <div className="mt-2.5 flex flex-col gap-1.5 rounded-[11px] bg-muted/60 p-2.5 text-[11px]">
      <div className="flex items-start gap-1.5">
        <Store className="mt-0.5 size-3.5 shrink-0 text-primary" />
        <div>
          <div className="font-bold text-foreground">{order.shopName}</div>
          {order.shopAddress && <div className="text-muted-foreground">{order.shopAddress}</div>}
        </div>
      </div>
      <div className="flex items-start gap-1.5">
        <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#f34984]" />
        <div>
          <div className="font-bold text-foreground">{order.customerName}</div>
          {order.customerAddress && <div className="text-muted-foreground">{order.customerAddress}</div>}
          {order.customerPhone && (
            <a href={`tel:${order.customerPhone}`} className="mt-0.5 flex items-center gap-1 text-primary">
              <Phone className="size-3" />
              {order.customerPhone}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function EmptyState({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="mt-16 text-center text-muted-foreground">
      {icon}
      <h2 className="mb-1.5 text-base font-bold text-foreground">{title}</h2>
      <p className="mx-auto max-w-[260px] text-xs leading-relaxed">{body}</p>
    </div>
  );
}
