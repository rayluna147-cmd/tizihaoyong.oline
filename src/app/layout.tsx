import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { SITE_CONFIG } from '@/lib/site';
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from '@/lib/jsonld';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: SITE_CONFIG.defaultTitle,
    template: '%s | TIZI HAOYONG（梯子好用）',
  },
  description: SITE_CONFIG.defaultDescription,
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: `${SITE_CONFIG.domain}/`,
    siteName: `${SITE_CONFIG.name}（${SITE_CONFIG.chineseName}）`,
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    images: [
      {
        url: `${SITE_CONFIG.domain}/og-cover.svg`,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.defaultTitle,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    images: [`${SITE_CONFIG.domain}/og-cover.svg`],
  },
  alternates: {
    canonical: `${SITE_CONFIG.domain}/`,
  },
  other: {
    'msvalidate.01': '840621A25026B50E14877090CCB231E0',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-[#08090B] text-[#F0F2F4] flex flex-col">
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />
        <Header />
        <main className="flex-1" data-pagefind-body>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
