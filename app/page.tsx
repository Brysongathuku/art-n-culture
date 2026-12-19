import type { Metadata } from 'next';
import About from '@/components/About';
import Faq from '@/components/Faq';
import Gallery from '@/components/Gallery';
import Hero from '@/components/Hero';
import JsonLd from '@/components/JsonLd';
import Services from '@/components/Services';
import Shop from '@/components/Shop';
import Signs from '@/components/Signs';
import Story from '@/components/Story';
import Visit from '@/components/Visit';
import { homeSchema, pageMetadata } from '@/lib/seo';
import { faqs } from '@/lib/services';
import { site } from '@/lib/site';

const title = `${site.name} | Photo Portraits, Quotes and Event Decor, Nairobi`;

export const metadata: Metadata = {
  ...pageMetadata(
    title,
    'Photo portraits from KSh 400, custom hanging quotes, event decoration and karaoke in Nairobi. Order on WhatsApp or visit Shop A49, Lois Plaza, CBD.',
    '/',
  ),
  title: { absolute: title },
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Hero />
      <About />
      <Services />
      <Story />
      <Gallery />
      <Shop />
      <Signs />
      <Faq questions={faqs} />
      <Visit />
    </>
  );
}
