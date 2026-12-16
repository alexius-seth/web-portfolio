import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alexius Seth | Software Engineer",
  description: "Alexius Seth builds web apps, desktop software, and the databases behind them.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-obsidian text-slate-text font-sans antialiased selection:bg-accent-emerald/20 selection:text-accent-emerald">
        {children}
      </body>
    </html>
  );
}

