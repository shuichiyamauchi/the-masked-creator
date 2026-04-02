import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "The Masked Creator | 仮面転生 - 異世界放置シミュレーター",
  description:
    "仮面の創造神として、全てが大成功し続ける異世界を放置で支配せよ。圧倒的な全能感を味わう放置系・異世界転生シミュレーター。",
  keywords: ["異世界", "転生", "放置ゲーム", "シミュレーション", "チート", "ダークファンタジー"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}
