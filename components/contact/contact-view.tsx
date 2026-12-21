"use client";

import { useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion-primitives";
import { CONTACT_CARDS, ContactHero } from "./contact-hero";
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
    const whatsappUrl = `https://wa.me/971568763616?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;

    setIsSubmitted(true);
    setIsSubmitting(false);

    if (typeof window !== "undefined") {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <div className="relative w-full max-w-full overflow-hidden bg-[#FAF7F0] text-oliveDark">
      <ContactHero reduced={reduced} />
      <ContactQuickCards contactCards={CONTACT_CARDS} reduced={reduced} />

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
