import brandsRaw from '@data/brands.json';
import { BrandSchema, type Brand } from './schemas';

let cachedBrands: Brand[] | null = null;

export function getAllBrands(): Brand[] {
  if (cachedBrands) return cachedBrands;
  const parsed = brandsRaw.map((item) => BrandSchema.parse(item));
  cachedBrands = parsed.sort((a, b) => a.rank - b.rank);
  return cachedBrands;
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return getAllBrands().find((b) => b.slug === slug);
}

export function getBrandById(id: string): Brand | undefined {
  return getAllBrands().find((b) => b.id === id);
}

export function formatPricePerGb(brand: Brand): string {
  return `¥${brand.pricePerGb.toFixed(2)}/GB`;
}
