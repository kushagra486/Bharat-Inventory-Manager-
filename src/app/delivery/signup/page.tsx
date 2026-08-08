"use client";

import Link from "next/link";
import { Bike } from "lucide-react";
import { useActionState } from "react";
import { partnerSignUp, type AuthState } from "@/app/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const initialState: AuthState = {};

const VEHICLE_TYPES = ["bike", "scooter", "bicycle", "on foot", "car"];

export default function DeliveryPartnerSignupPage() {
  const [state, formAction, isPending] = useActionState(partnerSignUp, initialState);

  return (
    <div
      className="flex min-h-svh items-center justify-center p-4"
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 50% 0%, color-mix(in srgb, var(--primary) 12%, transparent) 0%, transparent 70%), var(--background)",
      }}
    >
      <Card className="w-full max-w-sm">
        <CardHeader>
          <div className="mb-2 flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Bike className="size-4" />
          </div>
          <CardTitle className="text-xl">Become a Delivery Partner</CardTitle>
          <CardDescription>
            Pick up ready orders from any shop on the marketplace and get paid per delivery.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input id="fullName" name="fullName" type="text" required autoComplete="name" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="numeric" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="vehicleType">Vehicle</Label>
              <select
                id="vehicleType"
                name="vehicleType"
                defaultValue="bike"
                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm capitalize shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {VEHICLE_TYPES.map((v) => (
                  <option key={v} value={v} className="capitalize">
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required autoComplete="email" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                minLength={6}
                required
                autoComplete="new-password"
              />
            </div>
            {state.error && <p className="text-sm text-destructive">{state.error}</p>}
            {state.message && <p className="text-sm text-muted-foreground">{state.message}</p>}
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending ? "Creating account..." : "Create account"}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Already a partner?{" "}
            <Link href="/delivery/login" className="underline underline-offset-4">
              Sign in
            </Link>
          </p>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Shop owner or shopper?{" "}
            <Link href="/login" className="underline underline-offset-4">
              Owner sign in
            </Link>{" "}
            ·{" "}
            <Link href="/shop" className="underline underline-offset-4">
              Browse the marketplace
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
