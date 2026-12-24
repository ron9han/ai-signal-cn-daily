import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: "AI SIGNAL — 每日 AI 资讯精选",
  description: "聚合全球与中文互联网公开 AI 资讯，提炼并交叉核验每日重要信号。",
  openGraph: {
    title: "AI SIGNAL — 每日 AI 资讯精选",
    description: "公开 AI 资讯的每日提炼、交叉核验与背景整理。",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "AI SIGNAL 每日 AI 资讯精选" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
