/**
 * 포트폴리오에 노출되는 모든 텍스트/데이터의 단일 소스.
 * 내용을 바꾸고 싶으면 이 파일만 수정하면 됩니다.
 */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://uiux-designer-portfolio-ten.vercel.app";

export const profile = {
  name: "김도윤",
  nameEn: "Kim Doyun",
  role: "Web & App UI/UX Designer",
  roleKo: "웹앱 UI/UX 디자이너",
  years: "2년차",
  phone: "010-1111-2222",
  phoneHref: "tel:+821011112222",
  email: "design@naver.com",
  location: "Seoul, Korea",
  headline: ["사용자의 경험을", "디자인합니다."],
  headlineAccent: "디자인",
  summary:
    "사용자 중심의 디자인으로 비즈니스의 가치를 높이는 웹과 앱을 만듭니다.",
  intro: [
    "안녕하세요. 모바일 앱과 웹 서비스를 설계하는 2년차 UI/UX 디자이너 김도윤입니다.",
    "화면을 예쁘게 만드는 일보다, 사용자가 목적을 가장 빠르게 달성하도록 흐름을 정리하는 일에 더 많은 시간을 씁니다. 리서치에서 발견한 문제를 구조로 옮기고, 디자인 시스템으로 팀 전체가 같은 속도로 움직일 수 있게 만드는 것을 좋아합니다.",
    "개발자와의 협업을 전제로 컴포넌트 단위의 설계를 하고, 프로토타입으로 미리 검증한 뒤 화면을 확정합니다.",
  ],
} as const;

export type Highlight = {
  title: string;
  description: string;
  icon: "pen" | "layers" | "rocket";
};

export const highlights: Highlight[] = [
  {
    title: "UI/UX Design",
    description: "사용자 중심 설계",
    icon: "pen",
  },
  {
    title: "Design System",
    description: "일관성 있는 시스템 구축",
    icon: "layers",
  },
  {
    title: "Prototyping",
    description: "빠른 프로토타입 제작",
    icon: "rocket",
  },
];

export const stats = [
  { value: "2년+", label: "실무 경력" },
  { value: "12+", label: "참여 프로젝트" },
  { value: "180+", label: "설계한 화면" },
  { value: "1", label: "구축한 디자인 시스템" },
];

export const skills = [
  { group: "Design", items: ["Figma", "Sketch", "Adobe XD", "Photoshop", "Illustrator"] },
  { group: "Prototype", items: ["Figma Prototype", "ProtoPie", "Framer"] },
  { group: "Collaboration", items: ["Jira", "Notion", "Slack", "Zeplin"] },
  { group: "Plus", items: ["HTML/CSS", "디자인 토큰", "접근성(WCAG)"] },
];

export type EducationItem = {
  school: string;
  major: string;
  period: string;
  degree: string;
  details: string[];
};

export const education: EducationItem[] = [
  {
    school: "홍익대학교",
    major: "시각디자인학과",
    period: "2018 ~ 2022",
    degree: "학사 졸업",
    details: [
      "타이포그래피, 정보 디자인, 브랜드 아이덴티티 전공 과정 이수",
      "졸업 전시 - 모바일 서비스 UX 리디자인 프로젝트 진행",
      "디지털 프로덕트 디자인 스터디 운영",
    ],
  },
];

export type CareerItem = {
  company: string;
  position: string;
  period: string;
  current: boolean;
  summary: string;
  achievements: string[];
  tags: string[];
};

export const career: CareerItem[] = [
  {
    company: "ABC Studio",
    position: "UI/UX Designer",
    period: "2024 ~ 현재",
    current: true,
    summary:
      "모바일 앱과 웹 서비스의 UI/UX 설계를 담당하며, 디자인 시스템 구축과 프로토타이핑을 통해 팀의 디자인-개발 협업 속도를 끌어올렸습니다.",
    achievements: [
      "모바일 앱 UI/UX — 온보딩·결제·마이페이지 등 핵심 플로우를 재설계하고, 사용성 테스트 결과를 반영해 주요 화면의 이탈 구간을 개선했습니다.",
      "디자인 시스템 구축 — 컬러·타이포·스페이싱 토큰과 40여 개의 공용 컴포넌트를 정의해 신규 화면 제작 리드타임을 단축했습니다.",
      "프로토타이핑 — 개발 착수 전 인터랙티브 프로토타입으로 시나리오를 검증해, 구현 단계의 재작업을 줄였습니다.",
      "개발팀과 컴포넌트 네이밍·상태 정의를 함께 정리해 핸드오프 커뮤니케이션 비용을 낮췄습니다.",
    ],
    tags: ["Mobile App", "Design System", "Prototyping", "Usability Test"],
  },
];

export type NavItem = { href: string; label: string };

export const navItems: NavItem[] = [
  { href: "#about", label: "자기소개" },
  { href: "#education", label: "학력" },
  { href: "#career", label: "경력" },
  { href: "#contact", label: "작업문의" },
];

/** 작업문의 폼 전송 엔드포인트 (Formspree) */
export const contactEndpoint = "https://formspree.io/f/xdaqjere";

export const contactChannels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    description: "제안서·요구사항 정리 문서를 함께 보내주시면 좋습니다.",
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
    description: "평일 10:00 ~ 19:00 사이에 연락 가능합니다.",
  },
];

export const projectTypes = [
  "모바일 앱 UI/UX",
  "웹 서비스 UI/UX",
  "디자인 시스템 구축",
  "리디자인 / 개선",
  "프로토타입 제작",
  "기타",
];
