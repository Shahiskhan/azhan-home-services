import type { Metadata } from "next";
import { HomePage } from "@/components/pages";

export const metadata: Metadata = {
  title: "AC & Appliance Repair in Rawalpindi | راولپنڈی میں اے سی مرمت",
  description: "Khan Company provides AC installation, fridge and appliance repair and pest control in Rawalpindi. اے سی، فریج اور گھریلو آلات کی مرمت کے لیے رابطہ کریں۔"
};

export default function Page() { return <HomePage />; }
