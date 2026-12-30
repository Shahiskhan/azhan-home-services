import type { Metadata } from "next";
import { AboutPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "About Khan Company | خان کمپنی کا تعارف",
  description: "Learn about Khan Company, a local home maintenance and repair service team based in Rawalpindi. خان کمپنی راولپنڈی کے بارے میں جانیں۔"
};

export default function Page() { return <AboutPage />; }
