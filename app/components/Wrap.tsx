import clsx from "clsx";

export default function Wrap({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "mx-auto max-w-[1240px] px-[80px] max-[980px]:px-[28px]",
        className
      )}
    >
      {children}
    </div>
  );
}
