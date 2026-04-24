import { type ReactNode } from "react";
import clsx from "clsx";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={clsx(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={clsx(
          "mb-4 text-xs font-semibold uppercase tracking-[0.28em]",
          dark ? "text-champagne" : "text-gilt",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={clsx(
          "font-serif text-4xl font-medium leading-[0.95] text-balance md:text-6xl",
          dark ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </h2>
      {children ? (
        <p
          className={clsx(
            "mt-6 max-w-2xl text-base leading-8 md:text-lg",
            align === "center" && "mx-auto",
            dark ? "text-ivory/68" : "text-ink-soft/72",
          )}
        >
          {children}
        </p>
      ) : null}
    </div>
  );
}
