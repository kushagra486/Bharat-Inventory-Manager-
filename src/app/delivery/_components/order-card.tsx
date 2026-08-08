"use client";

import { Banknote, CheckCircle2, MapPin, Phone, Store } from "lucide-react";
import type { DeliveryOrderVM } from "@/app/delivery/_components/types";

export function OrderHeader({ order }: { order: DeliveryOrderVM }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col">
        <span className="text-xs font-extrabold text-foreground">{order.orderNumber}</span>
        <span className="text-[11px] text-muted-foreground">{new Date(order.createdAt).toLocaleTimeString()}</span>
      </div>
      <span className="font-mono text-sm font-extrabold text-foreground">₹{order.total.toFixed(2)}</span>
    </div>
  );
}

export function PaymentBadge({ order }: { order: DeliveryOrderVM }) {
  const isCod = order.paymentMethod === "cod";
  return (
    <div
      className={`mt-2 flex items-center gap-1.5 rounded-[9px] px-2.5 py-1.5 text-[11px] font-bold ${
        isCod ? "bg-[#fff3e4] text-[#b3651a]" : "bg-[#e5f9f1] text-[#07845e]"
      }`}
    >
      {isCod ? <Banknote className="size-3.5 shrink-0" /> : <CheckCircle2 className="size-3.5 shrink-0" />}
      {isCod ? `Collect ₹${order.total.toFixed(2)} cash on delivery` : `Already paid online · ${order.paymentMethod.toUpperCase()}`}
    </div>
  );
}

export function ItemList({ order }: { order: DeliveryOrderVM }) {
  return (
    <ul className="mt-2.5 flex flex-col gap-1 border-t border-border pt-2.5">
      {order.items.map((item, i) => (
        <li key={i} className="flex justify-between text-[11px] text-muted-foreground">
          <span>
            {item.quantity} × {item.productName}
          </span>
          <span className="font-mono">₹{(item.quantity * item.unitPrice).toFixed(2)}</span>
        </li>
      ))}
    </ul>
  );
}

export function RouteLines({ order }: { order: DeliveryOrderVM }) {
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
