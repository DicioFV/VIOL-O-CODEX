import type { Metadata, Viewport } from "next";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PwaRegister } from "@/components/layout/PwaRegister";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Curso Mestre de Violao e Guitarra",
    template: "%s | Curso Mestre"
  },
  description:
    "MVP START premium para aprender violao, guitarra, cifras e ferramentas musicais.",
  applicationName: "Curso Mestre",
  manifest: "/manifest.json",
  openGraph: {
    title: "Curso Mestre de Violao e Guitarra",
    description:
      "Plataforma premium de ensino musical com cursos, cifras, ferramentas e PWA.",
    type: "website",
    images: ["/images/hero-studio.png"]
  }
};

export const viewport: Viewport = {
  themeColor: "#f97316",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body>
        <AuthProvider>
          <PwaRegister />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </AuthProvider>
      </body>
    </html>
  );
}
