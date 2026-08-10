import { onMounted, onBeforeUnmount, ref } from "vue";

/**
 * Adds a data attribute driven scroll-reveal to any element with [data-reveal]
 * inside the given container ref. GPU-friendly (opacity/transform only),
 * respects prefers-reduced-motion, and only observes what's on screen.
 */
export function useReveal(rootMargin = "0px 0px -10% 0px") {
  const container = ref<HTMLElement | null>(null);
  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = container.value
      ? container.value.querySelectorAll<HTMLElement>("[data-reveal]")
      : document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (prefersReduced) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.revealDelay ?? "0";
            el.style.animationDelay = `${delay}ms`;
            el.classList.add("is-visible");
            observer?.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin }
    );

    targets.forEach((el) => observer?.observe(el));
  });

  onBeforeUnmount(() => observer?.disconnect());

  return { container };
}
