import type { Metadata } from "next";
import { Geist, Geist_Mono, Dancing_Script, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import FloatingChatbot from "@/components/sections/FloatingChatbot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  weight: "700",
  variable: "--font-dancing-script",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meganathan | Full Stack Developer & AI Engineer Portfolio",
  description: "Explore the portfolio of Meganathan, a Full Stack Developer building scalable web applications using Next.js, TypeScript, Node.js, and AI integrations.",
  keywords: ["Full Stack Developer", "Next.js", "React", "TypeScript", "AI Engineering", "Web Developer Portfolio"],
  authors: [{ name: "Meganathan" }],
  openGraph: {
    title: "Meganathan | Full Stack Developer Portfolio",
    description: "Full Stack Developer building scalable web applications and AI integrated software.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${dancingScript.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-bg-base text-text-main transition-colors duration-300">
        <ThemeProvider>
          <Header />
          <main className="flex-1 flex flex-col pt-32">
            {children}
          </main>
          <Footer />
          <FloatingChatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}
