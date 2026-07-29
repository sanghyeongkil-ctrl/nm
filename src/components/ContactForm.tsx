"use client";

import { useState } from "react";
import { contactEndpoint, profile, projectTypes } from "@/lib/site";
import { ArrowIcon, CheckIcon } from "./Icons";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-slate-400 transition focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-100 disabled:bg-slate-50 disabled:text-ink-500";

const labelClass = "block text-sm font-semibold text-ink-700";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Formspree 로 비동기 전송합니다. 페이지 이동 없이 결과를 폼 안에서 보여줍니다.
 * (Accept: application/json 을 보내야 Formspree 가 리다이렉트 대신 JSON 을 응답합니다.)
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const submitting = status === "submitting";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    // 받은 메일에서 바로 알아볼 수 있도록 제목을 구성
    const name = String(data.get("name") ?? "").trim();
    const type = String(data.get("type") ?? "").trim();
    data.set("_subject", `[작업문의] ${type || "프로젝트"} - ${name || "이름 미기재"}`);

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch(contactEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        form.reset();
        setStatus("success");
        return;
      }

      const body = (await res.json().catch(() => null)) as {
        errors?: { message?: string }[];
      } | null;

      const detail = body?.errors
        ?.map((e) => e.message)
        .filter(Boolean)
        .join(" ");

      setErrorMessage(detail || `전송에 실패했습니다. (HTTP ${res.status})`);
      setStatus("error");
    } catch {
      setErrorMessage("네트워크 오류로 전송하지 못했습니다.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[28rem] flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-9 text-center shadow-sm">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 p-3.5 text-brand-600">
          <CheckIcon />
        </span>
        <p className="mt-6 text-xl font-bold text-ink-900">
          문의가 전송되었습니다
        </p>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-500">
          보내주신 내용을 확인한 뒤 1~2일 내로 회신드리겠습니다. 감사합니다.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
        >
          새 문의 작성하기
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      action={contactEndpoint}
      method="POST"
      className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-9"
    >
      {/* 스팸 봇 트랩 - 사람에게는 보이지 않습니다 */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <fieldset disabled={submitting} className="contents">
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
            보내주신 내용은 {profile.email} 로 전달됩니다.
          </p>
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "전송 중…" : "문의 보내기"}
            {submitting ? null : (
              <span className="h-4 w-4 transition-transform group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            )}
          </button>
        </div>
      </fieldset>

      <p aria-live="polite" className="sr-only">
        {submitting ? "문의를 전송하고 있습니다." : ""}
        {status === "error" ? `전송 실패. ${errorMessage}` : ""}
      </p>

      {status === "error" ? (
        <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage} 계속 실패하면{" "}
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
