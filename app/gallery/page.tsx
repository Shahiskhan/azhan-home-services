import type { Metadata } from "next";
import { GalleryPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Home Services Gallery | گھریلو خدمات کی تصاویر",
  description: "Explore illustrative AC, appliance, cleaning and pest-control service imagery from Khan Company. اے سی اور گھریلو سروسز کی جھلک۔"
};

export default function Page() { return <GalleryPage />; }
