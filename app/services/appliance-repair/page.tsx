import type { Metadata } from "next";
import { ApplianceServicePage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Home Appliance Repair Rawalpindi | گھریلو آلات کی مرمت",
  description: "Washing machine, geyser, cooking range, microwave and water dispenser repair in Rawalpindi. راولپنڈی میں گھریلو آلات کی مرمت۔"
};

export default function Page() { return <ApplianceServicePage />; }
