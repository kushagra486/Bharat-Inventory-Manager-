"use client";

import { Bike, Package } from "lucide-react";
import { ItemList, OrderHeader, PaymentBadge, RouteLines } from "@/app/delivery/_components/order-card";
import type { DeliveryOrderVM } from "@/app/delivery/_components/types";

export function AvailableScreen({
  isOnline,
  orders,
  claimingId,
  onClaim,
}: {
  isOnline: boolean;
  orders: DeliveryOrderVM[];
  claimingId: string | null;
  onClaim: (orderId: string) => void;
}) {
  return (
    <div className="px-4 py-5">
      <h1 className="mb-4 text-2xl font-extrabold text-foreground">Available deliveries</h1>

      {!isOnline ? (
        <EmptyState
          icon={<Bike className="mx-auto mb-3 size-10 text-muted-foreground/60" />}
          title="You're offline"
          body="Go online from your Profile tab to see orders ready for pickup across every shop on the marketplace."
        />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={<Package className="mx-auto mb-3 size-10 text-muted-foreground/60" />}
          title="Nothing to pick up right now"
          body="New orders will show up here the moment a shop marks them packed."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {orders.map((order) => (
            <li key={order.id} className="rounded-2xl border border-border bg-card p-3.5">
              <OrderHeader order={order} />
              <PaymentBadge order={order} />
              <RouteLines order={order} />
              <ItemList order={order} />
              <button
                onClick={() => onClaim(order.id)}
                disabled={claimingId === order.id}
                className="mt-3 w-full rounded-[11px] bg-primary py-2.5 text-xs font-extrabold text-primary-foreground disabled:opacity-60"
              >
                {claimingId === order.id ? "Claiming…" : "Claim this delivery"}
              </button>
            </li>
          ))}
        </ul>
      )}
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
