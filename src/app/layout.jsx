import { Analytics } from "@vercel/analytics/next";
import "../styles.css";
import { Inter } from "next/font/google";
import I18nClientProvider from "../components/I18nClientProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Mauricio Ocampo | OT/IT Convergence Engineer — IIoT, industrial automation, full-stack industrial SaaS",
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
    <html lang="es" className={`${inter.className} ${inter.variable}`}>
      <body className="flex-col items-center bg-white dark:bg-gradient-to-r dark:from-[#1b2129] dark:to-[#111213]">
        <I18nClientProvider>
          {children}
          <Analytics />
        </I18nClientProvider>
      </body>
    </html>
  );
}
