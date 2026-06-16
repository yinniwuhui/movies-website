import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Classic Movies - 经典电影浏览",
  description: "探索影史经典，发现高分好片",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-text-primary">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border py-8 text-center text-sm text-text-muted">
          Classic Movies &copy; {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
