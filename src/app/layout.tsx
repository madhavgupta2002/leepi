import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/app/fonts";
import { SettingsProvider } from "@/lib/romanization";
import { AppNav } from "@/components/AppNav";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Leepi — Learn to read Indian scripts",
    template: "%s — Leepi",
  },
  description:
    "Learn to read Telugu, Hindi, Marathi, Gujarati, Bengali, Punjabi, Tamil, Kannada and Malayalam: alphabet, words and sentences with flashcards, quizzes, audio and progress tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SettingsProvider>
          <AppNav />
          <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:py-8">
            {children}
          </main>
          <SiteFooter />
        </SettingsProvider>
      </body>
    </html>
  );
}
