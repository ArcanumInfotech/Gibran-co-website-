"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { OliveBranchBotanical } from "@/components/olive-branch-botanical";
import { EASE_EDITORIAL, usePrefersReducedMotion } from "@/components/motion-primitives";
import { restaurantLocations } from "@/lib/data";
import {
  ClockIcon,
  HeartIcon,
  PhoneIcon,
  WhatsAppIcon,
  PinIcon,
  ArrowRightIcon,
  NavigationIcon,
} from "@/components/icons";

import { ContactQuickCards } from "./contact-quick-cards";
import { ContactInquiryForm } from "./contact-inquiry-form";
import { ContactHousesCard } from "./contact-houses-card";

export function ContactView() {
  const reduced = usePrefersReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "Table Reservation",
    message: "",
  });

  const [submittedData, setSubmittedData] = useState<typeof formData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const snapshot = { ...formData };
    setSubmittedData(snapshot);

    // Format message for WhatsApp
    const messageLines = [
      `*New Concierge Inquiry — Gibran & Co.*`,
      ``,
      `*Name:* ${snapshot.name}`,
      `*Phone:* ${snapshot.phone}`,
      `*Email:* ${snapshot.email}`,
      `*Inquiry Topic:* ${snapshot.inquiryType}`,
      ``,
      `*Message:*`,
      snapshot.message,
    ];
    const encodedText = encodeURIComponent(messageLines.join("\n"));
    const whatsappUrl = `https://wa.me/971568763616?text=${encodedText}`;

    setIsSubmitted(true);
    setIsSubmitting(false);

    // Direct top-level navigation to WhatsApp
    if (typeof window !== "undefined") {
      window.location.href = whatsappUrl;
    }
  };

  const contactCards = [
    {
      title: "WhatsApp Concierge",
      caption: "Instant WhatsApp Chat",
      value: "",
      href: "https://wa.me/971568763616",
      icon: WhatsAppIcon,
      isPhone: true,
      note: "Click to chat directly with guest concierge",
    },
    {
      title: "Direct Reservations",
      caption: "Telephone Hotline",
      value: "",
      href: "tel:+971568763616",
      icon: PhoneIcon,
      isPhone: true,
      note: "Available daily 11:00 AM – 11:00 PM",
    },
    {
      title: "Concierge Desk",
      caption: "Email Inquiries",
      value: "concierge@gibran.com",
      href: "mailto:concierge@gibran.com",
      icon: HeartIcon,
      note: "Inquiries responded to within 2 hours",
    },
    {
      title: "Dining Hours",
      caption: "Lunch & Dinner",
      value: "12:00 PM – 11:00 PM",
      icon: ClockIcon,
      note: "Open seven days a week across all houses",
    },
  ];

  return (
    <div className="relative w-full max-w-full overflow-hidden bg-[#FAF7F0] text-oliveDark">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO BANNER WITH BOTANICAL OLIVE ACCENTS
      ───────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[48vh] sm:min-h-[54vh] lg:min-h-[60vh] w-full overflow-hidden bg-[#182317] text-[#FAF7F0] flex flex-col justify-center">
        {/* Background image & gradient veil */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/reservation-dining.jpg"
            alt="Gibran & Co. dining ambiance"
            fill
            priority
            sizes="100vw"
            className="h-full w-full object-cover object-center opacity-35 brightness-75 scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#172316] via-[#172316]/85 to-[#172316]/50" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#182317] via-transparent to-[#182317]/60" />
        </div>

        {/* CASCADING BOTANICAL OLIVE BRANCH (softened) */}
        <motion.div
          animate={reduced ? undefined : { y: [0, 8, 0], rotate: [2, 3.5, 2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          className="pointer-events-none absolute top-[28%] -left-10 sm:-left-16 md:-left-20 lg:-left-24 z-0 select-none opacity-20 sm:opacity-30 md:opacity-40 transition-opacity duration-700"
        >
          <OliveBranchBotanical
            variant="cascade-left"
            className="w-32 h-[180px] sm:w-64 sm:h-[360px] md:w-[380px] md:h-[530px] lg:w-[460px] lg:h-[640px]"
          />
        </motion.div>

        <div className="shell relative z-20 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-3xl text-center space-y-4 sm:space-y-6">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
              className="inline-flex items-center justify-center gap-3"
            >
              <span className="h-px w-8 bg-warmGold" />
              <span className="eyebrow !text-warmGold tracking-[0.24em]">
                Concierge &amp; Inquiries
              </span>
              <span className="h-px w-8 bg-warmGold" />
            </motion.div>

            <motion.h1
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: EASE_EDITORIAL }}
              className="font-serif text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight"
            >
              We Welcome You to Our <br />
              <span className="italic text-warmGold font-light">Levantine Houses</span>
            </motion.h1>

            <motion.p
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3, ease: EASE_EDITORIAL }}
              className="mx-auto max-w-2xl text-xs sm:text-base font-light leading-relaxed text-[#BCC6B8] tracking-wide"
            >
              Whether reserving a private dining salon, planning bespoke celebrations,
              or inquiring about culinary pairings at our house in Lulu Island, Abu Dhabi
              — our concierge is dedicated to your experience.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. QUICK CONTACT CARDS (WhatsApp, Tel, Email, Hours)
      ───────────────────────────────────────────────────────────── */}
      {/* 2. QUICK CONTACT CARDS GRID */}
      <ContactQuickCards contactCards={contactCards} reduced={reduced} />

      {/* 3. MAIN CONTENT: INQUIRY FORM & REGIONAL HOUSES */}
      <section className="py-16 sm:py-20 lg:py-28">
        <div className="shell">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <ContactInquiryForm
              formData={formData}
              setFormData={setFormData}
              isSubmitted={isSubmitted}
              isSubmitting={isSubmitting}
              submittedData={submittedData}
              reduced={reduced}
              onSubmit={handleSubmit}
              onReset={() => {
                setIsSubmitted(false);
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  inquiryType: "Table Reservation",
                  message: "",
                });
                setSubmittedData(null);
              }}
            />
            <ContactHousesCard reduced={reduced} />
          </div>
        </div>
      </section>
    </div>
  );
}
