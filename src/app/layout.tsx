import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rifky Fadhillah Akbar — Portfolio",
  description: "Portofolio Rifky Fadhillah Akbar, mahasiswa Ilmu Komputer UPI dan pengembang full-stack serta game.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}

