import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Fraud Pattern & Awareness Hub",
  description:
    "Protecting Myanmar from digital banking scams. Learn to identify Fake APKs, phishing links, and social engineering attacks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
