import { Suspense } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MenuContent } from "@/components/menu/menu-content";
import { MenuSkeleton } from "@/components/menu/menu-skeleton";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export const metadata = {
  title: "Lebanese Menu — Mezza, Grills & Coffee in Abu Dhabi",
  description:
    "Explore the Gibran & Co. menu in Lulu Island, Abu Dhabi — freshly baked breads, traditional mezza, charcoal grills, burgers, and Lebanese coffee.",
  alternates: {
    canonical: "/menu",
  },
};

export default function MenuPage() {
  return (
    <>
      <Header />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Menu", path: "/menu" },
        ]}
      />
      <main className="grain relative min-h-screen bg-[#FAF7F0] pt-6 pb-24">
        <Suspense fallback={<MenuSkeleton />}>
          <MenuContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
