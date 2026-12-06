interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: string;
  theme?: "dark" | "light";
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  theme = "dark",
  align = "left",
}: SectionHeadingProps) {
  const isLight = theme === "light";
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignClass}`} data-reveal="up" data-reveal-delay="1">
      <p
        data-reveal-heading-part="eyebrow"
        className={`text-xs font-semibold uppercase tracking-[0.26em] ${
          isLight ? "text-gold-500" : "text-gold-300"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        data-reveal-heading-part="title"
        className={`mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          isLight ? "text-navy-900" : "text-ivory-50"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          data-reveal-heading-part="intro"
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isLight ? "text-ink-600" : "text-ivory-200/80"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
