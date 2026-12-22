import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "alom-web-toy",
  description: "아롬 내부 시스템 웹 스쿼드 연습 저장소",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white text-neutral-900">
        <header className="border-b border-neutral-200">
          <nav className="mx-auto flex w-full max-w-4xl items-center gap-6 px-6 py-4 text-sm">
            <Link href="/" className="font-bold">
              alom-web-toy
            </Link>
            <Link href="/applicants" className="text-neutral-600 hover:text-neutral-900">
              지원자 목록
            </Link>
            <Link href="/apply" className="text-neutral-600 hover:text-neutral-900">
              지원서
            </Link>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
