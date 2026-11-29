import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

export const scrollToSection = (id: string, offset = -24) => {
  const target = document.getElementById(id);
  if (!target) return;

  if (activeLenis) {
    activeLenis.scrollTo(target, { offset });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
};

export const initSmoothScroll = (): (() => void) => {
  const lenis = new Lenis({
    duration: 1.25,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: "vertical",
    gestureOrientation: "vertical",
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.8,
  });

  activeLenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);

  const updateLenis = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(updateLenis);
  gsap.ticker.lagSmoothing(0);

  const handleAnchorClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;

    const destination = document.querySelector<HTMLElement>(href);
    if (!destination) return;

    event.preventDefault();
    lenis.scrollTo(destination, { offset: -24 });
  };

  document.addEventListener("click", handleAnchorClick);

  return () => {
    document.removeEventListener("click", handleAnchorClick);
    gsap.ticker.remove(updateLenis);
    lenis.destroy();
    if (activeLenis === lenis) {
      activeLenis = null;
    }
  };
};
