"use client";

import Image from "next/image";
import { Bike, IndianRupee, MapPin, PackageCheck, Zap } from "lucide-react";
import type { DeliveryOrderVM, PartnerVM } from "@/app/delivery/_components/types";

const STEPS = [
  { icon: Zap, title: "Go online", body: "Toggle online to start seeing ready orders from every shop nearby." },
  { icon: PackageCheck, title: "Claim & pick up", body: "Tap a delivery to claim it, then head to the shop to collect it." },
  { icon: MapPin, title: "Deliver & get paid", body: "Share your live location, hand it over, and mark it delivered." },
];

export function DeliveryHomeScreen({
  partner,
  available,
  active,
  completedToday,
  earningsToday,
  onGoToAvailable,
}: {
  partner: PartnerVM | null;
  available: DeliveryOrderVM[];
  active: DeliveryOrderVM[];
  completedToday: number;
  earningsToday: number;
  onGoToAvailable: () => void;
}) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <>
      <header className="relative overflow-hidden bg-[radial-gradient(circle_at_88%_12%,#91e5ff_0,transparent_26%),linear-gradient(134deg,#14399f,#3c4cdf_60%,#683fe7)] px-5 pt-6 pb-7 text-white">
        <div className="absolute -right-24 -bottom-24 size-[180px] rounded-full border-[28px] border-white/10" />
        <div className="relative mb-1 flex items-center gap-1.5 text-[11px] opacity-80">
          <Image
            src="/brand/bharat-door-droppers.png"
            alt="Bharat Door Droppers logo"
            width={16}
            height={16}
            className="size-4 rounded-[5px]"
          />
          BHARAT DOOR DROPPERS
        </div>
        <div className="relative mt-2 mb-5 text-[21px] font-extrabold">
          {greeting}
          {partner ? `, ${partner.fullName.split(" ")[0]}` : ""} 🛵
        </div>

        <div className="relative grid grid-cols-3 gap-2">
          <div className="rounded-[16px] bg-white/12 p-3 backdrop-blur">
            <PackageCheck className="mb-1 size-4 opacity-80" />
            <div className="text-lg font-extrabold">{completedToday}</div>
            <div className="text-[10px] opacity-80">Delivered today</div>
          </div>
          <div className="rounded-[16px] bg-white/12 p-3 backdrop-blur">
            <IndianRupee className="mb-1 size-4 opacity-80" />
            <div className="text-lg font-extrabold">₹{earningsToday.toFixed(0)}</div>
            <div className="text-[10px] opacity-80">Order value today</div>
          </div>
          <div className="rounded-[16px] bg-white/12 p-3 backdrop-blur">
            <Bike className="mb-1 size-4 opacity-80" />
            <div className="text-lg font-extrabold">{active.length}</div>
            <div className="text-[10px] opacity-80">In progress</div>
          </div>
        </div>
      </header>

      <main className="px-4 py-5">
        {partner?.isOnline && available.length > 0 && (
          <button
            onClick={onGoToAvailable}
            className="mb-5 flex w-full items-center justify-between rounded-2xl bg-[#e5f9f1] px-4 py-3.5 text-left"
          >
            <div>
              <div className="text-sm font-extrabold text-[#07845e]">
                {available.length} deliver{available.length === 1 ? "y" : "ies"} ready for pickup
              </div>
              <div className="text-[11px] text-[#07845e]/80">Tap to see them and claim one</div>
            </div>
            <span className="rounded-full bg-[#07845e] px-3 py-1.5 text-[11px] font-extrabold text-white">View</span>
          </button>
        )}

        {!partner?.isOnline && (
          <div className="mb-5 rounded-2xl border border-dashed border-primary/30 bg-[#f5f3ff] px-4 py-3.5 text-xs text-muted-foreground">
            You&apos;re offline right now — go online from your Profile tab to start seeing ready orders.
          </div>
        )}

        <h2 className="mb-3 text-base font-extrabold text-foreground">How it works</h2>
        <div className="flex flex-col gap-3">
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <div key={title} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-3.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-[12px] bg-gradient-to-br from-[#edf3ff] to-[#dae6ff] text-sm font-extrabold text-primary">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                  <Icon className="size-3.5 text-primary" />
                  {title}
                </div>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
