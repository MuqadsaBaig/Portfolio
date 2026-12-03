import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    document.body.classList.add('has-custom-cursor');

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dotPosition = { ...target };
    const ringPosition = { ...target };
    let visible = false;
    let last = performance.now();
    let frame = 0;

    // The dot follows almost instantly, the ring eases with a short trail.
    // Frames are driven by rAF so bounce/jitter from CSS transitions is gone.
    const render = (now) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      const dotEase = 1 - Math.exp(-delta / 0.018);
      const ringEase = 1 - Math.exp(-delta / 0.055);

      dotPosition.x += (target.x - dotPosition.x) * dotEase;
      dotPosition.y += (target.y - dotPosition.y) * dotEase;
      ringPosition.x += (target.x - ringPosition.x) * ringEase;
      ringPosition.y += (target.y - ringPosition.y) * ringEase;

      dot.style.transform = `translate3d(${dotPosition.x - 2}px, ${dotPosition.y - 2}px, 0)`;
      ring.style.transform = `translate3d(${ringPosition.x}px, ${ringPosition.y}px, 0) translate(-50%, -50%)`;
      frame = window.requestAnimationFrame(render);
    };
    frame = window.requestAnimationFrame(render);

    const move = (event) => {
      if (!visible) {
        visible = true;
        dotPosition.x = event.clientX;
        dotPosition.y = event.clientY;
        ringPosition.x = event.clientX;
        ringPosition.y = event.clientY;
        dot.classList.add('visible');
        ring.classList.add('visible');
      }
      target.x = event.clientX;
      target.y = event.clientY;
    };

    const over = (event) => {
      const targetElement = event.target instanceof Element ? event.target.closest('[data-cursor],a,button') : null;
      const text = targetElement?.dataset.cursor ?? '';
      label.textContent = text;
      ring.classList.toggle('interactive', Boolean(targetElement));
      ring.classList.toggle('labeled', Boolean(text));
    };

    const down = () => ring.classList.add('pressed');
    const up = () => ring.classList.remove('pressed');

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} />
      </div>
    </>
  );
}
