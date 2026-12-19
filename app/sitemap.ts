import type { MetadataRoute } from 'next';
import { services } from '@/lib/services';
import { portraits, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, priority: 1, images: portraits.map(({ id }) => `${site.url}/portraits/${id}-1000.webp`) },
    { url: `${site.url}/services`, priority: 0.9 },
    ...services.map((service) => ({
      url: `${site.url}/services/${service.slug}`,
      priority: 0.8,
      images: service.photos.map((photo) => `${site.url}${photo.src}`),
    })),
  ];
}
