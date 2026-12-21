"use client";

import { motion } from "framer-motion";
import { EASE_EDITORIAL } from "@/components/motion-primitives";
import { ArrowRightIcon } from "@/components/icons";
import { ContactSuccessCard } from "./contact-success-card";

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
}

export function ContactInquiryForm({
  formData,
  setFormData,
  isSubmitted,
  isSubmitting,
  submittedData,
  reduced,
  onSubmit,
  onReset,
}: {
  formData: ContactFormData;
  setFormData: (data: ContactFormData) => void;
  isSubmitted: boolean;
  isSubmitting: boolean;
  submittedData: ContactFormData | null;
  reduced: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, x: -24 }}
      whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
      className="lg:col-span-7 rounded-3xl border border-[#ECE7DC] bg-white p-6 sm:p-10 shadow-[0_12px_40px_rgba(28,36,27,0.06)]"
    >
      <div className="mb-8">
        <span className="eyebrow !text-warmGold">Direct Inquiries</span>
        <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-oliveDark">
          Send a Message to the Concierge
        </h2>
        <p className="mt-2 text-xs sm:text-sm font-light text-oliveMuted leading-relaxed">
          Please share your requirements below. For immediate same-day reservations,
          we recommend contacting our WhatsApp hotline directly.
        </p>
      </div>

      {isSubmitted && submittedData ? (
        <ContactSuccessCard submittedData={submittedData} onReset={onReset} />
      ) : (
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-oliveDark">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="E.g. Alexander Vance"
                className="mt-1.5 w-full rounded-xl border border-[#DCD5C6] bg-white px-4 py-3 text-xs text-oliveDark placeholder-oliveMuted/60 transition-colors focus:border-[#6d7835] focus:outline-none focus:ring-1 focus:ring-[#6d7835]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-oliveDark">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="alexander@domain.com"
                className="mt-1.5 w-full rounded-xl border border-[#DCD5C6] bg-white px-4 py-3 text-xs text-oliveDark placeholder-oliveMuted/60 transition-colors focus:border-[#6d7835] focus:outline-none focus:ring-1 focus:ring-[#6d7835]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-oliveDark">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+971 56 876 3616"
                className="mt-1.5 w-full rounded-xl border border-[#DCD5C6] bg-white px-4 py-3 text-xs text-oliveDark placeholder-oliveMuted/60 transition-colors focus:border-[#6d7835] focus:outline-none focus:ring-1 focus:ring-[#6d7835]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-oliveDark">
                Inquiry Topic
              </label>
              <select
                value={formData.inquiryType}
                onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#DCD5C6] bg-white px-4 py-3 text-xs text-oliveDark transition-colors focus:border-[#6d7835] focus:outline-none focus:ring-1 focus:ring-[#6d7835]"
              >
                <option>Table Reservation</option>
                <option>Private Dining &amp; Salons</option>
                <option>Bespoke Event Hosting</option>
                <option>Press &amp; Media Inquiries</option>
                <option>General Concierge Inquiry</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-oliveDark">
              Message &amp; Requirements *
            </label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Please mention preferred dates, party size, seating preference, or any bespoke requirements..."
              className="mt-1.5 w-full rounded-xl border border-[#DCD5C6] bg-white px-4 py-3 text-xs text-oliveDark placeholder-oliveMuted/60 transition-colors focus:border-[#6d7835] focus:outline-none focus:ring-1 focus:ring-[#6d7835]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#6d7835] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:bg-[#5b642c] hover:shadow-lg active:scale-95 disabled:opacity-60"
            >
              <span>{isSubmitting ? "Transmitting..." : "Send Message"}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      )}
    </motion.div>
  );
}
