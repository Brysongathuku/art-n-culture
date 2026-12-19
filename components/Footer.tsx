import { directionsLink, navigation, orderLink, site } from '@/lib/site';
import { services } from '@/lib/services';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.brand}>
          <img src="/logo.webp" width={880} height={539} alt={site.name} loading="lazy" />
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>
            {services.map((service) => <li key={service.slug}><a href={`/services/${service.slug}`}>{service.name}</a></li>)}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            {navigation.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={directionsLink}>{site.address.line1}, {site.address.line2}</a></li>
            <li><a href={`tel:+${site.phone.international}`}>{site.phone.display}</a></li>
            <li><a href={orderLink}>WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <h2>Follow us</h2>
          <ul>
            {site.socials.map((social) => (
              <li key={social.label}>
                {social.url ? <a href={social.url}>{social.label}</a> : <span>{social.label}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={`wrap ${styles.bottom}`}>
        <p>© {new Date().getFullYear()} {site.name}</p>
        <a className={styles.credit} href={site.credit.url} target="_blank" rel="noopener">
          Powered by
          {site.credit.logo && <img src={site.credit.logo} alt="" loading="lazy" />}
          <span>{site.credit.name}</span>
        </a>
      </div>
    </footer>
  );
}
