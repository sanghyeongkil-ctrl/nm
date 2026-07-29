import Image from "next/image";
import { highlights, profile } from "@/lib/site";
import { ArrowIcon, iconMap } from "./Icons";
import Reveal from "./Reveal";

export default function Hero() {
  const [line1, line2] = profile.headline;
  const accentIndex = line2.indexOf(profile.headlineAccent);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-canvas pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* 배경 장식 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-24 -top-32 h-[36rem] w-[36rem] rounded-full bg-gradient-to-br from-brand-100 via-brand-50 to-transparent blur-2xl" />
        <div className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-brand-50/70 blur-3xl" />
        <svg
          className="absolute left-[46%] top-24 hidden h-24 w-24 text-brand-200 lg:block"
          viewBox="0 0 100 100"
          fill="currentColor"
        >
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: 5 }).map((__, col) => (
              <circle
                key={`${row}-${col}`}
                cx={8 + col * 20}
                cy={8 + row * 20}
                r="3.4"
              />
            )),
          )}
        </svg>
      </div>

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* 왼쪽: 카피 */}
          <div>
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-600 md:text-sm">
                Web &amp; App UI/UX Designer
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-[2.6rem] font-black leading-[1.12] tracking-tight text-ink-900 sm:text-6xl lg:text-[4.2rem]">
                {line1}
                <br />
                {accentIndex === 0 ? (
                  <>
                    <span className="text-brand-600">
                      {profile.headlineAccent}
                    </span>
                    {line2.slice(profile.headlineAccent.length)}
                  </>
                ) : (
                  line2
                )}
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-md text-base leading-[1.9] text-ink-500 md:text-lg">
                사용자 중심의 디자인으로
                <br />
                비즈니스의 가치를 높이는 웹과 앱을 만듭니다.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
                >
                  작업 문의하기
                  <span className="h-4 w-4 transition-transform group-hover:translate-x-1">
                    <ArrowIcon />
                  </span>
                </a>
                <a
                  href="#career"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-7 py-3.5 text-sm font-semibold text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
                >
                  경력 보기
                </a>
              </div>
            </Reveal>
          </div>

          {/* 오른쪽: 프로필 사진 */}
          <Reveal delay={200}>
            <HeroPhoto />
          </Reveal>
        </div>

        {/* 하단 하이라이트 카드 */}
        <Reveal delay={320}>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-slate-200/70 shadow-xl shadow-slate-900/5 sm:grid-cols-3 md:mt-20">
            {highlights.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <li
                  key={item.title}
                  className="flex items-center gap-4 bg-white/95 px-6 py-6 backdrop-blur md:px-8"
                >
                  <span className="h-9 w-9 shrink-0 text-brand-600">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.95rem] font-bold text-ink-900">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm text-ink-500">
                      {item.description}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** 히어로 우측: 원형 프레임 안의 프로필 사진 */
function HeroPhoto() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[16rem] sm:max-w-sm lg:max-w-lg">
      {/* 원형 프레임 */}
      <div className="absolute inset-4 rounded-full border border-brand-200/70" />
      <div className="absolute inset-10 overflow-hidden rounded-full bg-gradient-to-br from-brand-50 to-white shadow-2xl shadow-brand-900/10">
        <Image
          src="/profile.png"
          alt={`${profile.name} ${profile.role} 프로필 사진`}
          fill
          priority
          sizes="(min-width: 1024px) 512px, (min-width: 640px) 384px, 256px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
