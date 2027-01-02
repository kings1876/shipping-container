import type { Metadata } from 'next';
import { Archivo, JetBrains_Mono, Public_Sans } from 'next/font/google';
import { Analytics } from '../components/Analytics';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { TopBar } from '../components/TopBar';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SITE_NAME, SITE_URL } from '../lib/site';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-archivo', display: 'swap', preload: false });
const publicSans = Public_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-public-sans', display: 'swap', preload: false });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-jetbrains', display: 'swap', preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${publicSans.variable} ${jetbrains.variable}`}>
      <body className="bg-slate-50 text-slate-900 antialiased selection:bg-orange-700 selection:text-white">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-white focus:text-slate-900 focus:ring-2 focus:ring-orange-700"
        >
          Skip to main content
        </a>
        <div className="min-h-screen flex flex-col">
          <TopBar />
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </div>
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
