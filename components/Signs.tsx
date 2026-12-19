'use client';

import { useRef, type PointerEvent } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { formatPrice, signPrice, signs, site, whatsappLink } from '@/lib/site';
import styles from './Signs.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const swing = (sign: Element, angle: number) =>
  gsap
    .timeline({ overwrite: true })
    .to(sign, { rotation: angle, duration: 0.3, ease: 'power2.out', overwrite: true })
    .to(sign, { rotation: 0, duration: 2.6, ease: 'elastic.out(1.2, 0.22)' });

export default function Signs() {
  const root = useRef<HTMLElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top 65%',
          end: 'bottom 35%',
          onToggle: ({ isActive, direction }) => {
            if (!isActive) return;
            gsap.utils.toArray<HTMLElement>('[data-sign]').forEach((sign, index) => {
              gsap.delayedCall(index * 0.07, () => swing(sign, direction * (6 - index * 0.6)));
            });
          },
        });
      });
    },
    { scope: root },
  );

  const nudge = contextSafe((event: PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sign = event.currentTarget.querySelector('[data-sign]');
    if (sign) swing(sign, event.movementX < 0 ? 5 : -5);
  });

  return (
    <section id="signs" className={styles.section} ref={root} aria-labelledby="signs-title">
      <div className={`wrap ${styles.head}`}>
        <h2 id="signs-title">Hanging quotes</h2>
        <p>Words for your home, strung together and ready to hang. <strong>{formatPrice(signPrice)} each.</strong></p>
      </div>
      <ul className={styles.rail} tabIndex={0} aria-label="Hanging quotes">
        {signs.map((sign) => (
          <li key={sign.id} onPointerEnter={nudge}>
            <div className={styles.sign} data-sign role="img" aria-label={sign.alt}>
              <svg viewBox="0 0 100 24" aria-hidden="true"><path d="M50 2 22 24M50 2l28 22" /><circle cx="50" cy="2.5" r="2.5" /></svg>
              <div className={styles.boards}>
                {sign.boards.map(([width, height], index) => (
                  <img
                    key={index}
                    className={sign.id === 'welcome' ? styles.shaped : styles.board}
                    src={`/signs/${sign.id}-${index + 1}.webp`}
                    width={width}
                    height={height}
                    alt=""
                    loading="lazy"
                    draggable={false}
                  />
                ))}
              </div>
            </div>
            <div className={styles.foot}>
              <h3>{sign.name}</h3>
              <p className={styles.price}>{formatPrice(signPrice)}</p>
              <a className="button" href={whatsappLink(`Hi ${site.name}, I'd like the "${sign.name}" quote sign (${formatPrice(signPrice)}).`)}>
                Order
              </a>
            </div>
          </li>
        ))}
      </ul>
      <div className={`wrap ${styles.custom}`}>
        <h3>Have your own words in mind?</h3>
        <a className="button" href={whatsappLink(`Hi ${site.name}, I'd like a custom hanging quote. The words are: `)}>
          Order a custom quote
        </a>
      </div>
    </section>
  );
}
