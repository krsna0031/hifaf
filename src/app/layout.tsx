import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/cormorant-garamond/700-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "HiFAF 2026 · Artist Call Sheet & Live Schedules | Manali",
  description:
    "Himachal International Film & Art Festival (Dec 11–13, 2026 · Devlok, Baragrahan, Manali) — Live Artist Line-up, Sound Check Slots, Music Schedule, Personal Call Sheet & Vertical Decks.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "HiFAF 2026",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#13352D",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-dvh flex flex-col bg-[#F6F1E6] text-[#142621] selection:bg-[#C84534]/20 selection:text-[#13352D]">
        {children}
      </body>
    </html>
  );
}
