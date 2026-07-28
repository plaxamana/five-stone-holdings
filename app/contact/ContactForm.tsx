"use client";

import { ButtonSubmit } from "../components/Button";

const fieldClass =
  "font-sans text-[15px] text-ink border border-rule rounded-lg bg-white px-4 py-[13px] outline-none transition-[border-color,box-shadow] duration-[180ms] placeholder:text-[#a9a296] focus:border-evergreen-700 focus:shadow-[0_0_0_3px_rgba(53,87,64,0.1)]";

export default function ContactForm() {
  return (
    <form
      className="max-w-[590px] mx-auto flex flex-col gap-7"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="flex flex-col gap-2">
        <label
          htmlFor="name"
          className="font-sans font-bold text-[13px] text-ink-soft tracking-[0.01em]"
        >
          Full Name
        </label>
        <input
          id="name"
          type="text"
          placeholder="Jane Smith"
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="email"
          className="font-sans font-bold text-[13px] text-ink-soft tracking-[0.01em]"
        >
          Email Address
        </label>
        <input
          id="email"
          type="email"
          placeholder="jane@example.com"
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="phone"
          className="font-sans font-bold text-[13px] text-ink-soft tracking-[0.01em]"
        >
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          placeholder="(555) 123-4567"
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="message"
          className="font-sans font-bold text-[13px] text-ink-soft tracking-[0.01em]"
        >
          Message
        </label>
        <textarea
          id="message"
          placeholder="Share what's on your heart..."
          className={`${fieldClass} resize-y min-h-[140px]`}
        />
      </div>
      <div className="flex justify-center mt-1">
        <ButtonSubmit arrow className="w-full justify-center h-[50px]">
          Send Message
        </ButtonSubmit>
      </div>
    </form>
  );
}
