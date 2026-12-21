"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { EASE_EDITORIAL } from "@/components/motion-primitives";

export interface ContactCardItem {
  title: string;
  caption: string;
  value: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
  isPhone?: boolean;
  note: string;
}

export function ContactQuickCards({
  contactCards,
  reduced,
}: {
  contactCards: ContactCardItem[];
  reduced: boolean;
}) {
  return (
    <section className="relative z-30 -mt-8 sm:-mt-10 lg:-mt-12 px-4 sm:px-6 lg:px-8">
      <div className="shell">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={reduced ? undefined : { opacity: 0, y: 20 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE_EDITORIAL }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#ECE7DC] bg-white p-5 sm:p-6 shadow-[0_8px_24px_rgba(28,36,27,0.06)] transition-all duration-300 hover:border-warmGold/60 hover:shadow-[0_16px_36px_rgba(28,36,27,0.1)] hover:-translate-y-1"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF7F0] text-warmGold transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="mt-4 block text-[10px] font-semibold uppercase tracking-[0.2em] text-oliveMuted">
                    {card.caption}
                  </span>

                  <h3 className="mt-1 font-serif text-lg font-semibold text-oliveDark">
                    {card.title}
                  </h3>

                  {card.href ? (
                    card.isPhone ? (
                      <a
                        href={card.href}
                        target={card.href.startsWith("http") ? "_blank" : undefined}
                        rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        aria-label={card.title}
                        className="mt-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#6d7835]/35 bg-[#FAF7F0] text-[#6d7835] transition-all duration-300 hover:bg-[#6d7835] hover:text-white"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ) : (
                      <a
                        href={card.href}
                        target={card.href.startsWith("http") ? "_blank" : undefined}
                        rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="mt-2 block font-sans text-sm font-semibold text-[#6d7835] hover:text-[#5b642c] transition-colors"
                      >
                        {card.value}
                      </a>
                    )
                  ) : (
                    <p className="mt-2 font-sans text-sm font-semibold text-oliveDark">
                      {card.value}
                    </p>
                  )}
                </div>

                <p className="mt-4 border-t border-[#ECE7DC]/60 pt-3 text-[11px] font-light text-oliveMuted">
                  {card.note}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
