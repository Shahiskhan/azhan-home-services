import type { Metadata } from "next";
import { ContactPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Contact Khan Company | خان کمپنی سے رابطہ",
  description: "Contact Khan Company in Rawalpindi by phone, email or WhatsApp for AC, appliance repair and pest control. کال، ای میل یا واٹس ایپ سے رابطہ کریں۔"
};

export default function Page() { return <ContactPage />; }
