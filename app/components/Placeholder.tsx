import clsx from "clsx";

export default function Placeholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "w-full h-full grid place-items-center text-evergreen-800 font-mono text-[11.5px] tracking-[0.12em] uppercase bg-cream-200",
        "[background-image:repeating-linear-gradient(135deg,var(--color-cream-200)_0_14px,var(--color-cream-300)_14px_15px)]",
        className
      )}
    >
      <span className="bg-[rgba(251,247,239,0.85)] px-[14px] py-2 border border-[rgba(31,51,39,0.12)] rounded-sm">
        {label}
      </span>
    </div>
  );
}
