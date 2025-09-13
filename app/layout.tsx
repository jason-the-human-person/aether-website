import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aether Nest Estates - We Protect Your Investment and Maximize Your Returns | Cape Town',
  description: 'Stop losing sleep over tenant calls and vacancy periods. Our proven system delivers 30% higher returns with zero stress. Trusted by 150+ property owners in Cape Town. Get your free rental appraisal today.',
  keywords: 'Cape Town property management, rental property management, property investment, tenant screening, rental income optimization, Atlantic Seaboard property management, Sea Point rentals, Camps Bay property management',
  authors: [{ name: 'Aether Nest Estates' }],
  creator: 'Aether Nest Estates',
  publisher: 'Aether Nest Estates',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://aethernest.co.za'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Aether Nest Estates - We Protect Your Investment and Maximize Your Returns',
    description: 'Stop losing sleep over tenant calls and vacancy periods. Our proven system delivers 30% higher returns with zero stress. Trusted by 150+ property owners in Cape Town.',
    url: 'https://aethernest.co.za',
    siteName: 'Aether Nest Estates',
    images: [
      {
        url: 'https://sok9nlfin9eowho5.public.blob.vercel-storage.com/eaglesky-vO77w9cxzBsrCFQZlIwVeSYNQvoMvN.png',
        width: 1200,
        height: 630,
        alt: 'Cape Town Luxury Property Management by Aether Nest Estates',
      },
    ],
    locale: 'en_ZA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aether Nest Estates - We Protect Your Investment and Maximize Your Returns',
    description: 'Stop losing sleep over tenant calls and vacancy periods. Our proven system delivers 30% higher returns with zero stress.',
    images: ['https://sok9nlfin9eowho5.public.blob.vercel-storage.com/eaglesky-vO77w9cxzBsrCFQZlIwVeSYNQvoMvN.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE || '',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}

