import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Home Repair Services in Rawalpindi | گھریلو خدمات",
  description: "AC, refrigerator, washing machine, geyser, cleaning and pest-control services in Rawalpindi. راولپنڈی میں مرمت اور گھریلو خدمات۔"
};

export default function Page() { return <ServicesPage />; }
