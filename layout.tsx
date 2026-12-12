import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mrunali Wande | Assistant Professor & Researcher",
  description: "Academic portfolio of Mrunali Wande, Assistant Professor, with interests in data science, NLP and machine learning.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
