import { ImageResponse } from "next/og";
import { profile } from "@/lib/site";

export const alt = `${profile.nameEn} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * next/og 의 기본 폰트는 라틴 글리프만 포함하므로 영문 카피만 사용합니다.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#f6f7fb",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -120,
            width: 620,
            height: 620,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #e4e5ff 0%, #f6f7fb 70%)",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 6,
            color: "#4f46e5",
            fontWeight: 700,
          }}
        >
          WEB &amp; APP UI/UX DESIGNER
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 92,
            fontWeight: 700,
            color: "#111827",
            marginTop: 28,
            lineHeight: 1.1,
          }}
        >
          {profile.nameEn}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#6b7280",
            marginTop: 24,
            maxWidth: 820,
          }}
        >
          Designing digital products that make business valuable.
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 56 }}>
          {["UI/UX Design", "Design System", "Prototyping"].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                padding: "14px 26px",
                borderRadius: 999,
                background: "#ffffff",
                border: "1px solid #e4e5ff",
                color: "#453cc4",
                fontSize: 26,
                fontWeight: 600,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
