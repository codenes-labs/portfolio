type SectionHeadingProps = {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: string;
  tone?: "default" | "ink";
};

export function SectionHeading({
  id,
  index,
  label,
  title,
  intro,
  tone = "default",
}: SectionHeadingProps) {
  return (
    <header className="mb-10 max-w-2xl">
      <p className="section-label">
        {index} · {label}
      </p>
      <h2
        id={id}
        className="mt-3 text-[1.625rem] leading-[1.1] font-extrabold break-words sm:text-3xl md:text-5xl"
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-4 max-w-[65ch] ${tone === "ink" ? "text-ink-muted" : "text-muted-foreground"}`}
        >
          {intro}
        </p>
      ) : null}
    </header>
  );
}
