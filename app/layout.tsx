import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://bspubshop.ru"),
  title: { default: "THE BLACK SWAN — Pub & Shop", template: "%s — THE BLACK SWAN" },
  description: "THE BLACK SWAN на Солянке в Москве: три уровня, Тайная комната, кухня, пиво и коктейли.",
  keywords: ["Black Swan", "pub", "Moscow", "Солянка", "бар", "паб"],
  openGraph: { title: "THE BLACK SWAN", description: "Викторианский сон в сердце Москвы.", type: "website", locale: "ru_RU", images: ["/official/room-1.jpg"] },
  twitter: { card: "summary_large_image", title: "THE BLACK SWAN", description: "Паб · Москва · Солянка 1/2" },
  icons: { icon: "/icon.png", apple: "/icon.png" },
};
export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
