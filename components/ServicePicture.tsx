import Portrait from './Portrait';
import { signs } from '@/lib/site';
import type { Service } from '@/lib/services';
import styles from './ServicePicture.module.css';

const customSign = signs.find((sign) => sign.id === 'believe') ?? signs[0];

function Drawing({ slug }: { slug: Service['slug'] }) {
  if (slug === 'photo-portraits') {
    return (
      <div className={styles.portraits}>
        <Portrait id="couple" sizes="(max-width: 860px) 40vw, 20vw" />
        <Portrait id="locs-gold" sizes="(max-width: 860px) 40vw, 20vw" />
      </div>
    );
  }

  if (slug === 'custom-hanging-quotes') {
    return (
      <div className={styles.boards} role="img" aria-label={customSign.alt}>
        {customSign.boards.map(([width, height], index) => (
          <img key={index} src={`/signs/${customSign.id}-${index + 1}.webp`} width={width} height={height} alt="" loading="lazy" />
        ))}
      </div>
    );
  }

  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Drawing of a microphone on a stage with song words behind it">
      <path d="M0 0h132L214 400H-60zM400 0H268L186 400h274z" className={styles.beam} />
      <path d="M44 92h176M44 134h118M44 176h148" className={styles.words} />
      <path d="M44 134h66" className={styles.sung} />
      <g transform="rotate(32 250 210)">
        <path d="M222 188h56l-13 176q-15 12-30 0z" className={styles.white} />
        <path d="M216 168h68v24h-68z" className={styles.orange} />
        <circle cx="250" cy="124" r="52" className={styles.white} />
        <path d="M204 100h92M198 124h104M204 148h92M226 78v92M250 72v104M274 78v92" className={styles.mesh} />
        <path d="M242 222h16v34h-16z" className={styles.orange} />
      </g>
    </svg>
  );
}

export default function ServicePicture({ service }: { service: Service }) {
  return (
    <div className={styles.picture} data-service={service.slug}>
      {service.photos.length > 0 ? (
        <div className={styles.photos} data-count={Math.min(service.photos.length, 3)}>
          {service.photos.slice(0, 3).map((photo) => <img key={photo.src} {...photo} alt={photo.alt} loading="lazy" />)}
        </div>
      ) : (
        <Drawing slug={service.slug} />
      )}
    </div>
  );
}
