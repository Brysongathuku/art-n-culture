'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import type { EmblaCarouselType } from 'embla-carousel';
import Portrait from './Portrait';
import { finishNames, portraits, site, whatsappLink } from '@/lib/site';
import styles from './Gallery.module.css';

export default function Gallery() {
  const [viewport, embla] = useEmblaCarousel({ loop: true, align: 'center', skipSnaps: true });
  const frames = useRef<(HTMLDivElement | null)[]>([]);
  const [current, setCurrent] = useState(0);

  const tween = useCallback((api: EmblaCarouselType) => {
    const progress = api.scrollProgress();
    const { slideLooper } = api.internalEngine();

    api.scrollSnapList().forEach((snap, index) => {
      let distance = snap - progress;
      slideLooper.loopPoints.forEach((point) => {
        const target = point.target();
        if (point.index !== index || target === 0) return;
        distance = target < 0 ? snap - (1 + progress) : snap + (1 - progress);
      });

      const frame = frames.current[index];
      if (!frame) return;
      const offset = Math.max(-2.5, Math.min(2.5, distance * portraits.length));
      frame.style.transform = `perspective(1100px) rotateY(${offset * -24}deg) scale(${1 - Math.abs(offset) * 0.13})`;
      frame.style.filter = `brightness(${1 - Math.min(Math.abs(offset), 2) * 0.28})`;
    });
  }, []);

  useEffect(() => {
    if (!embla) return;
    const select = () => setCurrent(embla.selectedScrollSnap());

    tween(embla);
    select();
    embla.on('scroll', tween).on('reInit', tween).on('slideFocus', tween).on('select', select);
    return () => {
      embla.off('scroll', tween).off('reInit', tween).off('slideFocus', tween).off('select', select);
    };
  }, [embla, tween]);

  const finish = finishNames[portraits[current].finish];

  return (
    <section id="portraits" className={styles.gallery} aria-labelledby="gallery-title">
      <div className={`wrap ${styles.head}`}>
        <h2 id="gallery-title">Portraits we have made</h2>
        <div className={styles.arrows}>
          <button type="button" aria-label="Previous portrait" onClick={() => embla?.scrollPrev()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" /></svg>
          </button>
          <button type="button" aria-label="Next portrait" onClick={() => embla?.scrollNext()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" /></svg>
          </button>
        </div>
      </div>
      <div className={styles.viewport} ref={viewport} role="group" aria-roledescription="carousel" aria-label="Finished portraits">
        <div className={styles.track}>
          {portraits.map((portrait, index) => (
            <div className={styles.slide} key={portrait.id} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${portraits.length}`}>
              <div ref={(node) => { frames.current[index] = node; }}>
                <Portrait id={portrait.id} sizes="(max-width: 860px) 64vw, 26vw" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={`wrap ${styles.caption}`}>
        <p aria-live="polite">{finish}</p>
        <a className="button accent" href={whatsappLink(`Hi ${site.name}, I'd like one like this: ${finish}.`)}>
          Order one like this
        </a>
      </div>
    </section>
  );
}
