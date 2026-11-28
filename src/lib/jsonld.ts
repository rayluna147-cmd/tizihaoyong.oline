import { SITE_CONFIG } from './site';
import type { Brand } from './schemas';

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: `${SITE_CONFIG.name}（${SITE_CONFIG.chineseName}）`,
    url: `${SITE_CONFIG.domain}/`,
    description: SITE_CONFIG.defaultDescription,
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${SITE_CONFIG.name}（${SITE_CONFIG.chineseName}）`,
    url: `${SITE_CONFIG.domain}/`,
    inLanguage: 'zh-CN',
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.domain}${item.url}`,
    })),
  };
}

export function buildBrandItemListJsonLd(name: string, brands: Brand[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: brands.length,
    itemListElement: brands.map((brand, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `${brand.name}（${brand.priceCny}元/月 · ${brand.monthlyTrafficGb}GB）`,
      url: `${SITE_CONFIG.domain}/brands/${brand.slug}/`,
    })),
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(params: {
  title: string;
  description: string;
  url: string;
  pubDate: string;
  updatedDate: string;
  author: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.title,
    description: params.description,
    datePublished: params.pubDate,
    dateModified: params.updatedDate,
    author: {
      '@type': 'Organization',
      name: params.author,
    },
    publisher: {
      '@type': 'Organization',
      name: `${SITE_CONFIG.name}（${SITE_CONFIG.chineseName}）`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_CONFIG.domain}${params.url}`,
    },
  };
}
