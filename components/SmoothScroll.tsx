'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ lerp: 0.16 });
    const tick = (time: number) => lenis.raf(time * 1000);

    const followAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      const target = link && link.pathname === window.location.pathname && document.getElementById(link.hash.slice(1));
      if (!target) return;

      event.preventDefault();
      const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      lenis.scrollTo(target.getBoundingClientRect().top + window.scrollY - padding);
      window.history.pushState(null, '', link.hash);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    };

    lenis.on('scroll', ScrollTrigger.update);
    document.addEventListener('click', followAnchor);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      document.removeEventListener('click', followAnchor);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
