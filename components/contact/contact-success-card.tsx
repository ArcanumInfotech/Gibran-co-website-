"use client";

import { WhatsAppIcon } from "@/components/icons";
import type { ContactFormData } from "./contact-inquiry-form";

export function ContactSuccessCard({
  submittedData,
  onReset,
}: {
  submittedData: ContactFormData;
  onReset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-warmGold/40 bg-[#FAF7F0] p-6 sm:p-8 text-center space-y-5">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#6d7835] text-white text-2xl shadow-md">
        ✓
      </div>
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-warmGold">
          Concierge Confirmation
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-oliveDark mt-1">
          Inquiry Received
        </h3>
      </div>
      <p className="text-xs sm:text-sm text-oliveMuted leading-relaxed max-w-md mx-auto">
        Thank you, <strong className="text-oliveDark font-semibold">{submittedData.name}</strong>.
        Your message has been received and routed directly to our WhatsApp Concierge desk.
      </p>

      <div className="rounded-xl border border-[#ECE7DC] bg-white p-4 text-left text-xs space-y-2 max-w-md mx-auto shadow-xs">
        <div className="flex justify-between py-1 border-b border-[#F0ECE1]">
          <span className="text-oliveMuted">Topic:</span>
          <span className="font-medium text-oliveDark">{submittedData.inquiryType}</span>
        </div>
        <div className="flex justify-between py-1 border-b border-[#F0ECE1]">
          <span className="text-oliveMuted">Phone:</span>
          <span className="font-medium text-oliveDark">{submittedData.phone}</span>
        </div>
        <div className="flex justify-between py-1 border-b border-[#F0ECE1]">
          <span className="text-oliveMuted">Email:</span>
          <span className="font-medium text-oliveDark">{submittedData.email}</span>
        </div>
        <div className="pt-1">
          <span className="text-oliveMuted block mb-1">Message:</span>
          <p className="text-oliveDark italic bg-[#FAF7F0] p-2.5 rounded-lg border border-[#ECE7DC]/60 whitespace-pre-wrap">
            {submittedData.message}
          </p>
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href={`https://wa.me/971568763616?text=${encodeURIComponent(
            `*New Concierge Inquiry — Gibran & Co.*\n\n*Name:* ${submittedData.name}\n*Phone:* ${submittedData.phone}\n*Email:* ${submittedData.email}\n*Inquiry Topic:* ${submittedData.inquiryType}\n\n*Message:*\n${submittedData.message}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#20ba59] hover:shadow-lg"
        >
          <WhatsAppIcon className="h-4 w-4 fill-white" />
          <span>Chat on WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#DCD5C6] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-oliveDark hover:bg-[#FAF7F0] transition-colors"
        >
          Send Another Inquiry
        </button>
      </div>
    </div>
  );
}
