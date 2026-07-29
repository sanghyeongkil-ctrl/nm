"use client";

import { useState } from "react";
import { profile, projectTypes } from "@/lib/site";
import { ArrowIcon } from "./Icons";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-slate-400 transition focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-100";

const labelClass = "block text-sm font-semibold text-ink-700";

/**
 * 별도의 백엔드 없이 동작하도록, 입력값을 mailto 링크로 조합해
 * 사용자의 메일 클라이언트를 여는 방식입니다.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const company = String(form.get("company") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const type = String(form.get("type") ?? "").trim();
    const budget = String(form.get("budget") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const subject = `[작업문의] ${type || "프로젝트"} - ${name || "이름 미기재"}`;
    const body = [
      `이름: ${name}`,
      `회사/소속: ${company || "-"}`,
      `회신 이메일: ${email}`,
      `프로젝트 유형: ${type || "-"}`,
      `예상 일정/예산: ${budget || "-"}`,
      "",
      "문의 내용",
      "----------------------",
      message,
    ].join("\n");

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            이름 <span className="text-brand-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="홍길동"
            className={`mt-2 ${inputClass}`}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="company">
            회사 / 소속
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="회사명"
            className={`mt-2 ${inputClass}`}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="email">
            회신 받을 이메일 <span className="text-brand-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={`mt-2 ${inputClass}`}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="type">
            프로젝트 유형
          </label>
          <select
            id="type"
            name="type"
            defaultValue={projectTypes[0]}
            className={`mt-2 ${inputClass}`}
          >
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="budget">
            예상 일정 / 예산
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            placeholder="예) 8월 착수 · 6주 · 예산 협의 가능"
            className={`mt-2 ${inputClass}`}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="message">
            문의 내용 <span className="text-brand-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            placeholder="서비스 소개와 필요한 작업 범위를 알려주세요."
            className={`mt-2 resize-y ${inputClass}`}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-ink-500">
          전송 버튼을 누르면 작성한 내용이 담긴 메일 작성 창이 열립니다.
        </p>
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
        >
          문의 보내기
          <span className="h-4 w-4 transition-transform group-hover:translate-x-1">
            <ArrowIcon />
          </span>
        </button>
      </div>

      <p aria-live="polite" className="sr-only">
        {sent ? "메일 작성 창을 열었습니다." : ""}
      </p>

      {sent ? (
        <p className="mt-5 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-700">
          메일 작성 창을 열었습니다. 창이 열리지 않는다면{" "}
          <a
            href={`mailto:${profile.email}`}
            className="font-semibold underline underline-offset-2"
          >
            {profile.email}
          </a>{" "}
          로 직접 보내주세요.
        </p>
      ) : null}
    </form>
  );
}
