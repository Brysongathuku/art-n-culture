import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import ServicePicture from '@/components/ServicePicture';
import Visit from '@/components/Visit';
import { pageMetadata, serviceSchema } from '@/lib/seo';
import { services } from '@/lib/services';
import { site, whatsappLink } from '@/lib/site';
import styles from './page.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

const findService = async (params: Props['params']) => {
  const { slug } = await params;
  return services.find((service) => service.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await findService(params);
  return service ? pageMetadata(service.title, service.description, `/services/${service.slug}`) : {};
}

export default async function ServicePage({ params }: Props) {
  const service = await findService(params);
  if (!service) notFound();

  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <section className={styles.hero} aria-labelledby="service-title">
        <div className={styles.copy}>
          <nav aria-label="Breadcrumb">
            <ol className={styles.crumbs}>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">{service.name}</li>
            </ol>
          </nav>
          <h1 id="service-title">{service.heading}</h1>
          <p className={styles.intro}>{service.intro}</p>
          <p className={styles.price}>{service.price}</p>
          <div className={styles.actions}>
            <a className="button" href={whatsappLink(`Hi ${site.name}, ${service.message}`)}>{service.action}</a>
            {service.more && <a className={styles.more} href={service.more.href}>{service.more.label}</a>}
          </div>
        </div>
        <ServicePicture service={service} />
      </section>
      <section className={styles.info} aria-labelledby="steps-title">
        <div className={`wrap ${styles.columns}`}>
          <div>
            <h2 id="steps-title">How it works</h2>
            <ol className={styles.steps}>
              {service.steps.map((step, index) => (
                <li key={step.title}>
                  <h3>{index + 1}. {step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>What you get</h2>
            <ul className={styles.details}>
              {service.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <Faq questions={service.questions} />
      <section className={styles.others} aria-labelledby="others-title">
        <div className="wrap">
          <h2 id="others-title">More from Art n Culture</h2>
          <ul>
            {others.map((item) => (
              <li key={item.slug}><a href={`/services/${item.slug}`}>{item.name}<span>{item.price}</span></a></li>
            ))}
          </ul>
        </div>
      </section>
      <Visit />
    </>
  );
}
