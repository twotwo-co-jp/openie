import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { wrap } from "@/components/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Open家（オープンイエ）— 不動産データを、ひらく。", template: "%s | Open家" },
  description: "成約・取引価格、相場、推定価格、税金まで。出典と時点つきで誰でも見られる不動産データ公開プラットフォーム。",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <Header />
        <main className={wrap}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
