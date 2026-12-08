import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Panchi.club | Travel Club & AI Travel Planner",
  description: "A modern travel club offering curated expeditions, group adventures, and intelligent AI-powered trip planning. Be A Panchi.",
  icons: {
    icon: "/panchi-bird.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#faf8f5] text-stone-900 selection:bg-amber-500 selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}
