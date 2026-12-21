import "@fontsource/noto-sans-thai/400.css";
import "@fontsource/noto-sans-thai/700.css";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "STVC New Year Treats", description: "สั่งจองเบเกอรี่เทศกาลปีใหม่" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="th"><body className="font-sans">{children}</body></html>);
}
