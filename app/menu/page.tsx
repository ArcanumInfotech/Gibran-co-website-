import { Suspense } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MenuContent } from "@/components/menu/menu-content";
import { getRestaurantMenuState } from "@/lib/rms-menu";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Lebanese Menu — Mezza, Grills & Coffee in Abu Dhabi",
  description:
    "Explore the Gibran & Co. menu in Lulu Island, Abu Dhabi — freshly baked breads, traditional mezza, charcoal grills, burgers, and Lebanese coffee.",
  alternates: {
    canonical: "/menu",
  },
};

export default async function MenuPage() {
  let initialMenuState = null;
  try {
    initialMenuState = await getRestaurantMenuState();
  } catch (err) {
    console.warn("SSR RMS menu load notice:", err);
  }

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
        <Suspense fallback={<div className="min-h-screen" />}>
          <MenuContent initialMenuState={initialMenuState} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
