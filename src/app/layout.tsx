import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
export const metadata: Metadata = {
  title: "KuestoSchool — Bilim. Rivojlanish. G‘alaba.",
  description: "O‘quvchilar, o‘qituvchilar va maktablar uchun yagona ta’lim platformasi."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="uz" suppressHydrationWarning><body><Providers>{children}</Providers></body></html>;
}
