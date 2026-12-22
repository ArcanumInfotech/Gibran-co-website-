import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { GalleryView } from "@/components/gallery/gallery-view";

export const metadata: Metadata = {
  title: "Food & Dining Gallery — Lulu Island, Abu Dhabi",
  description:
    "Explore the dishes, grills, mezza, wraps, desserts, and dining atmosphere at Gibran & Co., Lulu Island, Abu Dhabi.",
  alternates: {
    canonical: "/gallery",
  },
  keywords: [
    "Gibran & Co. gallery",
    "Lebanese food photos Abu Dhabi",
    "Lulu Island dining",
    "mezza and grills Abu Dhabi",
  ],
};

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main className="grain relative min-h-screen bg-surface">
        <GalleryView />
      </main>
      <Footer />
    </>
  );
}
