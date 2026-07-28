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

export default function Nav({
  active,
}: {
  active: "home" | "about" | "what-we-do" | "contact";
}) {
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
        <ButtonLink href={DONATE_LINK} arrow newTab>
          Donate
        </ButtonLink>
      </Wrap>
    </header>
  );
}
