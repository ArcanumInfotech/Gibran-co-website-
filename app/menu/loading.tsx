import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MenuSkeleton } from "@/components/menu/menu-skeleton";

export default function MenuLoading() {
  return (
    <>
      <Header />
      <main className="grain relative min-h-screen bg-[#FAF7F0] pt-6 pb-24">
        <MenuSkeleton />
      </main>
      <Footer />
    </>
  );
}
