"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSmoothScroll } from "@/components/smooth-scroll-provider";
import { createWhatsAppUrl } from "@/lib/reservation-utils";
import {
  getSelectedDishes,
  SELECTION_UPDATED_EVENT,
  type SelectedDishItem,
} from "@/lib/table-selection";
import { ReservationModalForm } from "./reservation-modal-form";
import { ReservationModalSuccess } from "./reservation-modal-success";

export function ReservationModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { lenis } = useSmoothScroll();
  const modalCardRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<"form" | "confirmed">("form");
  const [location, setLocation] = useState("Abu Dhabi — Lulu Island");
  const [guests, setGuests] = useState("2 Guests");
  const [date, setDate] = useState("Tonight");
  const [time, setTime] = useState("8:00 PM");
  const [seating, setSeating] = useState("Main Dining Salon");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [copied, setCopied] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState("");
  const [selectedDishes, setSelectedDishes] = useState<SelectedDishItem[]>([]);

  useEffect(() => {
    if (isOpen) {
      setSelectedDishes(getSelectedDishes());
    }
    const onUpdate = () => setSelectedDishes(getSelectedDishes());
    window.addEventListener(SELECTION_UPDATED_EVENT, onUpdate);
    return () => window.removeEventListener(SELECTION_UPDATED_EVENT, onUpdate);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    lenis?.stop();
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      document.body.style.paddingRight = prevPadding;
      lenis?.start();
    };
  }, [isOpen, lenis]);

  useEffect(() => {
    if (!isOpen) return;
    const el = modalCardRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.stopPropagation();
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `GIB-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationCode(code);

    const bookingDetails = {
      bookingCode: code,
      name,
      phone,
      location,
      time,
      date,
      guests,
      seating,
      selectedDishes: selectedDishes.map((d) => ({
        name: d.name,
        quantity: d.quantity,
        price: d.price,
      })),
    };

    const whatsappUrl = createWhatsAppUrl(bookingDetails);

    setStep("confirmed");

    // Direct top-level navigation to WhatsApp
    if (typeof window !== "undefined") {
      window.location.href = whatsappUrl;
    }
  };

  const handleReset = () => {
    setStep("form");
    setCopied(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent="true"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 overscroll-contain"
      >
        {/* Backdrop */}
        <motion.div
          data-lenis-prevent="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleReset}
          className="absolute inset-0 bg-[#161D15]/80 backdrop-blur-sm overscroll-contain"
        />

        {/* Modal Window */}
        <motion.div
          ref={modalCardRef}
          data-lenis-prevent="true"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl border border-[#ECE5D6] bg-[#FAF8F5] p-5 shadow-2xl sm:p-8"
          style={{ overscrollBehavior: "contain" }}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={handleReset}
            aria-label="Close reservation modal"
            className="absolute right-4 top-4 sm:right-5 sm:top-5 rounded-full p-2 text-[#6E7569] hover:bg-[#EDE7DA] hover:text-[#1C241B] transition-colors"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {step === "form" ? (
            <ReservationModalForm
              selectedDishes={selectedDishes}
              location={location}
              setLocation={setLocation}
              guests={guests}
              setGuests={setGuests}
              time={time}
              setTime={setTime}
              seating={seating}
              setSeating={setSeating}
              name={name}
              setName={setName}
              phone={phone}
              setPhone={setPhone}
              onSubmit={handleSubmit}
            />
          ) : (
            <ReservationModalSuccess
              confirmationCode={confirmationCode}
              name={name}
              phone={phone}
              guests={guests}
              time={time}
              date={date}
              location={location}
              seating={seating}
              selectedDishes={selectedDishes}
              copied={copied}
              setCopied={setCopied}
              onReset={handleReset}
            />
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
