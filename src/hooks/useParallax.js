import { useEffect, useRef } from 'react';

export default function useParallax(factor = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    // Em touch, o redimensionamento da barra de endereço do navegador durante
    // o scroll já mexe com o layout — recalcular o parallax nesse meio tempo
    // só soma instabilidade. É um enfeite de desktop, então só roda lá.
    const isTouch = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (isTouch) return;

    let ticking = false;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const offset = rect.top * factor;
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [factor]);

  return ref;
}
