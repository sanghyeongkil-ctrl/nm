import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  tone?: "light" | "canvas";
};

export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  tone = "light",
}: SectionProps) {
  return (
    <section
      id={id}
      className={
        tone === "canvas"
          ? "bg-canvas py-20 md:py-28"
          : "bg-white py-20 md:py-28"
      }
    >
      <div className="container-page">
        <Reveal>
          <header className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
              {eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink-900 md:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-base leading-relaxed text-ink-500 md:text-lg">
                {description}
              </p>
            ) : null}
          </header>
        </Reveal>

        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
