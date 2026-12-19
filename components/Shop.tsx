'use client';

import { useState, type CSSProperties } from 'react';
import Portrait from './Portrait';
import SizePicker from './SizePicker';
import { formatPrice, signPrice, signs, site, sizeLabel, sizes, whatsappLink, type SizeId } from '@/lib/site';
import styles from './Shop.module.css';

const previewWidths = ['42%', '48%', '54%', '58%', '62%'];

export default function Shop() {
  const [selected, setSelected] = useState<SizeId>('A2');

  return (
    <section id="prices" className={styles.section} aria-labelledby="prices-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="prices-title">Sizes and prices</h2>
          <p>Pick a size and order on WhatsApp. You send your photo in the same chat.</p>
        </div>
        <ul className={styles.products}>
          {sizes.map((size, index) => (
            <li key={size.id}>
              <div className={styles.picture}>
                <span className={styles.badge}>{size.id}</span>
                <div className={styles.preview} style={{ '--width': previewWidths[index] } as CSSProperties}>
                  <Portrait id={size.sample} decorative sizes="(max-width: 860px) 32vw, 20vw" />
                </div>
              </div>
              <h3>{size.id} portrait</h3>
              <p className={styles.detail}>{sizeLabel(size)}<br />{size.use}</p>
              <p className={styles.price}>{formatPrice(size.price)}</p>
              <a
                className="button"
                aria-label={`Order ${size.id} portrait, ${formatPrice(size.price)}`}
                href={whatsappLink(`Hi ${site.name}, I'd like an ${size.id} portrait (${formatPrice(size.price)}).`)}
              >
                Order
              </a>
              <a className={styles.see} href="#wall" aria-label={`See ${size.id} on a wall`} onClick={() => setSelected(size.id)}>
                See it on a wall
              </a>
            </li>
          ))}
          <li>
            <div className={`${styles.picture} ${styles.signs}`}>
              {signs[0].boards.map(([width, height], index) => (
                <img key={index} src={`/signs/${signs[0].id}-${index + 1}.webp`} width={width} height={height} alt="" loading="lazy" />
              ))}
            </div>
            <h3>Hanging quote sign</h3>
            <p className={styles.detail}>{signs.length} designs<br />Strung and ready to hang</p>
            <p className={styles.price}>{formatPrice(signPrice)}</p>
            <a className="button" href="#signs">Choose a design</a>
          </li>
        </ul>
      </div>
      <SizePicker selected={selected} onSelect={setSelected} />
    </section>
  );
}
