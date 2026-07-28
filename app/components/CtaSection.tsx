import clsx from "clsx";
import Wrap from "./Wrap";
import { ButtonLink } from "./Button";
import { DONATE_LINK } from "../contstants";

export default function CtaSection({
  className,
  wrapClassName,
  headingClassName,
  donateHref = DONATE_LINK,
  contactHref = "/contact",
}: {
  className?: string;
  wrapClassName?: string;
  headingClassName?: string;
  donateHref?: string;
  contactHref?: string;
}) {
  return (
    <section className={className ?? "py-[100px]"} id="donate">
      <Wrap
        className={clsx(
          "grid grid-cols-[1.4fr_auto] max-[980px]:grid-cols-1 gap-12 max-[980px]:gap-7 items-end max-[980px]:items-start",
          wrapClassName
        )}
      >
        <h2
          className={clsx(
            "font-serif font-medium leading-[1.15] text-evergreen-900 tracking-[-0.012em] m-0",
            headingClassName ?? "text-[clamp(30px,3vw,42px)] max-w-[680px]"
          )}
        >
          Donate today to{" "}
          <em className="italic text-evergreen-700">
            encourage, refresh, and equip
          </em>{" "}
          ministry leaders for the road ahead.
        </h2>
        <div className="flex gap-3 flex-wrap">
          <ButtonLink href={donateHref} arrow newTab>
            Donate Now
          </ButtonLink>
          <ButtonLink href={contactHref} variant="ghost">
            Get in Touch
          </ButtonLink>
        </div>
      </Wrap>
    </section>
  );
}
