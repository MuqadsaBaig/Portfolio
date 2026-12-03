import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  };

  return (
    <button
      className={`back-to-top${visible ? ' visible' : ''}`}
      type="button"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={goTop}
      aria-label="Back to top"
    >
      <span>↑</span><small>Top</small>
    </button>
  );
}
