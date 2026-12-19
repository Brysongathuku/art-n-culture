import type { Metadata } from 'next';
import Services from '@/components/Services';
import Visit from '@/components/Visit';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Our Services in Nairobi',
  'Photo portraits, custom hanging quotes, event decoration and setup, and karaoke performances in Nairobi. See what we do, the prices and how to order.',
  '/services',
);

export default function ServicesPage() {
  return (
    <>
      <Services as="h1" />
      <Visit />
    </>
  );
}
