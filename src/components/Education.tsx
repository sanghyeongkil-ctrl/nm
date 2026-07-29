import { education } from "@/lib/site";
import { CheckIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="학력"
      description="시각디자인 전공에서 다진 조형 감각을 디지털 프로덕트 설계로 이어가고 있습니다."
      tone="canvas"
    >
      <ul className="space-y-6">
        {education.map((item, index) => (
          <li key={item.school}>
            <Reveal delay={index * 100}>
              <article className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:border-brand-200 hover:shadow-lg hover:shadow-slate-900/5 md:p-9">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-ink-900 md:text-2xl">
                      {item.school}
                    </h3>
                    <p className="mt-2 text-base text-ink-700">
                      {item.major}
                      <span className="mx-2 text-slate-300">·</span>
                      <span className="text-ink-500">{item.degree}</span>
                    </p>
                  </div>
                  <p className="inline-flex shrink-0 items-center rounded-full bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700">
                    {item.period}
                  </p>
                </div>

                <ul className="mt-7 space-y-3 border-t border-slate-100 pt-7">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span className="mt-1 h-4 w-4 shrink-0 text-brand-600">
                        <CheckIcon />
                      </span>
                      <span className="text-[0.95rem] leading-relaxed text-ink-700">
                        {detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
