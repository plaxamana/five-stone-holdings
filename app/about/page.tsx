import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Wrap from "../components/Wrap";
import Eyebrow, { Kicker } from "../components/Eyebrow";
import Placeholder from "../components/Placeholder";
import CtaSection from "../components/CtaSection";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About — Five Stone Holdings",
};

export default function About() {
  return (
    <>
      <Nav active="about" />

      {/* PAGE HERO */}
      <section className="py-[88px] pb-[72px] bg-cream-100 text-center">
        <Wrap>
          <Eyebrow className="justify-center mb-[22px]">Our Story</Eyebrow>
          <h1 className="font-serif font-medium text-[clamp(38px,4.2vw,56px)] leading-[1.05] tracking-[-0.015em] text-evergreen-900 mx-auto mb-5 max-w-[760px]">
            About Five Stone Holdings
          </h1>
        </Wrap>
      </section>

      {/* STORY */}
      <section className="py-[110px] max-[980px]:py-[72px]">
        <Wrap>
          <div className="grid grid-cols-[1.1fr_1fr] max-[980px]:grid-cols-1 gap-[100px] max-[980px]:gap-10 items-center">
            <div>
              <Kicker>Why We Exist</Kicker>
              <h2 className="font-serif font-medium text-[38px] leading-[1.1] tracking-[-0.012em] text-evergreen-900 mb-5">
                A quiet burden, <em className="italic text-evergreen-700">carried alone too often.</em>
              </h2>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-4 max-w-[520px]">
                It&rsquo;s not always visible, but many pastors, missionaries,
                and seminary students carry a quiet financial burden.
                They&rsquo;ve said &ldquo;yes&rdquo; to a life of service —
                often at great personal cost. While their work is vital to
                the Church, consistent financial support is often difficult
                to find.
              </p>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-4 max-w-[520px]">
                For those who want to help, it&rsquo;s easy to feel uncertain.
                You may wonder if your gift will truly make a difference — or
                if it will align with your faith and values.
              </p>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-4 max-w-[520px]">
                At Five Stone Holdings, we understand that desire to give with
                confidence. You want your generosity to have a lasting impact
                — to strengthen those who are strengthening the Church of
                Jesus Christ. That&rsquo;s why we exist: to stand in the gap
                for those faithfully living out their calling.
              </p>
            </div>
            <div className="aspect-square overflow-hidden rounded-[4px] shadow-[0_28px_60px_-34px_rgba(31,51,39,0.35)]">
              <Placeholder label="Happy Team · Founders" />
            </div>
          </div>

          <div className="mt-[130px] max-[980px]:mt-10 grid grid-cols-[1fr_1.1fr] max-[980px]:grid-cols-1 gap-[100px] max-[980px]:gap-10 items-center">
            <div className="order-2 max-[980px]:order-none">
              <Kicker>How It Began</Kicker>
              <h2 className="font-serif font-medium text-[38px] leading-[1.1] tracking-[-0.012em] text-evergreen-900 mb-5">
                Five Stone began with <em className="italic text-evergreen-700">a quiet conviction.</em>
              </h2>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-4 max-w-[520px]">
                Five Stone began with a quiet conviction during a church
                mentoring trip to Brazil. After returning home, Asa and Donna
                felt led to begin supporting pastors — not with the goal of
                changing their financial situations entirely, but as a
                reminder that the Lord sees their labor and to, in the words
                of Philemon 1:7, &ldquo;refresh the hearts of the
                saints.&rdquo;
              </p>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-4 max-w-[520px]">
                What started as anonymous monthly support to one pastor
                quickly grew. First one, then two, then three — until Asa and
                Donna realized they weren&rsquo;t alone in this conviction. In
                2020, they officially established Five Stone Holdings as a
                nonprofit organization, inviting others with the same heart
                to join in.
              </p>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-4 max-w-[520px]">
                Since then, God has multiplied the work. As of April 2025,
                Five Stone has supported over 21 ministry families,
                distributed over $250,000 in financial assistance.
              </p>
            </div>
            <div className="order-1 max-[980px]:order-none aspect-square overflow-hidden rounded-[4px] shadow-[0_28px_60px_-34px_rgba(31,51,39,0.35)]">
              <Placeholder label="Ministry Family Portrait" />
            </div>
          </div>
        </Wrap>
      </section>

      {/* WHAT WE DO */}
      <section className="pb-[110px]">
        <Wrap>
          <div className="grid grid-cols-[1fr_1fr] max-[980px]:grid-cols-1 gap-[100px] max-[980px]:gap-10 items-center">
            <div className="max-w-[520px]">
              <Eyebrow>What We Do</Eyebrow>
              <h2 className="font-serif font-medium text-[32px] text-evergreen-900 mt-[18px] mb-[22px] tracking-[-0.01em]">
                Practical support,{" "}
                <em className="italic text-evergreen-700">
                  rooted in relationship.
                </em>
              </h2>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-4">
                From retirement funds and seminary tuition to emergency
                healthcare and education savings plans, we provide practical
                support to those serving on the front lines of the Gospel.
              </p>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-4">
                Our work is rooted in relationship, sustained by prayer, and
                driven by the conviction that no one in ministry should walk
                alone.
              </p>
            </div>
            <div className="aspect-square overflow-hidden rounded-[4px] shadow-[0_28px_60px_-34px_rgba(31,51,39,0.35)]">
              <Image
                src="/assets/relationship.jpg"
                alt="Practical support rooted in relationship"
                width={1000}
                height={1000}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Wrap>
      </section>

      <div className="h-px bg-rule max-w-[1240px] mx-auto" />

      {/* VERSE */}
      <section className="py-[110px] text-center bg-cream-100">
        <Wrap>
          <blockquote className="max-w-[900px] mx-auto font-serif italic text-[clamp(24px,2.2vw,32px)] leading-[1.4] text-ink tracking-[-0.004em] before:content-['“'] before:block before:text-[80px] before:leading-[0.4] before:text-evergreen-700 before:mb-6 before:font-medium">
            Our heart is to remind pastors and missionaries that their quiet
            faithfulness has not gone unnoticed — that the Lord sees,
            remembers, and cares for their every need. In all we do, our aim
            is to &ldquo;refresh the hearts of the saints&rdquo; (Philemon
            1:7).
          </blockquote>
        </Wrap>
      </section>

      {/* TEAM HEAD */}
      <div className="text-center pt-[100px]">
        <Wrap>
          <h2 className="font-serif font-medium text-[clamp(32px,3.4vw,44px)] text-evergreen-900 tracking-[-0.01em] m-0">
            Our Team
          </h2>
        </Wrap>
      </div>

      {/* TEAM */}
      <section className="pt-14 pb-[120px]">
        <Wrap>
          <div className="grid grid-cols-[1fr_1.15fr] max-[980px]:grid-cols-1 gap-[100px] max-[980px]:gap-10 items-start">
            <div className="aspect-square overflow-hidden rounded-[4px] shadow-[0_28px_60px_-34px_rgba(31,51,39,0.35)]">
              <Placeholder label="Picture of Founders" />
            </div>
            <div>
              <Kicker>The Story of Five Stone</Kicker>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-[18px] max-w-[520px]">
                The story of Five Stone Holdings began quietly in 2011.
              </p>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-[18px] max-w-[520px]">
                It wasn&rsquo;t a formal organization — just two people
                responding to a clear calling from the Lord, shaped by a
                personal family vision. At the time, we had close friends in
                ministry — pastors and missionaries who had given their lives
                to the Gospel but were quietly struggling to make ends meet.
                Moved by friendship, faith, and a conviction sparked during a
                mentoring trip to Brazil, we began supporting them
                anonymously.
              </p>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-[18px] max-w-[520px]">
                For nearly a decade, this ministry remained behind the
                scenes. But in 2020, we launched Five Stone Holdings as an
                official nonprofit — inviting others to join us in the
                mission.
              </p>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-[18px] max-w-[520px]">
                While we don&rsquo;t hold formal credentials, we&rsquo;ve
                spent over 14 years walking alongside ministry families —
                listening, learning, and giving in quiet faithfulness.
              </p>
              <p className="text-[17px] leading-[1.72] text-ink-soft mb-[18px] max-w-[520px]">
                That&rsquo;s what drives us. We believe supporting ministry
                leaders isn&rsquo;t just generous — it&rsquo;s a calling. One
                rooted deeply in our family&rsquo;s conviction that marriage,
                family, and faith matter most. And as long as God provides,
                we&rsquo;re committed to ensuring that no pastor, missionary,
                or seminary student carries the weight of their calling
                alone.
              </p>
              <div className="mt-7">
                <div className="font-sans font-bold text-[19px] text-evergreen-900">
                  Donna &amp; Asa Yi
                </div>
                <div className="font-serif italic text-[18px] text-muted mt-0.5">
                  Founders
                </div>
              </div>
            </div>
          </div>
        </Wrap>
      </section>

      {/* CTA */}
      <CtaSection />

      <Footer />
    </>
  );
}
