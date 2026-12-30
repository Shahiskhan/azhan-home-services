import type { Metadata } from "next";
import { BlogPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Home Maintenance Tips | گھر کی دیکھ بھال کے مشورے",
  description: "Read bilingual practical AC, refrigerator and pest-control tips for Rawalpindi homes. راولپنڈی کے گھروں کے لیے دیکھ بھال کے مشورے۔"
};

export default function Page() { return <BlogPage />; }
