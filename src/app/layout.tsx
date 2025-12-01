import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ScrollProgress } from '@/components/layout/scroll-progress';

export const metadata: Metadata = {
  title: "Suraj's Digital Canvas",
  description: "A personal portfolio for Suraj, a Flutter Developer.",
  icons: {
    icon: [
      { url: '/icons/my.jpg', type: 'image/jpeg' },
      { url: '/icons/my.jpg', type: 'image/jpeg', sizes: '180x180' },
    ],
    apple: [
      { url: '/icons/my.jpg', type: 'image/jpeg', sizes: '180x180' },
    ]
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
