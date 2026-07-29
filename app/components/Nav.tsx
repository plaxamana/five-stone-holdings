"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { ButtonLink } from "./Button";
import Wrap from "./Wrap";
import { DONATE_LINK } from "../contstants";

const LINKS = [
  { href: "/", label: "Home", key: "home" },
  { href: "/about", label: "About", key: "about" },
  { href: "/what-we-do", label: "What We Do", key: "what-we-do" },
  { href: "/contact", label: "Contact", key: "contact" },
] as const;

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative w-5 h-[14px] block shrink-0">
      <span
        className={clsx(
          "absolute left-0 top-0 w-full h-[1.5px] bg-evergreen-900 transition-transform duration-200 ease-out",
          open && "translate-y-[6.25px] rotate-45"
        )}
      />
      <span
        className={clsx(
          "absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1.5px] bg-evergreen-900 transition-opacity duration-200 ease-out",
          open && "opacity-0"
        )}
      />
      <span
        className={clsx(
          "absolute left-0 bottom-0 w-full h-[1.5px] bg-evergreen-900 transition-transform duration-200 ease-out",
          open && "-translate-y-[6.25px] -rotate-45"
        )}
      />
    </span>
  );
}

export default function Nav({
  active,
}: {
  active: "home" | "about" | "what-we-do" | "contact";
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream-50/86 backdrop-blur-[10px] backdrop-saturate-[1.4] border-b border-[rgba(217,210,192,0.6)]">
      <Wrap className="flex items-center justify-between h-[84px]">
        <Link
          href="/"
          className="flex items-center gap-3.5"
          aria-label="Five Stone Holdings home"
        >
          <span className="w-11 h-11 grid place-items-center">
            <Image
              src="/assets/logo.png"
              alt="Five Stone Holdings"
              width={40}
              height={40}
              className="object-contain"
            />
          </span>
          <span>
            <span className="block font-serif font-semibold text-[22px] tracking-[0.005em] text-evergreen-900 leading-none">
              Five Stone Holdings
            </span>
            <span className="block font-sans text-[10.5px] tracking-[0.22em] uppercase text-muted mt-1 font-medium">
              Refreshing the Saints
            </span>
          </span>
        </Link>
        <nav
          className="flex gap-9 items-center max-[980px]:hidden"
          aria-label="Primary"
        >
          {LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={clsx(
                "relative py-1.5 text-[14.5px] font-medium text-ink-soft transition-colors duration-[180ms] hover:text-evergreen-800",
                active === link.key &&
                  "after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-evergreen-700"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <ButtonLink href={DONATE_LINK} arrow newTab className="max-[980px]:hidden">
          Donate
        </ButtonLink>
        <button
          type="button"
          className="hidden max-[980px]:grid place-items-center w-10 h-10 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon open={open} />
        </button>
      </Wrap>
      {open && (
        <nav
          id="mobile-nav"
          className="hidden max-[980px]:flex flex-col border-t border-[rgba(217,210,192,0.6)] px-[28px] py-2"
          aria-label="Primary mobile"
        >
          {LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              onClick={() => setOpen(false)}
              className={clsx(
                "py-3.5 text-[15px] font-medium text-ink-soft border-b border-[rgba(217,210,192,0.5)] transition-colors duration-[180ms] hover:text-evergreen-800",
                active === link.key && "text-evergreen-800"
              )}
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink
            href={DONATE_LINK}
            arrow
            newTab
            className="mt-4 mb-2 justify-center"
          >
            Donate
          </ButtonLink>
        </nav>
      )}
    </header>
  );
}
