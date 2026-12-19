'use client';

import { useState } from 'react';
import Portrait from './Portrait';
import { formatPrice, orderLink, portraits, site, sizes } from '@/lib/site';
import styles from './Hero.module.css';

const ids = portraits.map((portrait) => portrait.id);
const rows = [ids, [...ids.slice(5), ...ids.slice(0, 5)]];

export default function Hero() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.wall} data-paused={paused} aria-hidden="true">
        {rows.map((row, rowIndex) => (
          <div className={styles.row} key={rowIndex}>
            {[...row, ...row].map((id, index) => (
              <div className={styles.item} key={`${id}-${index}`}>
                <Portrait id={id} decorative priority={rowIndex === 0 && index < 5} sizes="(max-width: 860px) 44vw, 19vw" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.copy}>
        <h1>{site.motto}</h1>
        <p>
          Photo portraits from <strong>{formatPrice(sizes[0].price)}</strong>, custom hanging quotes, event decoration
          and karaoke in Nairobi.
        </p>
        <div className={styles.actions}>
          <a className="button accent" href={orderLink}>Order on WhatsApp</a>
          <a className={styles.link} href="#services">See our services</a>
        </div>
      </div>
      <button
        type="button"
        className={styles.pause}
        aria-label={paused ? 'Play moving portraits' : 'Pause moving portraits'}
        onClick={() => setPaused((value) => !value)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={paused ? 'M7 4v16l13-8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} />
        </svg>
      </button>
    </section>
  );
}
