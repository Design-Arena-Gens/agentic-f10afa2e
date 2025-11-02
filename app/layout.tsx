import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sora2 Studio Agent",
  description: "Agentic pipeline turning scripts into cinematic long-form videos with Sora2 orchestration"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-10 pt-12 sm:px-8 md:px-12">
          {children}
        </div>
      </body>
    </html>
  );
}
