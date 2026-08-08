"use client";

import { useState } from "react";
import { Bike } from "lucide-react";

const VEHICLE_TYPES = ["bike", "scooter", "bicycle", "on foot", "car"];

// Reached when a session exists but no delivery_partners row does yet —
// either signup's insert hasn't landed by the time this app first checks
// (a race the parent now also guards against by refetching right after the
// auth overlay closes), or this is an existing account signing in for the
// first time as a partner. Either way, this screen finishes the job instead
// of leaving the app stuck on a spinner with no way forward.
export function CompleteProfileScreen({
  isSubmitting,
  onSubmit,
  onSignOut,
}: {
  isSubmitting: boolean;
  onSubmit: (fullName: string, phone: string, vehicleType: string) => void;
  onSignOut: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicleType, setVehicleType] = useState("bike");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onSubmit(name.trim(), phone.trim(), vehicleType);
  }

  return (
    <div className="px-4 py-10">
      <div className="mb-5 flex items-center gap-2.5 text-[15px] font-extrabold text-primary">
        <span className="grid size-[35px] place-items-center rounded-[13px] bg-gradient-to-br from-[#623de6] to-[#3169f3] text-white">
          <Bike className="size-4" />
        </span>
        One more step
      </div>
      <h1 className="mb-1.5 text-xl font-extrabold text-foreground">Finish setting up your partner profile</h1>
      <p className="mb-5 text-xs leading-relaxed text-muted-foreground">
        You&apos;re signed in, but we couldn&apos;t find your delivery partner details. Fill these in to continue.
      </p>

      <form onSubmit={handleSubmit} className="grid gap-2.5">
        <input
          type="text"
          placeholder="Your name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-border px-3.5 py-3 text-[13px] text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-primary/10"
        />
        <input
          type="tel"
          placeholder="Phone number"
          autoComplete="tel"
          inputMode="numeric"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-xl border border-border px-3.5 py-3 text-[13px] text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-primary/10"
        />
        <select
          value={vehicleType}
          onChange={(e) => setVehicleType(e.target.value)}
          className="w-full rounded-xl border border-border px-3.5 py-3 text-[13px] text-foreground capitalize outline-none focus:border-primary focus:ring-3 focus:ring-primary/10"
        >
          {VEHICLE_TYPES.map((v) => (
            <option key={v} value={v} className="capitalize">
              {v}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1.5 w-full rounded-[13px] bg-gradient-to-r from-[#365cf3] to-[#663ee4] py-3.5 text-[13px] font-extrabold text-white disabled:opacity-60"
        >
          {isSubmitting ? "Saving…" : "Save and continue"}
        </button>
      </form>

      <button
        onClick={onSignOut}
        className="mt-4 w-full text-center text-xs text-muted-foreground underline underline-offset-2"
      >
        Not you? Sign out
      </button>
    </div>
  );
}
