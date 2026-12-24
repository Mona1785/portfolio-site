export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Runs `callback` the first time `node` scrolls into view. Returns a cleanup. */
export function onceInView(
  node: Element,
  callback: () => void,
  options?: IntersectionObserverInit,
) {
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      observer.disconnect();
      callback();
    }
  }, options);
  observer.observe(node);
  return () => observer.disconnect();
}
