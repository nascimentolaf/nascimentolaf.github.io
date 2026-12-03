import { boot } from "quasar/wrappers";

// v-reveal: fades an element in the first time it scrolls into view.
// Content stays visible if IntersectionObserver is unavailable.
let observer = null;

function getObserver() {
  if (observer === null && typeof IntersectionObserver !== "undefined") {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
  }
  return observer;
}

export default boot(({ app }) => {
  app.directive("reveal", {
    mounted(el) {
      const io = getObserver();
      if (io === null) return;
      el.classList.add("reveal");
      io.observe(el);
    },
    unmounted(el) {
      if (observer !== null) observer.unobserve(el);
    },
  });
});
