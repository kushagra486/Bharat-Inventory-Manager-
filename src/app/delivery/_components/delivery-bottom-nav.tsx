"use client";

import { Home, PackageSearch, Truck, CircleUserRound } from "lucide-react";
import type { DeliveryScreen } from "@/app/delivery/_components/types";

const NAV_ITEMS: { id: DeliveryScreen; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "available", label: "Available", icon: PackageSearch },
  { id: "mine", label: "Deliveries", icon: Truck },
  { id: "profile", label: "Profile", icon: CircleUserRound },
];

export function DeliveryBottomNav({
  screen,
  onNavigate,
  availableCount,
  mineCount,
}: {
  screen: DeliveryScreen;
  onNavigate: (s: DeliveryScreen) => void;
  availableCount: number;
  mineCount: number;
}) {
  const badgeFor = (id: DeliveryScreen) =>
    id === "available" ? availableCount : id === "mine" ? mineCount : 0;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 mx-auto flex h-[77px] w-full max-w-[430px] items-center justify-around border-t border-border bg-card/96 backdrop-blur-lg">
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const badge = badgeFor(id);
        return (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={`relative flex min-w-12 flex-col items-center gap-1 text-[10px] font-bold ${
              screen === id ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <span className="relative">
              <Icon className="size-5" />
              {badge > 0 && (
                <span className="absolute -top-2 -right-2 rounded-full bg-[#ff7a25] px-1.5 py-0.5 text-[9px] leading-none font-bold text-white">
                  {badge}
                </span>
              )}
            </span>
            {label}
          </button>
        );
      })}
    </nav>
  );
}
