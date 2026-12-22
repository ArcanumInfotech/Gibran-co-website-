import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ReservationView } from "@/components/reservation/reservation-view";

export const metadata = {
  title: "Reserve a Table in Lulu Island, Abu Dhabi",
  description:
    "Book your table at Gibran & Co., Lulu Island, Abu Dhabi. Reserve lunch, dinner, or private dining directly via WhatsApp concierge.",
  alternates: {
    canonical: "/reservation",
  },
};

export default function ReservationPage() {
  return (
    <>
      <Header />
      <main className="relative min-h-screen bg-[#182317]">
        <ReservationView />
      </main>
      <Footer />
    </>
  );
}
