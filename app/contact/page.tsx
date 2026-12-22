import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactView } from "@/components/contact/contact-view";

export const metadata: Metadata = {
  title: "Contact & Reservations Concierge — Lulu Island, Abu Dhabi",
  description:
    "Contact Gibran & Co. in Lulu Island, Abu Dhabi via WhatsApp or telephone (+971 56 876 3616) for table reservations, private dining, and inquiries.",
  alternates: {
    canonical: "/contact",
  },
  keywords: [
    "Contact Gibran & Co.",
    "Lulu Island Abu Dhabi restaurant phone",
    "WhatsApp reservations Abu Dhabi",
    "Private dining Abu Dhabi",
  ],
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main">
        <ContactView />
      </main>
      <Footer />
    </>
  );
}
