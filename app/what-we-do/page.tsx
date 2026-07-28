import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Wrap from "../components/Wrap";
import Eyebrow from "../components/Eyebrow";
import Placeholder from "../components/Placeholder";
import { ButtonLink } from "../components/Button";
import CtaSection from "../components/CtaSection";
import Image from "next/image";

export const metadata: Metadata = {
  title: "What We Do — Five Stone Holdings",
};

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="list-none p-0 m-0 flex flex-col gap-[10px]">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 items-start text-[15.5px] text-ink-soft leading-[1.55] max-w-[480px] before:content-['✓'] before:text-evergreen-700 before:font-bold before:shrink-0 before:mt-px"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Offer({
  flip,
  h2,
  kicker,
  copy,
  items,
  label,
  image,
}: {
  flip?: boolean;
  h2: string;
  kicker: string;
  copy: string;
  items: string[];
  label: string;
  image?: string;
}) {
  return (
    <div
      className={
        flip
          ? "grid grid-cols-[1.1fr_1fr] max-[980px]:grid-cols-1 gap-[100px] max-[980px]:gap-10 items-center"
          : "grid grid-cols-[1fr_1.1fr] max-[980px]:grid-cols-1 gap-[100px] max-[980px]:gap-10 items-center"
      }
    >
      <div className={flip ? "order-2 max-[980px]:order-none" : ""}>
        <h2 className="font-serif font-medium text-[32px] leading-[1.15] tracking-[-0.01em] text-evergreen-900 mb-2">
          {h2}
        </h2>
        <div className="font-serif italic text-[19px] text-evergreen-700 mb-5">
          {kicker}
        </div>
        <p className="text-[16.5px] leading-[1.7] text-ink-soft mb-[18px] max-w-[480px]">
          {copy}
        </p>
        <Checklist items={items} />
      </div>
      <div
        className={
          (flip ? "order-1 max-[980px]:order-none " : "") +
          "relative aspect-square overflow-hidden rounded-[4px] shadow-[0_28px_60px_-34px_rgba(31,51,39,0.35)]"
        }
      >
        {image ? (
          <Image src={image} alt={label} fill className="object-cover" />
        ) : (
          <Placeholder label={label} />
        )}
      </div>
    </div>
  );
}

export default function WhatWeDo() {
  return (
    <>
      <Nav active="what-we-do" />

      {/* PAGE HERO */}
      <section className="py-[88px] pb-[72px] bg-cream-100 text-center">
        <Wrap>
          <Eyebrow className="justify-center mb-[22px]">What We Do</Eyebrow>
          <h1 className="font-serif font-medium text-[clamp(38px,4.2vw,56px)] leading-[1.05] tracking-[-0.015em] text-evergreen-900 mx-auto mb-5 max-w-[820px]">
            Equipping Ministry Leaders to Stay the Course
          </h1>
          <p className="font-sans text-[17px] text-ink-soft max-w-[660px] mx-auto leading-[1.6]">
            A trusted partner for pastors, missionaries, and seminary students
            needing financial support.
          </p>
        </Wrap>
      </section>

      {/* OFFERS */}
      <section className="py-[100px] max-[980px]:py-16">
        <Wrap className="flex flex-col gap-[110px]">
          <Offer
            h2="Financial Support for Pastors and Missionaries"
            kicker="Honoring the Precious Call to Serve"
            copy="Many pastors struggle with day to day finances which can make ministry difficult. We provide direct financial aid so they can serve with less worry."
            items={[
              "Tuition assistance for accredited seminary programs",
              "Support through monthly stipends or one-time grants",
              'Helping emerging leaders say "yes" to the call of God',
            ]}
            label="Pastor · Family Portrait"
            image="/assets/family.png"
          />
          <Offer
            flip
            h2="Emergency Health Care Assistance"
            kicker="Caring for Those Who Carry the Burden"
            copy="Without adequate or no health insurance, medical emergencies can place a heavy burden. We provide financial assistance to help ensure they receive the care they need during life's most difficult moments."
            items={[
              "Coverage for unexpected medical emergencies",
              "Support available for ministry leaders and their families",
              "Practical help offered with compassion and confidentiality",
            ]}
            label="Care · Comfort"
            image="/assets/care-v2.png"
          />
          <Offer
            h2="Tuition Support for Pastor and Missionary Children"
            kicker="Blessing the Families Who Serve"
            copy="Tuition costs for pastors' and missionaries' children can be overwhelming. We offer financial support to help ease this burden and ensure their children have access to quality education."
            items={[
              "Contributions toward tax-advantaged 529 savings plans",
              "Designed to relieve long-term educational costs",
              "Supporting the next generation of faithful leaders",
            ]}
            label="Family · Children"
            image="/assets/family-2.png"
          />
          <Offer
            flip
            h2="Retirement Funds for Lifelong Ministry Leaders"
            kicker="Faithful to the Finish"
            copy="After years of service, many pastors and missionaries retire without sufficient savings. Through our support, we aim to help ease their financial burden so they can retire with dignity and peace of mind."
            items={[
              "Supplemental retirement assistance",
              "Prioritizing long-term, full-time ministry leaders",
              "A quiet affirmation: your lifetime of service matters",
            ]}
            label="Elder · Legacy"
            image="/assets/retired-leader.png"
          />
          <Offer
            h2="Support for Seminary Students"
            kicker="Meeting Needs. Lifting Burdens."
            copy="High tuition costs keep many from ministry training. We provide financial aid so future pastors can pursue their calling."
            items={[
              "Discretionary financial support for ministry families",
              "Designed to meet real-world, everyday ministry needs",
              "Frees leaders to serve without distraction or fear",
            ]}
            label="Seminary · Study"
            image="/assets/seminary.png"
          />
        </Wrap>
      </section>

      {/* PARTNER */}
      <section className="py-[100px] bg-cream-100">
        <Wrap>
          <div className="grid grid-cols-[1.2fr_1fr] max-[980px]:grid-cols-1 gap-[100px] max-[980px]:gap-10 items-start">
            <div>
              <Eyebrow className="mb-5">Our Approach</Eyebrow>
              <h2 className="font-serif font-medium text-[40px] text-evergreen-900 mb-6 tracking-[-0.012em]">
                Why Partner With Us?
              </h2>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-5 max-w-[540px]">
                We understand that supporting pastors and missionaries is a
                deeply personal and faith-driven decision. That&rsquo;s why we
                ensure every donation is stewarded responsibly, providing
                direct, meaningful impact to those who need it most.
              </p>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-5 max-w-[540px]">
                By partnering with us, you become part of a community committed
                to strengthening God&rsquo;s kingdom. Our mission is to remind
                these individuals that the Lord sees their labor and to support
                them financially with the love of Jesus Christ.
              </p>
              <ButtonLink href="/about" variant="ghost" arrow>
                Read More About Us
              </ButtonLink>
            </div>
            <div>
              <div className="aspect-[345/381] overflow-hidden rounded-[4px] shadow-[0_28px_60px_-34px_rgba(31,51,39,0.35)] mb-[14px]">
                <Placeholder label="Photo of Staff" />
              </div>
            </div>
          </div>
        </Wrap>
      </section>

      {/* STATS BAND */}
      <section className="py-[100px] text-center">
        <Wrap>
          <div className="flex justify-center gap-[110px] max-[980px]:gap-12 flex-wrap">
            <div>
              <div className="font-serif font-medium text-[52px] text-evergreen-800 tracking-[-0.01em] leading-none">
                21+
              </div>
              <div className="mt-[14px] text-[16px] text-ink-soft max-w-[220px] mx-auto">
                families, pastors and missionaries supported
              </div>
            </div>
            <div>
              <div className="font-serif font-medium text-[52px] text-evergreen-800 tracking-[-0.01em] leading-none">
                $200K+
              </div>
              <div className="mt-[14px] text-[16px] text-ink-soft max-w-[220px] mx-auto">
                dispersed in the last 5 years
              </div>
            </div>
            <div>
              <div className="font-serif font-medium text-[52px] text-evergreen-800 tracking-[-0.01em] leading-none">
                ∞
              </div>
              <div className="mt-[14px] text-[16px] text-ink-soft max-w-[220px] mx-auto">
                countless lives impacted through sustained ministry
              </div>
            </div>
          </div>
        </Wrap>
      </section>

      {/* CTA */}
      <CtaSection className="py-[100px] border-t border-rule" />

      <Footer />
    </>
  );
}
