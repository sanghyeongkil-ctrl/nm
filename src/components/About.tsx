import Image from "next/image";
import { profile, skills, stats } from "@/lib/site";
import { MailIcon, PhoneIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title={
        <>
          {profile.years} {profile.roleKo},
          <br />
          {profile.name}입니다.
        </>
      }
      description="문제를 정의하고, 구조를 설계하고, 검증까지 마친 화면을 전달합니다."
    >
      <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        {/* 소개 문단 */}
        <Reveal>
          <div className="space-y-5">
            {profile.intro.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[0.98rem] leading-[1.95] text-ink-700 md:text-base"
              >
                {paragraph}
              </p>
            ))}

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-sm text-ink-500">{stat.label}</dt>
                  <dd className="mt-1.5 text-2xl font-bold text-ink-900 md:text-[1.75rem]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* 프로필 카드 */}
        <Reveal delay={120}>
          <div className="rounded-3xl border border-slate-200 bg-canvas p-7 md:p-8">
            <div className="flex items-center gap-4">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-brand-100">
                <Image
                  src="/profile.png"
                  alt={`${profile.name} 프로필 사진`}
                  fill
                  sizes="56px"
                  className="object-cover object-top"
                />
              </span>
              <div>
                <p className="text-lg font-bold text-ink-900">{profile.name}</p>
                <p className="mt-0.5 text-sm text-ink-500">{profile.role}</p>
              </div>
            </div>

            <ul className="mt-7 space-y-3 border-t border-slate-200 pt-7">
              <li>
                <a
                  href={profile.phoneHref}
                  className="group flex items-center gap-3 text-sm text-ink-700 transition hover:text-brand-700"
                >
                  <span className="h-5 w-5 text-brand-600">
                    <PhoneIcon />
                  </span>
                  <span className="font-medium">{profile.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3 text-sm text-ink-700 transition hover:text-brand-700"
                >
                  <span className="h-5 w-5 text-brand-600">
                    <MailIcon />
                  </span>
                  <span className="font-medium">{profile.email}</span>
                </a>
              </li>
            </ul>

            <div className="mt-7 space-y-5 border-t border-slate-200 pt-7">
              {skills.map((skill) => (
                <div key={skill.group}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                    {skill.group}
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {skill.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-ink-700"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
