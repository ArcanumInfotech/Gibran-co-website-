"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_EDITORIAL } from "@/components/motion-primitives";
import { ArrowRightIcon } from "@/components/icons";
import { DishPlaceholder } from "@/components/menu/dish-placeholder";

export interface SignatureDishCardItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
}

export function SignatureDishCard({
  dish,
  index,
  total,
}: {
  dish: SignatureDishCardItem;
  index: number;
  total: number;
}) {
  return (
    <motion.div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: EASE_EDITORIAL }}
      className="flex w-[calc(100vw-3rem)] shrink-0 snap-start flex-col sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
    >
      <Link
        href={`/menu?category=signatures&dish=${dish.id}`}
        className="group flex h-full flex-col justify-between rounded-2xl border border-[#ECE7DC] bg-white p-4 dish-shadow transition-all duration-500 ease-editorial hover:shadow-[0_18px_30px_-8px_rgba(28,36,27,0.14)] hover:border-[#D5CDBC] cursor-pointer"
        title={`View ${dish.name} in Menu`}
      >
        <div>
          <div className="relative mb-3 sm:mb-4 h-40 xs:h-44 sm:h-52 w-full overflow-hidden rounded-xl bg-sand select-none">
            {dish.image ? (
              <Image
                src={dish.image}
                alt={dish.name}
                fill
                draggable={false}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, calc(100vw - 3rem)"
                className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105 pointer-events-none select-none"
              />
            ) : (
              <DishPlaceholder />
            )}
            <AnimatePresence>
              {dish.tag && (
                <motion.span
                  initial={{ opacity: 0, y: -8 }}
                  variants={{ hover: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                  className="absolute left-3 top-3 rounded-full bg-[#FAF8F5]/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-oliveDark backdrop-blur-sm"
                >
                  {dish.tag}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold leading-snug text-oliveDark transition-colors group-hover:text-[#6d7835]">
              {dish.name}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-oliveMuted">
              {dish.description}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#F0ECE1] pt-3">
          <span className="font-sans text-base sm:text-lg font-bold tabular-nums tracking-normal text-oliveDark">
            {dish.price.startsWith("AED") ? dish.price : `AED ${dish.price.replace("$", "")}`}
          </span>
          <span className="group/order inline-flex items-center gap-1.5 rounded-full bg-[#6d7835] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all duration-300 group-hover:bg-[#5b642c]">
            Order
            <ArrowRightIcon className="h-3 w-3 transition-transform duration-500 ease-editorial group-hover/order:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function CarouselButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="group flex h-10 w-10 items-center justify-center rounded-full border border-oliveDark/20 text-oliveDark transition-all duration-300 ease-editorial hover:border-[#6d7835] hover:bg-[#6d7835] hover:text-white disabled:pointer-events-none disabled:opacity-30"
    >
      <span className="transition-transform duration-500 ease-editorial group-hover:-translate-x-0.5 group-active:scale-90">
        {children}
      </span>
    </button>
  );
}
