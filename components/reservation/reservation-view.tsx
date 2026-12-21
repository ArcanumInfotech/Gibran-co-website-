"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { createWhatsAppUrl } from "@/lib/reservation-utils";
import {
  getSelectedDishes,
  SELECTION_UPDATED_EVENT,
  type SelectedDishItem,
} from "@/lib/table-selection";
import { LOCATION_OPTIONS as locationOptions, type ReservationData } from "./types";
import { ReservationBackdrop } from "./reservation-backdrop";
import { ReservationForm } from "./reservation-form";
import { ReservationConfirmation } from "./reservation-confirmation";
import { ReservationPlayButton } from "./reservation-play-button";
import { ReservationBottomDock } from "./reservation-bottom-dock";

export function ReservationView() {
  const [formData, setFormData] = useState<ReservationData>({
    name: "",
    phone: "",
    location: "Abu Dhabi — Lulu Island",
    date: "",
    time: "7:00 PM",
    guests: "2 Guests",
    seating: "Main Dining Hall",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState("");
  const [copied, setCopied] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState<SelectedDishItem[]>([]);
  const [isPlayingBgVideo, setIsPlayingBgVideo] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setSelectedDishes(getSelectedDishes());
    const onUpdate = () => setSelectedDishes(getSelectedDishes());
    window.addEventListener(SELECTION_UPDATED_EVENT, onUpdate);
    return () => window.removeEventListener(SELECTION_UPDATED_EVENT, onUpdate);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video
        .play()
        .then(() => setIsPlayingBgVideo(true))
        .catch(() => {
          setIsPlayingBgVideo(false);
        });
    }

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const locParam = params.get("location");
      if (locParam) {
        const match = locationOptions.find((loc) =>
          loc.toLowerCase().includes(locParam.toLowerCase())
        );
        if (match) {
          setFormData((prev) => ({ ...prev, location: match }));
        }
      }
    }
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!video.paused) {
      video.pause();
      setIsPlayingBgVideo(false);
    } else {
      video
        .play()
        .then(() => setIsPlayingBgVideo(true))
        .catch((err) => {
          console.warn("Video playback interrupted or restricted:", err);
          setIsPlayingBgVideo(false);
        });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setIsSubmitting(true);
    const code = `GC-${Math.floor(10000 + Math.random() * 90000)}`;
    setBookingRef(code);

    const bookingDetails = {
      bookingCode: code,
      name: formData.name,
      phone: formData.phone,
      guests: formData.guests,
      time: formData.time,
      date: formData.date || "Tonight",
      location: formData.location,
      seating: formData.seating,
      notes: formData.notes,
      selectedDishes: selectedDishes.map((d) => ({
        name: d.name,
        quantity: d.quantity,
        price: d.price,
      })),
    };

    const whatsappUrl = createWhatsAppUrl(bookingDetails);

    setIsConfirmed(true);
    setIsSubmitting(false);

    // Direct top-level navigation to WhatsApp
    if (typeof window !== "undefined") {
      window.location.href = whatsappUrl;
    }
  };

  const handleReset = () => {
    setIsConfirmed(false);
    setCopied(false);
    setFormData((prev) => ({
      name: "",
      phone: "",
      location: prev.location || locationOptions[0],
      date: "",
      time: "7:00 PM",
      guests: "2 Guests",
      seating: "Main Dining Hall",
      notes: "",
    }));
  };

  return (
    <section className="relative min-h-[calc(100vh-5rem)] w-full overflow-hidden bg-[#182317] text-[#FAF7F0] flex flex-col justify-between">
      <ReservationBackdrop
        videoRef={videoRef}
        onPlay={() => setIsPlayingBgVideo(true)}
        onPause={() => setIsPlayingBgVideo(false)}
      />

      {/* MAIN CONTAINER */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-8 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT FORM COLUMN */}
          <div className="lg:col-span-6 xl:col-span-5">
            <AnimatePresence mode="wait">
              {!isConfirmed ? (
                <ReservationForm
                  formData={formData}
                  setFormData={setFormData}
                  selectedDishes={selectedDishes}
                  isSubmitting={isSubmitting}
                  isPlayingBgVideo={isPlayingBgVideo}
                  onToggleVideo={toggleVideo}
                  onSubmit={handleSubmit}
                />
              ) : (
                <ReservationConfirmation
                  bookingRef={bookingRef}
                  formData={formData}
                  selectedDishes={selectedDishes}
                  copied={copied}
                  setCopied={setCopied}
                  onReset={handleReset}
                />
              )}
            </AnimatePresence>
          </div>

          <ReservationPlayButton isPlayingBgVideo={isPlayingBgVideo} onToggle={toggleVideo} />
        </div>
      </div>

      {/* FLOATING BOTTOM INFO DOCK with flowing entrance */}
      <ReservationBottomDock />
    </section>
  );
}
