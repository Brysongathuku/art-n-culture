import { directionsLink, mapEmbed, orderLink, site } from '@/lib/site';
import styles from './Visit.module.css';

export default function Visit() {
  return (
    <section id="visit" className={styles.section} aria-labelledby="visit-title">
      <div className={styles.copy}>
        <h2 id="visit-title">Visit us in Nairobi CBD</h2>
        <address>
          <strong>{site.address.line1}</strong>
          <br />
          {site.address.line2}
        </address>
        <div className={styles.actions}>
          <a className="button accent" href={directionsLink}>Get directions</a>
          <a className={styles.call} href={`tel:+${site.phone.international}`}>Call {site.phone.display}</a>
        </div>
        <dl>
          <div>
            <dt>WhatsApp</dt>
            <dd><a href={orderLink}>{site.phone.display}</a></dd>
          </div>
          {site.socials.map((social) => (
            <div key={social.label}>
              <dt>{social.label}</dt>
              <dd>{social.url ? <a href={social.url}>{social.handle}</a> : social.handle}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.map}>
        <p>Map of {site.address.line1}, {site.address.line2}</p>
        <iframe src={mapEmbed} title={`Map to ${site.name}, ${site.address.line1}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </section>
  );
}
