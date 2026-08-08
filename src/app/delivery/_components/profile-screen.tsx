"use client";

import { CircleUserRound, LogOut } from "lucide-react";
import type { DeliveryOrderVM, PartnerVM } from "@/app/delivery/_components/types";

export function ProfileScreen({
  partner,
  orders,
  isTogglingOnline,
  onToggleOnline,
  onSignOut,
}: {
  partner: PartnerVM;
  orders: DeliveryOrderVM[];
  isTogglingOnline: boolean;
  onToggleOnline: (next: boolean) => void;
  onSignOut: () => void;
}) {
  const delivered = orders.filter((o) => o.deliveryStatus === "delivered");
  const totalEarnedValue = delivered.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="px-4 py-5">
      <h1 className="mb-4 text-2xl font-extrabold text-foreground">Profile</h1>

      <div className="rounded-[23px] bg-gradient-to-br from-[#273eaf] to-[#6b45d9] p-5 text-white">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] font-extrabold tracking-wide uppercase opacity-80 capitalize">
              {partner.vehicleType} partner
            </div>
            <div className="my-1.5 text-xl font-extrabold">{partner.fullName}</div>
            {partner.phone && <div className="text-xs opacity-85">{partner.phone}</div>}
          </div>
          <CircleUserRound className="size-9 opacity-70" />
        </div>
        <div className="mt-4.5 grid grid-cols-2 border-t border-white/25 pt-3.5">
          <div>
            <b className="block text-[15px]">{delivered.length}</b>
            <span className="text-[10px] opacity-80">Deliveries completed</span>
          </div>
          <div>
            <b className="block text-[15px]">₹{totalEarnedValue.toFixed(0)}</b>
            <span className="text-[10px] opacity-80">Total order value delivered</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onToggleOnline(!partner.isOnline)}
        disabled={isTogglingOnline}
        className={`mt-4 flex w-full items-center justify-between rounded-[16px] px-4 py-3.5 text-sm font-extrabold transition-colors disabled:opacity-60 ${
          partner.isOnline ? "bg-[#e5f9f1] text-[#07845e]" : "bg-muted text-muted-foreground"
        }`}
      >
        <span className="flex items-center gap-2">
          <span className={`size-2.5 rounded-full ${partner.isOnline ? "bg-[#07845e]" : "bg-muted-foreground/50"}`} />
          {partner.isOnline ? "Online — visible for new deliveries" : "Offline"}
        </span>
        <span className="text-xs underline underline-offset-2">
          {partner.isOnline ? "Go offline" : "Go online"}
        </span>
      </button>

      <button
        onClick={onSignOut}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-[13px] bg-muted py-3 text-xs font-extrabold text-foreground"
      >
        <LogOut className="size-3.5" />
        Sign out
      </button>
    </div>
  );
}
