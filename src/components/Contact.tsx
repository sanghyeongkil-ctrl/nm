import { contactChannels } from "@/lib/site";
import ContactForm from "./ContactForm";
import { MailIcon, PhoneIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const channelIcon = {
  Email: MailIcon,
  Phone: PhoneIcon,
} as const;

export default function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="작업 문의"
      description="새로운 프로젝트, 협업, 채용 제안 모두 환영합니다. 편한 방법으로 연락 주세요."
      tone="canvas"
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <Reveal>
          <div className="space-y-4">
            {contactChannels.map((channel) => {
              const Icon =
                channelIcon[channel.label as keyof typeof channelIcon] ??
                MailIcon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="group block rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-lg hover:shadow-slate-900/5 md:p-7"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 p-2.5 text-brand-600">
                      <Icon />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                      {channel.label}
                    </span>
                  </div>
                  <p className="mt-4 text-lg font-bold text-ink-900 transition group-hover:text-brand-700">
                    {channel.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {channel.description}
                  </p>
                </a>
              );
            })}

            <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50/60 p-6 md:p-7">
              <p className="text-sm font-bold text-brand-800">
                이렇게 진행합니다
              </p>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink-700">
                <li>1. 문의 접수 후 1~2일 내 회신드립니다.</li>
                <li>2. 요구사항과 일정·범위를 함께 정리합니다.</li>
                <li>3. 견적과 산출물을 확정하고 착수합니다.</li>
              </ol>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
