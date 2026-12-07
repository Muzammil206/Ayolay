import type { Metadata } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingElements } from '@/components/FloatingElements';

export const metadata: Metadata = {
  title: 'Ayolay Global Services Limited',
  description:
    'A diversified company delivering integrated solutions for a cleaner environment, food security and sustainable development, through Crestlynk Environmental Laboratories and Pulsecrest Farms and Agro Allied.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <FloatingElements />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
