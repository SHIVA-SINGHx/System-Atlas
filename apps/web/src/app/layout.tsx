import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono, Caveat } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-head',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-hand',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'System Atlas — System Design, Architecture & DSA Interview Prep',
  description:
    'Master System Design & DSA with interactive roadmaps, animated architecture flows, FAANG case studies, and curated interview questions.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

const clerkKey = process.env['NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY'];
const isClerkConfigured = Boolean(
  clerkKey &&
    clerkKey !== 'pk_test_sample' &&
    (clerkKey.startsWith('pk_test_') || clerkKey.startsWith('pk_live_')) &&
    clerkKey.length > 20
);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-[#07080d] text-[#f4f4f2] font-sans antialiased">
        {children}
      </body>
    </html>
  );

  if (isClerkConfigured) {
    return <ClerkProvider>{content}</ClerkProvider>;
  }

  return content;
}
