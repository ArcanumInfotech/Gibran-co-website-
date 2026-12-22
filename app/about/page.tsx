import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AboutView } from "@/components/about/about-view";

export const metadata: Metadata = {
  title: "About Us — Modern Lebanese Deli in Lulu Island, Abu Dhabi",
  description:
    "Discover Gibran & Co. on Lulu Island, Abu Dhabi — our philosophy, vision, core values, and modern Lebanese hospitality.",
  alternates: {
    canonical: "/about",
  },
  keywords: [
    "About Gibran & Co.",
    "Lebanese restaurant Lulu Island",
    "Abu Dhabi Lebanese dining",
    "Platinum Hospitality Management",
  ],
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main">
        <AboutView />
      </main>
      <Footer />
    </>
  );
}
