import '@styles/lenis.css';
import Lenis from 'lenis';

export function initSmoothScroll() {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new Lenis({ autoRaf: true });
  }
}
