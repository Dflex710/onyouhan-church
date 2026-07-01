import type {
  ChurchInfo,
  GalleryPhoto,
  IdentityPoint,
  NavItem,
  NextGenerationCard,
  OfferingCard,
  WorshipSchedule,
} from "@/types/site";

// 도메인 연결 후 이 값(또는 Netlify 환경변수 NEXT_PUBLIC_SITE_URL)을 실제 URL로 변경하세요
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://onyuhan.netlify.app";

export const churchInfo: ChurchInfo = {
  name: "온유한 교회",
  denomination: "기독교대한성결교회",
  address: "제주특별자치도 서귀포시 중산간서로 157번길 56",
  phone: "010-7118-7713",
  email: "jidmoon@naver.com",
  bank: {
    name: "농협",
    account: "301-0342-3841-31",
  },
  youtubeUrl: "https://www.youtube.com/@onyouhanchurch",
  blogUrl: "https://m.blog.naver.com/PostList.naver?blogId=onyouhanchurch&tab=1",
};

export const navItems: NavItem[] = [
  { label: "홈", href: "#home" },
  { label: "교회소개", href: "#welcome" },
  { label: "예배안내", href: "#worship" },
  { label: "헌금안내", href: "#offering" },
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

export const nextGenerationCards: NextGenerationCard[] = [
  {
    title: "말씀 교육",
    description:
      "아이들의 눈높이에 맞춘 성경 교육을 통해 말씀을 배우고 믿음의 기초를 함께 세워갑니다.",
  },
  {
    title: "즐거운 예배",
    description:
      "찬양과 말씀을 통해 기쁨으로 하나님을 예배하며 예배의 기쁨을 함께 배워갑니다.",
  },
  {
    title: "함께하는 공동체",
    description:
      "친구들과 함께 웃고 배우며 배려와 사랑을 실천하는 따뜻한 공동체를 만들어 갑니다.",
  },
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/images/gallery-group.jpg",
    alt: "나무 아래 모인 온유한 교회 성도들",
  },
  {
    src: "/images/gallery-worship.jpg",
    alt: "십자가 조명 아래 드리는 온유한 교회 야외 예배",
  },
  {
    src: "/images/gallery-kids.jpg",
    alt: "비눗방울을 부는 온유한 교회 아이",
  },
  {
    src: "/images/gallery-praise.jpg",
    alt: "온유한 교회 찬양팀이 특송하는 모습",
  },
  {
    src: "/images/gallery-exterior.jpg",
    alt: "저녁 십자가 조명이 켜진 온유한 교회 외관",
  },
];

export const offeringCards: OfferingCard[] = [
  {
    title: "헌금 계좌 안내",
    description: "농협 301-0342-3841-31\n온유한교회",
  },
  {
    title: "헌금 사용처",
    description: "여러분의 헌금은 아래와 같은 사역에 사용됩니다.",
    items: ["예배", "다음세대 사역", "선교", "지역사회 섬김"],
  },
  {
    title: "감사의 마음",
    description:
      "여러분의 따뜻한 마음과 헌신이 교회와 지역 사회에 큰 힘이 됩니다.\n함께 하나님 나라를 세워가겠습니다.",
  },
];
