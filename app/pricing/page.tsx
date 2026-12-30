import type { Metadata } from "next";
import { PricingPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Service Pricing & Booking | سروس کی قیمتیں",
  description: "Message Khan Company for current AC repair, appliance service and pest-control rates in Rawalpindi. موجودہ ریٹ اور بکنگ کے لیے پیغام بھیجیں۔"
};

export default function Page() { return <PricingPage />; }
