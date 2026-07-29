import { career } from "@/lib/site";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Career() {
  return (
    <Section
      id="career"
      eyebrow="Career"
      title="경력"
      description="모바일 앱 UI/UX 설계부터 디자인 시스템 구축, 프로토타이핑까지 담당하고 있습니다."
    >
      <ol className="relative space-y-10 border-l border-slate-200 pl-7 md:pl-10">
        {career.map((item, index) => (
          <li key={item.company} className="relative">
            {/* 타임라인 점 */}
            <span
              aria-hidden="true"
              className={`absolute -left-[2.05rem] top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full md:-left-[2.8rem] ${
                item.current ? "bg-brand-600" : "bg-slate-300"
              }`}
            >
              {item.current ? (
                <span className="absolute h-3.5 w-3.5 animate-ping rounded-full bg-brand-500/60" />
              ) : null}
            </span>

            <Reveal delay={index * 100}>
              <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-brand-200 hover:shadow-lg hover:shadow-slate-900/5 md:p-9">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-bold text-ink-900 md:text-2xl">
                      {item.company}
                    </h3>
                    {item.current ? (
                      <span className="rounded-full bg-brand-600 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white">
                        재직중
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm font-semibold text-ink-500">
                    {item.period}
                  </p>
                </div>

                <p className="mt-2 text-base font-medium text-brand-700">
                  {item.position}
                </p>

                <p className="mt-5 text-[0.95rem] leading-[1.9] text-ink-700">
                  {item.summary}
                </p>

                <ul className="mt-7 space-y-4 border-t border-slate-100 pt-7">
                  {item.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400"
                      />
                      <span className="text-[0.95rem] leading-[1.85] text-ink-700">
                        {achievement}
                      </span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-canvas px-3 py-1.5 text-xs font-medium text-ink-700"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
