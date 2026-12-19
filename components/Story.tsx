'use client';

import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Portrait from './Portrait';
import { formatPrice, site, sizes } from '@/lib/site';
import styles from './Story.module.css';

gsap.registerPlugin(useGSAP);

const steps = [
  { title: 'Send your photo', text: 'Share it on WhatsApp, or bring it to the shop.' },
  { title: 'Choose your size', text: 'From A4 for a desk to A0 for a whole wall.' },
  { title: 'Hang your portrait', text: `Pick it up at ${site.address.line1}.` },
];

const largest = sizes[sizes.length - 1];
const outlines = sizes.slice(1, -1);
const pauses = [1500, 2600];

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const onWall = useRef(false);
  const running = useRef<gsap.core.Timeline | null>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(steps.length - 1);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || step >= pauses.length) return;
    const timer = setTimeout(() => setStep(step + 1), pauses[step]);
    return () => clearTimeout(timer);
  }, [playing, step]);

  useGSAP(
    () => {
      const print = root.current?.querySelector<HTMLElement>('[data-print]');
      const slot = root.current?.querySelector<HTMLElement>('[data-slot]');
      if (!print || !slot) return;

      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      running.current?.kill();
      const timeline = gsap.timeline({ defaults: { ease: 'power3.inOut' } });
      running.current = timeline;

      if (step === 0) {
        timeline.to([print, '[data-outline]'], { autoAlpha: 0, duration: 0.3 });
        onWall.current = false;
        return;
      }

      if (!onWall.current) {
        gsap.set(print, { x: 0, y: 0, scale: 1, rotation: 0 });
        const from = slot.getBoundingClientRect();
        const to = print.getBoundingClientRect();
        timeline
          .set(print, {
            autoAlpha: 1,
            x: from.left + from.width / 2 - to.left - to.width / 2,
            y: from.top + from.height / 2 - to.top - to.height / 2,
            scale: from.width / to.width,
          })
          .to(print, { x: 0, duration: 0.95 }, 'fly')
          .to(print, { y: 0, duration: 0.95, ease: 'back.inOut(1.3)' }, 'fly')
          .to(print, { scale: outlines[0].width / largest.width, duration: 0.95 }, 'fly')
          .to(print, { rotation: 5, duration: 0.45, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 'fly');
        onWall.current = true;
      }

      if (step === 1) {
        timeline
          .to('[data-outline]', { autoAlpha: 1, duration: 0.35, stagger: 0.1 }, '-=0.35')
          .to(print, { scale: outlines[outlines.length - 1].width / largest.width, duration: 0.9 }, '+=0.1');
      } else {
        timeline
          .to('[data-outline]', { autoAlpha: 0, duration: 0.3 })
          .to(print, { x: 0, y: 0, scale: 1, duration: 0.8 }, '<')
          .to(print, { rotation: 1.6, duration: 0.18, ease: 'power2.out' })
          .to(print, { rotation: 0, duration: 1.1, ease: 'elastic.out(1, 0.35)' });
      }

      if (still) timeline.progress(1);
    },
    { scope: root, dependencies: [step] },
  );

  const choose = (index: number) => {
    setPlaying(false);
    setStep(index);
  };

  return (
    <section className={styles.story} ref={root} aria-labelledby="story-title">
      <div className={styles.copy}>
        <h2 id="story-title">From your phone to your wall</h2>
        <ol>
          {steps.map((item, index) => (
            <li key={item.title}>
              <button type="button" aria-current={index === step ? 'step' : undefined} onClick={() => choose(index)}>
                <span className={styles.number}>{index + 1}</span>
                <span>
                  <strong>{item.title}</strong>
                  {item.text}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.scene} aria-hidden="true">
        <img className={styles.room} src="/sitting-room-wide.webp" width={1920} height={960} alt="" loading="lazy" />
        <div className={styles.wall}>
          {outlines.map((size) => (
            <div className={styles.outline} data-outline key={size.id} style={{ width: `${(size.width / largest.width) * 100}%` }}>
              <span>{size.id}</span>
            </div>
          ))}
          <div className={styles.print} data-print>
            <Portrait id="red-chair" decorative sizes="(max-width: 1000px) 34vw, 15vw" />
          </div>
        </div>
        <div className={styles.phone}>
          <img src="/phone.webp" width={734} height={1498} alt="" loading="lazy" />
          <div className={styles.screen}>
            <div className={styles.status}><span>9:41</span><i /><svg viewBox="0 0 44 14"><path d="M1 13V9h3v4zM6 13V6h3v7zM11 13V3h3v10zM22 2h17v10H22zM40 5h2v4h-2z" /></svg></div>
            <div className={styles.contact}>
              <span className={styles.avatar}><img src="/logo-mark.webp" alt="" /></span>
              <span><b>{site.name}</b>online</span>
            </div>
            <div className={styles.chat}>
              <div className={styles.sent}>
                <span className={styles.photo} data-slot><img src="/portraits/red-chair-480.webp" alt="" loading="lazy" /></span>
                Can you make this into a portrait?
              </div>
              <div className={styles.received}>Yes! Which size would you like?</div>
              {step > 0 && <div className={styles.sent}>{largest.id} please</div>}
              {step > 0 && <div className={styles.received}>Great choice. {formatPrice(largest.price)}</div>}
              {step > 1 && <div className={styles.received}>Your portrait is ready!</div>}
            </div>
            <div className={styles.compose}><span>Message</span><i /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
