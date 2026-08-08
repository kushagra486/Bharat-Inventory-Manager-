import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Bharat Door Droppers — deliver for every shop near you",
  description: "Go online, claim ready orders from any shop on the marketplace, and get paid per delivery.",
};

export default function DeliveryLayout({ children }: LayoutProps<"/delivery">) {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
}
