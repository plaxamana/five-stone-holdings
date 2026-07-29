import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Wrap from "./components/Wrap";
import Eyebrow, { Kicker } from "./components/Eyebrow";
import { ButtonLink } from "./components/Button";
import CtaSection from "./components/CtaSection";
import Image from "next/image";
import { DONATE_LINK } from "./contstants";

function Stat({
  num,
  suffix,
  label,
  first,
}: {
  num: string;
  suffix: string;
  label: string;
  first?: boolean;
}) {
  return (
    <div
      className={
        first
          ? "pl-2 max-[640px]:pl-0 max-[640px]:text-center"
          : "pl-2 border-l border-rule max-[980px]:border-l-0 pl-[22px] max-[980px]:pl-2 max-[640px]:pl-0 max-[640px]:text-center"
      }
    >
      <div className="font-serif font-medium text-[42px] leading-none text-evergreen-800 tracking-[-0.01em]">
        {num}
        <em className="italic text-[0.7em] text-evergreen-700 ml-0.5">
          {suffix}
        </em>
      </div>
      <div className="mt-[10px] text-[13px] tracking-[0.08em] uppercase text-muted font-medium">
        {label}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav active="home" />

      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-20 max-[980px]:pt-14 max-[980px]:pb-12">
        <Wrap className="grid grid-cols-[1.05fr_1fr] max-[980px]:grid-cols-1 gap-20 max-[980px]:gap-12 items-center">
          <div>
            <Eyebrow className="mb-7">
              A Quiet Ministry of Encouragement
            </Eyebrow>
            <h1 className="font-serif font-medium text-[clamp(48px,5.6vw,80px)] leading-[1.02] tracking-[-0.018em] text-evergreen-900 m-0 mb-7">
              Refreshing the
              <br />
              <em className="italic font-medium text-evergreen-700">
                hearts of the saints.
              </em>
            </h1>
            <p className="text-[19px] leading-[1.6] text-ink-soft max-w-[520px] mb-[38px]">
              Five Stone Holdings provides quiet, faithful financial support to
              pastors, missionaries, and seminary students — so the ones who
              carry the Gospel forward never have to carry it alone.
            </p>
            <div className="flex gap-3.5 items-center flex-wrap">
              <ButtonLink href={DONATE_LINK} arrow newTab>
                Donate Now
              </ButtonLink>
              <ButtonLink href="#story" variant="ghost">
                Read Our Story
              </ButtonLink>
            </div>
            <div className="mt-[18px] pl-[18px] border-l-2 border-evergreen-700 font-serif italic text-[18px] text-ink-soft leading-[1.45] max-w-[460px]">
              “I have derived much joy and comfort from your love, my brother,
              because the hearts of the saints have been refreshed through you.”
              <cite className="block not-italic font-sans text-[12px] tracking-[0.15em] uppercase text-muted mt-2">
                Philemon 1:7
              </cite>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/assets/hero-right-image-container.png"
              alt="Pastoral Family Portrait"
              width={1056}
              height={1216}
              priority
              className="w-full h-auto"
            />
          </div>
        </Wrap>
      </section>

      {/* STATS */}
      <section className="border-t border-b border-rule bg-cream-100">
        <Wrap className="grid grid-cols-4 max-[980px]:grid-cols-2 max-[640px]:grid-cols-1 py-[38px] gap-6 max-[980px]:gap-x-6 max-[980px]:gap-y-8 max-[640px]:gap-y-7 max-[640px]:justify-items-center">
          <Stat first num="21" suffix="+" label="Ministry Families Supported" />
          <Stat num="$250K" suffix="+" label="Distributed in Assistance" />
          <Stat num="14" suffix="yrs" label="Walking Alongside Leaders" />
          <Stat num="100" suffix="%" label="Of Gifts to Ministry Care" />
        </Wrap>
      </section>

      {/* STORY */}
      <section className="py-[120px] max-[980px]:py-[72px]" id="story">
        <Wrap>
          <div className="grid grid-cols-[1.1fr_1fr] max-[980px]:grid-cols-1 gap-[110px] max-[980px]:gap-10 items-center">
            <div>
              <Kicker>The Precious Call to Serve</Kicker>
              <h2 className="font-serif font-medium text-[44px] leading-[1.08] tracking-[-0.012em] text-evergreen-900 mb-[22px]">
                The faithful answer the call — but rarely walk an{" "}
                <em className="italic text-evergreen-700">easy road.</em>
              </h2>
              <p className="text-[17.5px] leading-[1.72] text-ink-soft mb-4 max-w-[520px]">
                Many pastors and missionaries have given their lives to
                ministry. Yet financial challenges quietly weigh on their
                journey — rent, seminary tuition, healthcare, unexpected
                emergencies.
              </p>
              <p className="text-[17.5px] leading-[1.72] text-ink-soft mb-4 max-w-[520px]">
                Without support, they may face hard choices: postponing the
                work, bearing heavy burdens alone, or stepping away from the
                very calling that defines them. Your generosity helps lighten
                the load.
              </p>
            </div>
            <div className="aspect-square overflow-hidden rounded-[4px] shadow-[0_28px_60px_-34px_rgba(31,51,39,0.35)]">
              <Image
                src="/assets/open-bible.jpg"
                alt="Hands over an open Bible"
                width={1000}
                height={1000}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mt-[130px] max-[980px]:mt-20 grid grid-cols-[1fr_1.1fr] max-[980px]:grid-cols-1 gap-[110px] max-[980px]:gap-10 items-center">
            <div className="order-2 max-[980px]:order-none">
              <Kicker>Effecting Kingdom Work</Kicker>
              <h2 className="font-serif font-medium text-[44px] leading-[1.08] tracking-[-0.012em] text-evergreen-900 mb-[22px]">
                A pastor’s heart is to{" "}
                <em className="italic text-evergreen-700">
                  care for those entrusted
                </em>{" "}
                to them.
              </h2>
              <p className="text-[17.5px] leading-[1.72] text-ink-soft mb-4 max-w-[520px]">
                Yet many face quiet financial burdens — rent, seminary costs,
                medical bills. Five Stone exists to lessen the weight of those
                distractions, so leaders can stay present where the Lord has
                placed them.
              </p>
              <p className="text-[17.5px] leading-[1.72] text-ink-soft mb-4 max-w-[520px]">
                We give in confidence, in confidentiality, and in long
                relationship — standing in the gap so the Gospel goes forward
                without fracture.
              </p>
            </div>
            <div className="order-1 max-[980px]:order-none aspect-square overflow-hidden rounded-[4px] shadow-[0_28px_60px_-34px_rgba(31,51,39,0.35)]">
              <Image
                src="/assets/chapel.jpg"
                alt="Country chapel in morning light"
                width={1000}
                height={1000}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Wrap>
      </section>

      {/* VALUES */}
      <section className="relative bg-evergreen-900 text-[#f3ecd9] py-[130px] max-[980px]:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1100px_600px_at_80%_-20%,rgba(255,255,255,0.05),transparent_60%),radial-gradient(900px_500px_at_0%_110%,rgba(176,138,62,0.08),transparent_60%)]" />
        <Wrap className="relative">
          <div className="relative text-center mb-20">
            <Eyebrow tone="dark" className="justify-center mb-0">
              How We Give
            </Eyebrow>
            <h2 className="mt-7 font-serif font-medium italic text-[clamp(36px,4vw,54px)] leading-[1.15] text-dark-fg max-w-[820px] mx-auto tracking-[-0.005em]">
              Generosity that is steady, prayerful, and rooted in long
              relationship.
            </h2>
          </div>
          <div className="relative grid grid-cols-3 max-[980px]:grid-cols-1 gap-14 max-[980px]:gap-10">
            <article className="border-t border-[rgba(246,239,220,0.18)] pt-7">
              <div className="font-serif italic text-[18px] text-dark-accent mb-4 tracking-[0.05em]">
                i.
              </div>
              <h3 className="font-serif font-medium text-[28px] leading-[1.18] text-dark-fg mb-[14px] tracking-[-0.005em]">
                Generosity that Refreshes
              </h3>
              <p className="text-dark-fg-soft text-[15.5px] leading-[1.66] m-0">
                Practical assistance — from monthly support to emergency
                healthcare — that lets ministry families breathe and continue
                their work without fear.
              </p>
            </article>
            <article className="border-t border-[rgba(246,239,220,0.18)] pt-7">
              <div className="font-serif italic text-[18px] text-dark-accent mb-4 tracking-[0.05em]">
                ii.
              </div>
              <h3 className="font-serif font-medium text-[28px] leading-[1.18] text-dark-fg mb-[14px] tracking-[-0.005em]">
                Encouragement Through Community
              </h3>
              <p className="text-dark-fg-soft text-[15.5px] leading-[1.66] m-0">
                No one in ministry should walk alone. We come alongside leaders
                with prayer, friendship, and quiet faithfulness over years, not
                seasons.
              </p>
            </article>
            <article className="border-t border-[rgba(246,239,220,0.18)] pt-7">
              <div className="font-serif italic text-[18px] text-dark-accent mb-4 tracking-[0.05em]">
                iii.
              </div>
              <h3 className="font-serif font-medium text-[28px] leading-[1.18] text-dark-fg mb-[14px] tracking-[-0.005em]">
                Faithful Stewardship
              </h3>
              <p className="text-dark-fg-soft text-[15.5px] leading-[1.66] m-0">
                Every gift is given carefully and confidentially — entrusted as
                the Lord provides, accounted for as if it were the last we’d
                ever give.
              </p>
            </article>
          </div>
        </Wrap>
      </section>

      {/* VERSE PULL */}
      <section className="py-[130px] max-[980px]:py-20 text-center bg-cream-100 border-b border-rule">
        <Wrap>
          <blockquote className="max-w-[920px] mx-auto font-serif italic text-[clamp(28px,2.4vw,36px)] leading-[1.4] text-ink tracking-[-0.004em] before:content-['“'] before:block before:text-[96px] before:leading-[0.4] before:text-evergreen-700 before:mb-7 before:font-medium">
            Our heart is to remind pastors and missionaries that their quiet
            faithfulness has not gone unnoticed — that the Lord sees, remembers,
            and cares for their every need.
            <cite className="block not-italic font-sans text-[12px] tracking-[0.22em] uppercase text-evergreen-800 font-semibold mt-8">
              — Philemon 1:7
            </cite>
          </blockquote>
        </Wrap>
      </section>

      {/* CTA */}
      <CtaSection
        // className="py-[110px] pb-[120px] max-[980px]:py-16 max-[980px]:pb-20 bg-cream-50"
        // wrapClassName="border-t border-rule pt-16"
        // headingClassName="text-[clamp(34px,3.4vw,48px)] max-w-[720px]"
        contactHref="/contact"
      />

      <Footer />
    </>
  );
}
