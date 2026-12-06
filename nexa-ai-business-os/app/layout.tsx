import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXA — AI Business Operating System",
  description: "Bangun aplikasi, riset peluang produk, kelola AI workforce, dan siapkan pemasaran global bersama NEXA.",
  metadataBase: new URL("https://nexa.example"),
  openGraph: {
    title: "NEXA — AI Business Operating System",
    description: "One intelligent workspace to build, research, delegate, and grow.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id"><body>{children}</body></html>;
}
