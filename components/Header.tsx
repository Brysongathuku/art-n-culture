'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from '@/lib/services';
import { navigation, orderLink, site } from '@/lib/site';
import styles from './Header.module.css';

export default function Header() {
  const header = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const close = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero) {
      setPastHero(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      header.current?.querySelector<HTMLElement>(menuOpen ? '[data-menu-toggle]' : '[data-services-toggle]')?.focus();
      close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, servicesOpen]);

  const [about, ...rest] = navigation;

  return (
    <>
      <header className={styles.header} ref={header}>
        <div className={`wrap ${styles.inner}`}>
          <a className={styles.brand} href="/" aria-label={`${site.name}, home`} onClick={close}>
            <img src="/logo-mark.webp" width={440} height={195} alt="" />
            <span>{site.name}</span>
          </a>
          <nav id="main-menu" className={styles.nav} data-open={menuOpen} aria-label="Main" data-lenis-prevent>
            <a href={about.href} onClick={close}>{about.label}</a>
            <div className={styles.group}>
              <button
                type="button"
                data-services-toggle
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((open) => !open)}
              >
                Services
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" /></svg>
              </button>
              <ul id="services-menu" data-open={servicesOpen}>
                {services.map((service) => (
                  <li key={service.slug}>
                    <a href={`/services/${service.slug}`} onClick={close}>
                      {service.name}
                      <span>{service.price}</span>
                    </a>
                  </li>
                ))}
                <li><a href="/services" onClick={close}>See all services</a></li>
              </ul>
            </div>
            {rest.map((link) => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}
          </nav>
          <a className={`button ${styles.order}`} href={orderLink}>Order now</a>
          <button
            type="button"
            className={styles.toggle}
            data-menu-toggle
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={menuOpen ? 'm5 5 14 14M19 5 5 19' : 'M3 6h18M3 12h18M3 18h18'} /></svg>
          </button>
        </div>
      </header>
      <div className={styles.bar} data-visible={pastHero && !menuOpen} inert={!pastHero || menuOpen}>
        <a className="button" href={`tel:+${site.phone.international}`}>Call</a>
        <a className="button accent" href={orderLink}>Order on WhatsApp</a>
      </div>
    </>
  );
}
