import type { Metadata } from 'next';
import { faqs, services, type Question, type Service } from './services';
import { signPrice, site, sizes, socialLinks } from './site';

const businessId = `${site.url}/#business`;
const absolute = (path: string) => new URL(path, site.url).toString();

export const pageMetadata = (title: string, description: string, path: string, image = '/og.jpg'): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    siteName: site.name,
    title,
    description,
    url: path,
    images: [{ url: image, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
});

const faqSchema = (questions: Question[]) => ({
  '@type': 'FAQPage',
  mainEntity: questions.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

const business = {
  '@type': 'Store',
  '@id': businessId,
  name: site.name,
  slogan: site.motto,
  url: site.url,
  logo: absolute('/logo.webp'),
  image: [absolute('/og.jpg'), ...services.flatMap((service) => service.photos.map((photo) => absolute(photo.src)))],
  telephone: `+${site.phone.international}`,
  priceRange: `KES ${sizes[0].price} - ${sizes[sizes.length - 1].price}`,
  currenciesAccepted: 'KES',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.line1,
    addressLocality: 'Nairobi',
    addressCountry: 'KE',
  },
  areaServed: { '@type': 'City', name: 'Nairobi' },
  sameAs: socialLinks,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: [
      ...sizes.map((size) => ({
        '@type': 'Offer',
        name: `${size.id} photo portrait`,
        price: size.price,
        priceCurrency: 'KES',
        url: absolute('/services/photo-portraits'),
      })),
      {
        '@type': 'Offer',
        name: 'Custom hanging quote',
        price: signPrice,
        priceCurrency: 'KES',
        url: absolute('/services/custom-hanging-quotes'),
      },
      ...services.slice(2).map((service) => ({
        '@type': 'Offer',
        name: service.name,
        url: absolute(`/services/${service.slug}`),
      })),
    ],
  },
};

export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, inLanguage: 'en-KE', publisher: { '@id': businessId } },
    business,
    faqSchema(faqs),
  ],
};

export const serviceSchema = (service: Service) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: service.heading,
      serviceType: service.name,
      description: service.description,
      url: absolute(`/services/${service.slug}`),
      areaServed: { '@type': 'City', name: 'Nairobi' },
      provider: { '@type': 'Store', '@id': businessId, name: site.name, url: site.url, telephone: `+${site.phone.international}`, address: business.address, image: absolute('/og.jpg') },
      ...(service.startingPrice && {
        offers: { '@type': 'AggregateOffer', lowPrice: service.startingPrice, priceCurrency: 'KES' },
      }),
      ...(service.photos.length > 0 && { image: service.photos.map((photo) => absolute(photo.src)) }),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Services', item: absolute('/services') },
        { '@type': 'ListItem', position: 3, name: service.name },
      ],
    },
    faqSchema(service.questions),
  ],
});
