import ServicePicture from './ServicePicture';
import { services } from '@/lib/services';
import { site, whatsappLink } from '@/lib/site';
import styles from './Services.module.css';

type Props = { as?: 'h1' | 'h2' };

export default function Services({ as: Heading = 'h2' }: Props) {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className="wrap">
        <div className={styles.head}>
          <Heading id="services-title">Our services</Heading>
          <p>Portraits and quotes for your walls, decoration and karaoke for your events.</p>
        </div>
        {services.map((service) => (
          <article id={service.slug} className={styles.service} key={service.slug}>
            <ServicePicture service={service} />
            <div className={styles.copy}>
              <h3>{service.name}</h3>
              <p className={styles.summary}>{service.summary}</p>
              <ul className={styles.details}>
                {service.details.map((detail) => (
                  <li key={detail}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 13 5 5L20 6" /></svg>
                    {detail}
                  </li>
                ))}
              </ul>
              <p className={styles.price}>{service.price}</p>
              <div className={styles.actions}>
                <a className="button" href={whatsappLink(`Hi ${site.name}, ${service.message}`)} aria-label={`${service.action}: ${service.name}`}>
                  {service.action}
                </a>
                <a className={styles.more} href={`/services/${service.slug}`} aria-label={`More about ${service.name.toLowerCase()}`}>
                  Learn more
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
