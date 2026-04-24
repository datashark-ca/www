import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Datashark — Automation that pays for itself',
  description:
    'AI-powered workflows that reclaim 15+ hours a week from inbox triage, data entry, and client handoffs. Done-for-you. Owned by you.',
  openGraph: {
    title: 'Datashark — Automation that pays for itself',
    description:
      'AI-powered workflows that reclaim 15+ hours a week. Done-for-you. Owned by you.',
    type: 'website',
    locale: 'en_CA',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
