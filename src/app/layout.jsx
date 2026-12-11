import { Analytics } from "@vercel/analytics/next";
import "../styles.css";
import { IBM_Plex_Mono, Source_Sans_3, Syne } from "next/font/google";
import I18nClientProvider from "../components/I18nClientProvider";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "600", "700"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata = {
  title:
    "Mauricio Ocampo | OT/IT Convergence Engineer — IIoT, industrial automation, full-stack industrial SaaS",
  description:
    "Electronic engineer connecting the plant floor to IT systems — 15+ years on a 24/7 automotive line, multi-tenant industrial SaaS, and a public OT/IT telemetry lab.",
  keywords: [
    "OT/IT Convergence",
    "IIoT",
    "Industrial Automation",
    "Industrial Digitalization",
    "Modbus",
    "MQTT",
    "Next.js",
    "Full-stack",
    "Mauricio Ocampo",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${sourceSans.variable} ${syne.variable} ${plexMono.variable}`}>
      <body className="flex-col items-center bg-[radial-gradient(ellipse_at_top,rgba(8,145,178,0.12),transparent_52%),linear-gradient(180deg,#f7fbfb_0%,#e5eef0_100%)] font-sans text-slate-800 antialiased dark:bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.10),transparent_46%),linear-gradient(165deg,#1b242c_0%,#101214_58%)] dark:text-gray-300">
        <I18nClientProvider>
          {children}
          <Analytics />
        </I18nClientProvider>
      </body>
    </html>
  );
}
