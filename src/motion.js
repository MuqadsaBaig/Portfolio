import { useEffect } from 'react';

const EASE = 'cubic-bezier(.2,.75,.25,1)';
const SELECTOR = '[data-reveal], [data-tilt], [data-magnetic], [data-parallax]';

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function setupReveal(node) {
  const delay = Number(node.dataset.revealDelay || 0) / 1000;
  node.style.opacity = '0';
  node.style.transform = 'translateY(48px) scale(.985)';
  node.style.filter = 'blur(9px)';
  const transition = `opacity .95s ${delay}s ${EASE}, transform .95s ${delay}s ${EASE}, filter .95s ${delay}s ${EASE}`;
  node.style.transition = transition;

  let timer;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      node.style.opacity = '1';
      node.style.transform = 'none';
      node.style.filter = 'blur(0px)';
      observer.disconnect();
      timer = window.setTimeout(() => {
        ['opacity', 'transform', 'filter', 'transition'].forEach((property) => node.style.removeProperty(property));
      }, 1000 + delay * 1000);
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0 },
  );
  observer.observe(node);

  return () => {
    observer.disconnect();
    if (timer) window.clearTimeout(timer);
  };
}

function setupParallax(node) {
  const trigger = node.parentElement || node;
  let frame = 0;
  const update = () => {
    frame = 0;
    const rect = trigger.getBoundingClientRect();
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    const offset = (-12 + Math.min(1, Math.max(0, progress)) * 24) * node.offsetHeight * 0.01;
    node.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
  };
  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();

  return () => {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    if (frame) window.cancelAnimationFrame(frame);
  };
}

function setupTilt(node) {
  if (window.matchMedia('(pointer: coarse)').matches) return () => {};
  node.style.perspective = '1000px';
  node.style.transformStyle = 'preserve-3d';
  const move = (event) => {
    const bounds = node.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    node.style.transition = `transform .55s ${EASE}`;
    node.style.transform = `perspective(1000px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  };
  const leave = () => {
    node.style.transition = `transform .8s ${EASE}`;
    node.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  };
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerleave', leave);
  return () => {
    node.removeEventListener('pointermove', move);
    node.removeEventListener('pointerleave', leave);
  };
}

function setupMagnetic(node) {
  if (window.matchMedia('(pointer: coarse)').matches) return () => {};
  const move = (event) => {
    const bounds = node.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.18;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.18;
    node.style.transition = `transform .35s ${EASE}`;
    node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const leave = () => {
    node.style.transition = 'transform .55s cubic-bezier(.2,1.4,.4,1)';
    node.style.transform = 'translate3d(0, 0, 0)';
  };
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerleave', leave);
  return () => {
    node.removeEventListener('pointermove', move);
    node.removeEventListener('pointerleave', leave);
  };
}

function setupNode(node) {
  const cleanups = [];
  if (node.hasAttribute('data-reveal')) cleanups.push(setupReveal(node));
  if (node.hasAttribute('data-parallax')) cleanups.push(setupParallax(node));
  if (node.hasAttribute('data-tilt')) cleanups.push(setupTilt(node));
  if (node.hasAttribute('data-magnetic')) cleanups.push(setupMagnetic(node));
  return () => cleanups.forEach((cleanup) => cleanup());
}

export function useMotion(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion()) return undefined;

    const cleanups = new Map();
    const register = () => {
      root.querySelectorAll(SELECTOR).forEach((node) => {
        if (cleanups.has(node)) return;
        cleanups.set(node, setupNode(node));
      });
    };
    register();

    const mutations = new MutationObserver(register);
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      cleanups.forEach((cleanup) => cleanup());
      cleanups.clear();
    };
  }, [ref]);
}
