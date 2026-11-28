import { z } from 'zod';

export const BrandSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  englishName: z.string().min(1),
  slug: z.string().min(1),
  logoMark: z.string().min(1),
  tier: z.enum(['PRIMARY', 'FEATURED', 'PARTNER']),
  rank: z.number().int().positive(),
  priceCny: z.number().positive(),
  billingCycle: z.string().min(1),
  monthlyTrafficGb: z.number().positive(),
  pricePerGb: z.number().positive(),
  couponCode: z.string().min(1),
  affiliateUrl: z.string().url(),
  affiliateUrlNote: z.string().optional(),
  positioning: z.string().min(1),
  summary: z.string().min(1),
  routeInfo: z.string().min(1),
  nodeInfo: z.string().min(1),
  protocols: z.array(z.string()).min(1),
  clientCompatibility: z.array(z.string()).min(1),
  aiUnlock: z.string().min(1),
  streamingUnlock: z.string().min(1),
  peakHourPerformance: z.string().min(1),
  suitableFor: z.array(z.string()).min(1),
  notSuitableFor: z.array(z.string()).min(1),
  pros: z.array(z.string()).min(1),
  cons: z.array(z.string()).min(1),
  riskNotice: z.string().min(1),
  dataSource: z.string().min(1),
  updatedAt: z.string().min(1),
  reviewUrl: z.string().startsWith('/'),
  status: z.enum(['ACTIVE', 'PAUSED', 'ARCHIVED']),
  completeness: z.number().min(0).max(100),
  editorialRankReason: z.string().min(1),
});

export type Brand = z.infer<typeof BrandSchema>;

export const FaqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const ArticleFrontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  slug: z.string().min(1),
  category: z.enum([
    'reviews',
    'airport-guides',
    'ladder-guides',
    'clients',
    'ai-tutorials',
    'troubleshooting',
    'knowledge',
  ]),
  tags: z.array(z.string()).default([]),
  pubDate: z.string().min(1),
  updatedDate: z.string().min(1),
  author: z.string().default('TIZI HAOYONG 编辑部'),
  cover: z.string().optional(),
  faq: z.array(FaqItemSchema).default([]),
  relatedArticles: z.array(z.string()).default([]),
  relatedBrands: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  sourceNotes: z.string().optional(),
  brandSlug: z.string().optional(),
});

export type ArticleFrontmatter = z.infer<typeof ArticleFrontmatterSchema>;
