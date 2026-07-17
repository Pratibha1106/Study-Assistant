import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopNav } from "@/components/layout/TopNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Study Assistant | Premium",
  description: "Your AI-powered study companion",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body suppressHydrationWarning className="antialiased text-white bg-[#0B1220]">
        <a href="#main-content" className="skip-link focus-ring">Skip to Main Content</a>
        <Sidebar />
        <div className="pl-64 flex flex-col min-h-screen">
          <TopNav />
          <main id="main-content" className="flex-1 p-6 sm:p-8 focus-ring" tabIndex={-1}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
