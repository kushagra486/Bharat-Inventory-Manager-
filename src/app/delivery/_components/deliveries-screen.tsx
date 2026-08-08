"use client";

import { Package } from "lucide-react";
import { DeliveryLocationButton } from "@/app/dashboard/orders/delivery-location-button";
import { ItemList, OrderHeader, PaymentBadge, RouteLines } from "@/app/delivery/_components/order-card";
import type { DeliveryOrderVM } from "@/app/delivery/_components/types";

export function DeliveriesScreen({
  orders,
  onMarkDelivered,
}: {
  orders: DeliveryOrderVM[];
  onMarkDelivered: (orderId: string) => void;
}) {
  const active = orders.filter((o) => o.deliveryStatus !== "delivered");
  const completed = orders.filter((o) => o.deliveryStatus === "delivered");

  return (
    <div className="px-4 py-5">
      <h1 className="mb-4 text-2xl font-extrabold text-foreground">My deliveries</h1>

      {orders.length === 0 ? (
        <div className="mt-16 text-center text-muted-foreground">
          <Package className="mx-auto mb-3 size-10 text-muted-foreground/60" />
          <h2 className="mb-1.5 text-base font-bold text-foreground">No deliveries yet</h2>
          <p className="mx-auto max-w-[260px] text-xs leading-relaxed">
            Claim one from the Available tab to get started.
          </p>
        </div>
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
                    <PaymentBadge order={order} />
                    <RouteLines order={order} />
                    <ItemList order={order} />
                    <div className="mt-3 flex items-center gap-2">
                      <DeliveryLocationButton orderId={order.id} />
                      <button
                        onClick={() => onMarkDelivered(order.id)}
                        className="flex-1 rounded-[11px] bg-primary py-2.5 text-xs font-extrabold text-primary-foreground"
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
                    <span className="truncate px-2 text-muted-foreground">{order.shopName}</span>
                    <span className="font-mono text-foreground">₹{order.total.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
