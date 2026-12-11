/**
 * Keeps in-page links (#section) landing exactly under the sticky header.
 * The browser does the smooth scroll; once it settles we re-measure and correct,
 * so late layout changes (images, the mobile menu closing) cannot leave it off target.
 */
export function installAnchorScroll(): () => void {
  let cancel: (() => void) | undefined;

  const headerHeight = () => document.querySelector("header")?.offsetHeight ?? 0;

  const syncOffset = () => {
    document.documentElement.style.scrollPaddingTop = `${headerHeight()}px`;
  };

  const settle = (target: HTMLElement) => {
    cancel?.();
    let passes = 0;
    let timer: number | undefined;

    const stop = () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      for (const type of ["wheel", "touchstart", "keydown"] as const) {
        window.removeEventListener(type, stop);
      }
      cancel = undefined;
    };

    const correct = () => {
      syncOffset();
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const wanted = Math.min(
        Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight()),
        max,
      );
      if (Math.abs(wanted - window.scrollY) > 1) {
        window.scrollTo({ top: wanted, behavior: "instant" });
      }
      passes += 1;
      if (passes < 3) timer = window.setTimeout(correct, 350);
      else stop();
    };

    // Runs once scrolling has been quiet for a moment (works without `scrollend`).
    function onScroll() {
      if (passes > 0) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(correct, 160);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    for (const type of ["wheel", "touchstart", "keydown"] as const) {
      window.addEventListener(type, stop, { passive: true });
    }
    timer = window.setTimeout(correct, 160);
    cancel = stop;
  };

  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return;
    const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
    const id = link?.getAttribute("href")?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    syncOffset();
    settle(target);
  };

  syncOffset();
  window.addEventListener("resize", syncOffset);
  document.addEventListener("click", onClick);
  return () => {
    cancel?.();
    window.removeEventListener("resize", syncOffset);
    document.removeEventListener("click", onClick);
  };
}
