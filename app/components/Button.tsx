import Link from "next/link";
import clsx from "clsx";

const base =
  "group inline-flex items-center gap-2.5 h-[46px] px-[22px] rounded-full font-sans text-[14.5px] font-semibold tracking-[0.01em] cursor-pointer border border-transparent transition duration-200 ease-out";

const variants = {
  primary:
    "bg-evergreen-800 text-cream-50 shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_22px_-10px_rgba(31,51,39,0.45)] hover:bg-evergreen-900 hover:-translate-y-px",
  ghost:
    "bg-transparent text-evergreen-900 border-evergreen-700 hover:bg-evergreen-800 hover:text-cream-50",
};

function Arrow() {
  return (
    <span className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]">
      →
    </span>
  );
}

type Variant = keyof typeof variants;

export function ButtonLink({
  href,
  variant = "primary",
  arrow = false,
  newTab = false,
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  arrow?: boolean;
  newTab?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={clsx(base, variants[variant], className)}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function ButtonSubmit({
  variant = "primary",
  arrow = false,
  className,
  children,
}: {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      className={clsx(base, variants[variant], className)}
    >
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
