import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "The Stillwell — A quieter kind of stay",
  description:
    "Discover a quieter kind of stay at The Stillwell, a fictional hotel experience.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="bg-zinc-50 text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-500">
        {children}
      </body>
    </html>
  );
}
