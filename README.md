# WebApp UI/UX Designer Portfolio

2년차 웹앱 UI/UX 디자이너(김도윤)의 원페이지 포트폴리오.

## 기술 스택

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4

## 사전 준비

Node.js **20.9 이상**이 필요합니다. ([nodejs.org](https://nodejs.org) LTS 권장)

```bash
node --version
```

## 실행

```bash
npm install
```

```bash
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

프로덕션 빌드:

```bash
npm run build
```

## 구조

```
src/
  app/
    layout.tsx            루트 레이아웃 · SEO 메타데이터 · JSON-LD
    page.tsx              원페이지 구성
    globals.css           Tailwind v4 테마 토큰 + 전역 스타일
    sitemap.ts            /sitemap.xml
    robots.ts             /robots.txt
    icon.tsx              파비콘 (동적 생성)
    opengraph-image.tsx   OG 이미지 (동적 생성, 1200x630)
  components/
    Header.tsx            스티키 헤더 · 모바일 메뉴 · 현재 섹션 하이라이트
    Hero.tsx              히어로 + 하이라이트 3종
    About.tsx             자기소개 · 연락처 · 스킬
    Education.tsx         학력
    Career.tsx            경력 (타임라인)
    Contact.tsx           작업문의
    ContactForm.tsx       문의 폼 (mailto 방식)
    Footer.tsx            푸터
    Section.tsx           섹션 공통 레이아웃
    Reveal.tsx            스크롤 진입 애니메이션
    Icons.tsx             인라인 SVG 아이콘
  lib/
    site.ts               모든 텍스트/데이터의 단일 소스
```

## 내용 수정

이름, 연락처, 학력, 경력 등 모든 문구는 [`src/lib/site.ts`](src/lib/site.ts) 한 곳에 모여 있습니다.
컴포넌트를 건드리지 않고 이 파일만 수정하면 됩니다.

## 프로필 사진 교체

현재 `public/profile.png` 는 시안 배너 이미지에서 인물 영역(원본 1536×1024 기준
`left 782, top 92, 520×520`)을 잘라 1000×1000으로 리사이즈한 것입니다.

다른 사진으로 바꾸려면 같은 경로에 덮어쓰면 됩니다.

- 파일명: `profile.png` (경로 `public/profile.png`)
- 권장: 정사각형 1:1, 최소 800×800, 인물이 상단 중앙에 오도록 크롭

히어로(원형 프레임)와 자기소개 프로필 카드 두 곳에서 같은 파일을 씁니다.
`next/image` 가 크기별로 자동 최적화하므로 원본 한 장만 넣으면 됩니다.

## SEO

- `metadata` API 기반 title/description/keywords, Open Graph, Twitter Card
- `Person` 스키마 JSON-LD
- `sitemap.xml`, `robots.txt` 자동 생성
- 시맨틱 마크업, `lang="ko"`, 본문 건너뛰기 링크, 포커스 링

배포 도메인이 정해지면 환경변수로 지정하세요. 미설정 시 `src/lib/site.ts`의 기본값이 쓰입니다.

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 문의 폼

[Formspree](https://formspree.io) 로 비동기 전송합니다. 엔드포인트는
[`src/lib/site.ts`](src/lib/site.ts) 의 `contactEndpoint` 한 곳에 있습니다.

- `Accept: application/json` 헤더를 보내 리다이렉트 대신 JSON 응답을 받고,
  페이지 이동 없이 폼 안에서 성공/실패를 표시합니다.
- `_subject` 를 조합해 수신 메일 제목을 `[작업문의] 유형 - 이름` 형태로 만듭니다.
- `_gotcha` 히든 필드로 스팸 봇을 걸러냅니다.
- `<form action method="POST">` 를 함께 지정해, JS 가 없으면 Formspree 로 직접
  POST 되는 폴백이 동작합니다.

수신 메일 주소와 스팸 필터 설정은 Formspree 대시보드에서 관리합니다.

## Vercel 배포

1. 이 디렉터리를 Git 저장소로 만들어 GitHub에 푸시
2. [vercel.com/new](https://vercel.com/new) 에서 저장소 임포트 (프레임워크 자동 인식)
3. Environment Variables 에 `NEXT_PUBLIC_SITE_URL` 추가
4. Deploy

CLI로 배포하려면:

```bash
npx vercel
```
