import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lorem ipsum",
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className="antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.cdnfonts.com/css/general-sans"
        />
      </head>
      <body className="relative min-h-screen w-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
