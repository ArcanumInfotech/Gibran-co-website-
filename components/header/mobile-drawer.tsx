"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/lib/data";
import { CloseIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { EASE_EDITORIAL } from "@/components/motion-primitives";

export function MobileNavDrawer({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-40 md:hidden"
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="absolute inset-0 h-full w-full bg-oliveDark/40 backdrop-blur-sm"
          />

          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col justify-between bg-[#FAF8F5] px-6 sm:px-8 pb-10 pt-16 shadow-2xl overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="absolute right-4 top-4 rounded-full p-2 text-oliveDark transition-colors hover:text-warmGold"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <div>
              <div className="mb-6 flex items-center justify-center border-b border-[#ECE7DC] pb-6">
                <div className="relative flex h-16 sm:h-20 w-auto items-center justify-center">
                  <Image
                    src="/images/logo.png"
                    alt="Gibran & Co. logo"
                    width={180}
                    height={140}
                    className="h-full w-auto object-contain"
                  />
                </div>
              </div>

              <ul className="flex flex-col gap-1">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.12 + index * 0.06,
                      duration: 0.5,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate(link.href)}
                      className="group flex w-full items-center border-b border-[#ECE7DC] py-4 text-left"
                    >
                      <span className="font-serif text-3xl text-oliveDark transition-transform duration-500 ease-editorial group-hover:translate-x-1">
                        {link.label}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="space-y-4"
            >
              <Link
                href="/reservation"
                onClick={onClose}
                className="btn-ink w-full justify-center text-center"
              >
                Book a Table
              </Link>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://wa.me/971568763616"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Concierge"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#25D366]/35 bg-[#25D366]/10 text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 fill-current" />
                </a>
                <a
                  href="tel:+971568763616"
                  aria-label="Call Concierge"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ECE7DC] bg-[#FAF7F0] text-oliveDark transition-colors hover:border-warmGold hover:text-warmGold"
                >
                  <PhoneIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
