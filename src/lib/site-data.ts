import type {
  ChurchNews,
  IdentityPoint,
  NavItem,
  WorshipSchedule,
} from "@/types/site";

export const navItems: NavItem[] = [
  { label: "교회소개", href: "#about" },
  { label: "예배안내", href: "#worship" },
  { label: "교회소식", href: "#church-news" },
  { label: "오시는 길", href: "#location" },
];

export const worshipSchedules: WorshipSchedule[] = [
  {
    title: "주일예배",
    time: "오전 11:00",
    description: "모든 세대가 함께 드리는 예배",
  },
  {
    title: "어린이예배",
    time: "오전 09:30",
    description: "아이들의 눈높이에 맞춘 즐거운 예배",
  },
];

export const churchIdentity: IdentityPoint[] = [
  {
    title: "가족 같은 공동체",
    description: "모든 세대가 함께 예배하고 식사하며 일상을 나눕니다.",
  },
  {
    title: "처음에도 편안한 교회",
    description: "처음 오신 분도 부담 없이 머물 수 있도록 환대합니다.",
  },
  {
    title: "함께 자라는 신앙",
    description: "작은 모임 안에서 말씀과 삶을 나누며 함께 성장합니다.",
  },
];

export const nextGenerationKeywords: string[] = ["말씀", "예배", "사랑"];

export const churchNews: ChurchNews[] = [
  {
    title: "2026 봄맞이 가족 예배",
    date: "2026.03.15",
    description: "온 세대가 함께 모여 봄을 맞이하는 특별 가족 예배를 드렸습니다.",
  },
  {
    title: "새가족 환영 모임",
    date: "2026.02.22",
    description: "새롭게 등록한 가족들과 함께 식사하며 따뜻한 교제를 나눴습니다.",
  },
  {
    title: "다음세대 수련회 안내",
    date: "2026.02.08",
    description: "아이들이 말씀과 함께 자라는 여름 수련회 일정을 안내드립니다.",
  },
];
