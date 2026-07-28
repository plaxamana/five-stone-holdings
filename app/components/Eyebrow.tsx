import clsx from "clsx";

export default function Eyebrow({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "dark";
}) {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-2.5 text-[12px] tracking-[0.22em] uppercase font-semibold",
        "before:content-[''] before:w-[28px] before:h-px before:bg-current before:inline-block",
        tone === "default" ? "text-evergreen-700" : "text-dark-accent",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Kicker({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "flex items-center gap-3 text-[12px] tracking-[0.22em] uppercase text-evergreen-700 font-semibold mb-[18px]",
        "before:content-[''] before:w-6 before:h-px before:bg-evergreen-700 before:inline-block",
        className
      )}
    >
      {children}
    </div>
  );
}
