import type { Metadata } from "next";
import { BrandsPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Brands We Service | سروس کیے جانے والے برانڈز",
  description: "Ask about service availability for Apple, Samsung, Xiaomi, Infinix, Tecno and other home appliance brands. اپنے برانڈ کے بارے میں دریافت کریں۔"
};

export default function Page() { return <BrandsPage />; }
