# 온유한교회 공식 홈페이지

Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Lucide Icons로 구성한 온유한교회 공식 홈페이지 프로젝트입니다.

## 기술 스택

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Lucide Icons
- ESLint
- Prettier

## 실행

```bash
pnpm install
pnpm dev
```

## 디렉토리 구조

```txt
src/
  app/          App Router 라우트와 루트 레이아웃
  components/   공통 컴포넌트와 shadcn/ui 컴포넌트
  sections/     홈페이지 섹션 컴포넌트
  hooks/        커스텀 React 훅
  lib/          유틸 함수와 사이트 데이터
  types/        TypeScript 타입
  styles/       글로벌 스타일 보조 파일
  assets/       프로젝트 내부 에셋
```

## 디자인 기준

- Primary: `#1E88E5`
- Background: `#FAFAFA`
- Text: `#222222`
- Font: Pretendard
- Max width: `1280px`
- Mobile first

## 주요 명령어

```bash
pnpm lint
pnpm format
pnpm format:check
pnpm build
```
