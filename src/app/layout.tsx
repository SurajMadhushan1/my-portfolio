import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ScrollProgress } from '@/components/layout/scroll-progress';

export const metadata: Metadata = {
  title: "Suraj's Digital Canvas",
  description: "A personal portfolio for Suraj, a Flutter Developer.",
  // We keep this for Next.js best practices, but will also add direct links.
  icons: {
    icon: '/icons/my.jpg',
    shortcut: '/icons/my.jpg',
    apple: '/icons/my.jpg',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/icons/my.jpg" type="image/jpeg" sizes="any" />
        <link rel="apple-touch-icon" href="/icons/my.jpg" type="image/jpeg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Source+Code+Pro:wght@400&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ScrollProgress />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
