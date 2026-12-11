/**
 * Fades `[data-reveal]` blocks in as they scroll into view.
 * Content stays visible without JavaScript and for visitors who prefer reduced motion:
 * the hidden state only applies once `reveal-ready` is on <html>.
 */
export function installScrollReveal(): () => void {
  const root = document.documentElement;
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return () => {};
  }

  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  const show = (el: Element) => el.setAttribute("data-shown", "");

  // Anything already on screen stays put, so nothing flickers on load.
  for (const el of items) {
    if (el.getBoundingClientRect().top < window.innerHeight) show(el);
  }
  root.classList.add("reveal-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target);
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  for (const el of items) {
    if (!el.hasAttribute("data-shown")) observer.observe(el);
  }

  return () => {
    observer.disconnect();
    root.classList.remove("reveal-ready");
  };
}
