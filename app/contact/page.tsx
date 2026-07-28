import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Wrap from "../components/Wrap";
import Eyebrow from "../components/Eyebrow";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — Five Stone Holdings",
};

export default function Contact() {
  return (
    <>
      <Nav active="contact" />

      {/* PAGE HERO */}
      <section className="py-[88px] pb-[72px] bg-cream-100 text-center">
        <Wrap>
          <Eyebrow className="justify-center mb-[22px]">
            Get in Touch
          </Eyebrow>
          <h1 className="font-serif font-medium text-[clamp(38px,4.2vw,56px)] leading-[1.05] tracking-[-0.015em] text-evergreen-900 mx-auto mb-5 max-w-[640px]">
            We&rsquo;d Love to Hear from You
          </h1>
          <p className="font-sans text-[17px] text-ink-soft max-w-[620px] mx-auto leading-[1.6]">
            Whether you have a question, a story to share, or simply want to
            learn more about how to partner with us — we&rsquo;re here and
            grateful you reached out.
          </p>
        </Wrap>
      </section>

      {/* FORM */}
      <section className="py-[100px] pb-[120px] max-[980px]:py-16 max-[980px]:pb-20">
        <Wrap>
          <ContactForm />
        </Wrap>
      </section>

      <Footer />
    </>
  );
}
