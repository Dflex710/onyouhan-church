import type { Metadata } from "next";
import Script from "next/script";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { churchInfo, siteUrl } from "@/lib/site-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "온유한교회 | 기독교대한성결교회 | 제주 서귀포",
  description:
    "제주특별자치도 서귀포시에 위치한 기독교대한성결교회 온유한교회입니다. 모든 세대가 함께 예배하며 믿음 안에서 성장하는 공동체입니다.",
  keywords: [
    "온유한교회",
    "서귀포교회",
    "제주교회",
    "기독교대한성결교회",
    "온유한교회 제주",
    "온유한교회 서귀포",
    "서귀포 예배",
    "제주 성결교회",
  ],
  applicationName: "온유한교회",
  authors: [{ name: "온유한교회" }],
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
  verification: { other: { "naver-site-verification": ["70df364676448019bcf56b03b096e4a740f6d6bc"] } },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "온유한교회",
    title: "온유한교회 | 기독교대한성결교회 | 제주 서귀포",
    description:
      "제주특별자치도 서귀포시에 위치한 기독교대한성결교회 온유한교회입니다. 모든 세대가 함께 예배하며 믿음 안에서 성장하는 공동체입니다.",
    images: [
      {
        url: "/images/hero-exterior.jpg",
        width: 1535,
        height: 1024,
        alt: "온유한교회 외관 전경",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "온유한교회 | 기독교대한성결교회 | 제주 서귀포",
    description:
      "제주특별자치도 서귀포시에 위치한 기독교대한성결교회 온유한교회입니다. 모든 세대가 함께 예배하며 믿음 안에서 성장하는 공동체입니다.",
    images: ["/images/hero-exterior.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Church", "Organization", "LocalBusiness"],
  name: churchInfo.name,
  alternateName: "온유한교회",
  description:
    "제주특별자치도 서귀포시에 위치한 기독교대한성결교회 온유한교회입니다. 모든 세대가 함께 예배하며 믿음 안에서 성장하는 공동체입니다.",
  url: siteUrl,
  logo: `${siteUrl}/images/logo-full.png`,
  image: `${siteUrl}/images/hero-exterior.jpg`,
  telephone: churchInfo.phone,
  email: churchInfo.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "중산간서로 157번길 56",
    addressLocality: "서귀포시",
    addressRegion: "제주특별자치도",
    addressCountry: "KR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 33.296,
    longitude: 126.498,
  },
  openingHours: ["Su 09:30-12:30"],
  sameAs: [
    churchInfo.youtubeUrl,
    churchInfo.blogUrl,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
