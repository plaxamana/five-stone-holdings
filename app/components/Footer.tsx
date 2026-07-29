import Link from "next/link";
import Image from "next/image";
import Wrap from "./Wrap";

const linkClass =
  "text-[15px] text-[#e0d9c4] transition-colors duration-150 hover:text-white";

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="font-sans text-[11.5px] tracking-[0.22em] uppercase text-dark-meta font-semibold mb-[18px]">
        {title}
      </h4>
      <ul className="list-none p-0 m-0 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className={linkClass}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-evergreen-900 text-[#cfc8b5] pt-20 pb-10">
      <Wrap>
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] max-[980px]:grid-cols-2 max-[640px]:grid-cols-1 gap-14 max-[980px]:gap-10 max-[640px]:gap-9 pb-14 border-b border-[rgba(246,239,220,0.14)]">
          <div>
            <div className="flex gap-4 items-start">
              <Image
                src="/assets/logo.png"
                alt="Five Stone Holdings"
                width={52}
                height={52}
                className="object-contain"
              />
              <div className="font-serif text-dark-fg text-[22px] font-medium leading-[1.1]">
                Five Stone Holdings
                <span className="block font-sans text-[10.5px] tracking-[0.22em] uppercase text-dark-meta mt-1.5 font-medium">
                  Established 2020 · Nonprofit
                </span>
              </div>
            </div>
            <p className="mt-[22px] max-w-[320px] font-serif italic text-[17px] text-[#b3ac99] leading-[1.5]">
              Standing in the gap for those who faithfully live out their
              calling — that no pastor, missionary, or seminary student should
              carry the weight alone.
            </p>
          </div>
          <FooterCol
            title="Discover"
            links={[
              { href: "/", label: "Home" },
              { href: "/about", label: "About" },
              { href: "/what-we-do", label: "What We Do" },
              { href: "/contact", label: "Contact Us" },
            ]}
          />
          <FooterCol
            title="Get Involved"
            links={[
              { href: "/#donate", label: "Donate" },
              { href: "/what-we-do", label: "Partner With Us" },
              { href: "/contact", label: "Pray With Us" },
            ]}
          />
          <FooterCol
            title="Contact"
            links={[
              {
                href: "mailto:hello@fivestoneholdings.org",
                label: "hello@fivestoneholdings.org",
              },
              { href: "/about", label: "501(c)(3) Info" },
            ]}
          />
        </div>
        <div className="flex justify-between items-center max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-2 pt-7 text-[12.5px] text-[#8c8573]">
          <span className="font-mono text-[11px] tracking-[0.08em] uppercase">
            © 2026 Five Stone Holdings · A 501(c)(3) Nonprofit
          </span>
          {/* <span className="font-mono text-[11px] tracking-[0.08em] uppercase">
            Soli Deo Gloria
          </span> */}
        </div>
      </Wrap>
    </footer>
  );
}
