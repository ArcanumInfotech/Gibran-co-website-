"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

import { navLinks } from "@/lib/data";
import { usePrefersReducedMotion } from "@/components/smooth-scroll-provider";
import { EASE_EDITORIAL, Magnetic } from "@/components/motion-primitives";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function Header() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("/");

  const pathname = usePathname();
  const router = useRouter();
  const reduced = usePrefersReducedMotion();
  const { scrollY } = useScroll();

  /* Automatically highlight active page in navbar */
  useEffect(() => {
    if (pathname.startsWith("/menu")) {
      setActive("/menu");
    } else if (pathname.startsWith("/gallery")) {
      setActive("/gallery");
    } else if (
      pathname.startsWith("/reservation") ||
      pathname.startsWith("/reservations") ||
      pathname.startsWith("/book-a-table")
    ) {
      setActive("/reservation");
    } else if (pathname.startsWith("/about") || pathname.startsWith("/about-us")) {
      setActive("/about");
    } else if (pathname.startsWith("/contact") || pathname.startsWith("/contact-us")) {
      setActive("/contact");
    } else if (pathname === "/") {
      setActive("/");
    }
  }, [pathname]);

  /* Hide on scroll-down, reveal on scroll-up. */
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    if (open) return;
    if (latest > previous && latest > 220) setHidden(true);
    else setHidden(false);
  });

  /* Lock body scroll while the drawer is open. */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);

    if (href === "/") {
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      router.push("/");
      return;
    }

    router.push(href);
  };

  const headerMotion = reduced
    ? {}
    : {
      y: hidden ? "-110%" : "0%",
      transition: { duration: 0.5, ease: EASE_EDITORIAL },
    };

  return (
    <>
      <motion.header
        {...headerMotion}
        className="sticky top-0 z-50 w-full max-w-full overflow-x-clip border-b transition-colors duration-500"
        style={{
          backgroundColor: scrolled
            ? "rgba(250, 247, 240, 0.86)"
            : "rgba(250, 247, 240, 0.95)",
          backdropFilter: scrolled ? "blur(14px)" : "blur(12px)",
          WebkitBackdropFilter: scrolled ? "blur(14px)" : "blur(12px)",
          borderBottomColor: scrolled
            ? "rgba(236, 231, 220, 0.9)"
            : "rgba(236, 231, 220, 0.6)",
        }}
      >
        <div className="shell flex h-20 sm:h-24 items-center justify-between lg:h-28">
          {/* Brand */}
          <Link
            href="/"
            onClick={(event) => {
              if (pathname === "/") {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="group flex items-center"
          >
            <div className="relative flex h-14 w-auto sm:h-20 lg:h-24 items-center justify-center transition-all duration-500 ease-editorial group-hover:scale-105">
              <Image
                src="/images/logo.png"
                alt="Gibran & Co."
                width={180}
                height={140}
                priority
                className="h-full w-auto object-contain transition-transform duration-500 ease-editorial group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 text-[11px] font-medium uppercase tracking-[0.18em] text-oliveDark/80 transition-colors md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (link.href === "/" && pathname === "/") {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  className={`group relative transition-colors duration-300 hover:text-oliveDark ${isActive ? "font-semibold text-oliveDark" : ""
                    }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1.5 left-0 h-[1.5px] w-full bg-oliveDark"
                      transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                    />
                  ) : (
                    <span className="absolute -bottom-1.5 left-0 h-[1.5px] w-0 bg-oliveDark transition-all duration-500 ease-editorial group-hover:w-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4 lg:gap-5">
            <Magnetic strength={0.18} className="hidden sm:block">
              <Link
                href="/reservation"
                className="inline-flex items-center justify-center rounded-full bg-[#6d7835] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-[#5b642c] hover:shadow-lg"
              >
                Book a Table
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="rounded-full p-2 text-oliveDark transition-colors hover:text-warmGold md:hidden"
            >
              {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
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
              onClick={() => setOpen(false)}
              className="absolute inset-0 h-full w-full bg-oliveDark/40 backdrop-blur-sm"
            />

            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col justify-between bg-[#FAF8F5] px-6 sm:px-8 pb-10 pt-16 shadow-2xl overflow-y-auto"
            >
              {/* Close Button Inside Drawer */}
              <button
                type="button"
                onClick={() => setOpen(false)}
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
                        onClick={() => go(link.href)}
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
                  onClick={() => setOpen(false)}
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
    </>
  );
}
