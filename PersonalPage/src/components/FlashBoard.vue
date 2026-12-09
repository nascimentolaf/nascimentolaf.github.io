<template>
  <section
    ref="root"
    class="flash"
    :class="{ 'is-running': running }"
    :style="{ '--flash-duration': `${duration}ms` }"
    aria-roledescription="carousel"
    aria-label="Flash info: quick facts from my CV"
    @pointerenter="onPointer($event, true)"
    @pointerleave="onPointer($event, false)"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @keydown.left="go(-1)"
    @keydown.right="go(1)"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <Transition name="flash-mark">
      <q-icon
        :key="index"
        :name="facts[index].icon"
        class="flash__mark"
        aria-hidden="true"
      />
    </Transition>

    <header class="flash__top">
      <p class="flash__label">
        <span class="flash__pulse" aria-hidden="true" />
        Flash info
        <span class="flash__hint">· quick facts from my CV</span>
      </p>
      <p class="flash__counter" aria-hidden="true">
        <strong>{{ pad(index + 1) }}</strong> / {{ pad(facts.length) }}
      </p>
    </header>

    <!-- Every slide sits in the same grid cell, so the board keeps the height
         of the tallest fact and the page below never jumps. -->
    <div class="flash__stage" :aria-live="running ? 'off' : 'polite'">
      <article
        v-for="(fact, i) in facts"
        :key="fact.value"
        class="flash__slide"
        :class="{ 'is-active': i === index }"
        :aria-hidden="i === index ? null : 'true'"
        aria-roledescription="slide"
        :aria-label="`${i + 1} of ${facts.length}`"
      >
        <p class="chip flash__category">
          <q-icon :name="fact.icon" size="16px" /> {{ fact.category }}
        </p>
        <p class="flash__value">
          <span class="flash__tiles" aria-hidden="true">
            <span
              v-for="(char, c) in i === index ? display : toChars(fact.value)"
              :key="c"
              :class="char === ' ' ? 'flash__gap' : 'flash__tile'"
              >{{ char === " " ? "" : char }}</span
            >
          </span>
          <span class="sr-only">{{ fact.value }}</span>
        </p>
        <p class="flash__text">{{ fact.text }}</p>
        <router-link v-if="fact.to" :to="fact.to" class="flash__cta">
          {{ fact.cta }} <q-icon name="arrow_forward" size="18px" />
        </router-link>
        <button
          v-else
          type="button"
          class="flash__cta"
          @click="scrollToSection(fact.section)"
        >
          {{ fact.cta }} <q-icon name="arrow_forward" size="18px" />
        </button>
      </article>
    </div>

    <ol class="flash__progress">
      <li v-for="(fact, i) in facts" :key="fact.value">
        <button
          type="button"
          class="flash__segment"
          :class="{ 'is-done': i < index, 'is-current': i === index }"
          :aria-label="`Show fact ${i + 1}: ${fact.category}`"
          :aria-current="i === index ? 'true' : null"
          @click="show(i)"
        >
          <span class="flash__fill" @animationend="onFillEnd(i)" />
        </button>
      </li>
    </ol>

    <footer class="flash__controls">
      <q-btn
        flat
        no-caps
        dense
        class="flash__shuffle"
        icon="shuffle"
        label="Surprise me"
        @click="shuffle"
      />
      <div class="flash__nav">
        <q-btn
          flat
          round
          dense
          class="icon-btn"
          icon="chevron_left"
          aria-label="Previous fact"
          title="Previous"
          @click="go(-1)"
        />
        <q-btn
          flat
          round
          dense
          class="icon-btn"
          :icon="playing ? 'pause' : 'play_arrow'"
          :aria-label="playing ? 'Pause flash info' : 'Play flash info'"
          :title="playing ? 'Pause' : 'Play'"
          @click="playing = !playing"
        />
        <q-btn
          flat
          round
          dense
          class="icon-btn"
          icon="chevron_right"
          aria-label="Next fact"
          title="Next"
          @click="go(1)"
        />
      </div>
    </footer>
  </section>
</template>

<script>
import {
  computed,
  defineComponent,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from "vue";
import { flashFacts } from "src/data/profile";
import { scrollToSection } from "src/utils/scroll";

// How long each fact stays on the board, and how long its headline takes to
// settle on the split-flap tiles.
const DURATION_MS = 7000;
const SCRAMBLE_MS = 700;
const FLAP_MS = 45;
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/";
const SWIPE_PX = 48;

const toChars = (value) => [...value.toUpperCase()];
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const pad = (n) => String(n).padStart(2, "0");

export default defineComponent({
  name: "FlashBoard",

  setup() {
    const facts = flashFacts;
    const root = ref(null);
    const index = ref(Math.floor(Math.random() * facts.length));
    const display = ref(toChars(facts[index.value].value));

    // `playing` is the visitor's choice; the board also holds still while
    // hovered, keyboard-focused, off-screen or in a background tab.
    const playing = ref(true);
    const hovered = ref(false);
    const focused = ref(false);
    const inView = ref(true);
    const pageHidden = ref(false);
    const reducedMotion = ref(false);

    const running = computed(
      () =>
        playing.value &&
        !hovered.value &&
        !focused.value &&
        inView.value &&
        !pageHidden.value
    );

    // Split-flap effect: every tile cycles through random glyphs, and they
    // settle on the real characters one by one, from left to right.
    let frame = 0;
    function scramble(value) {
      cancelAnimationFrame(frame);
      const target = toChars(value);
      if (reducedMotion.value) {
        display.value = target;
        return;
      }
      const noise = () =>
        target.map((char, i) =>
          i < settled || char === " " ? char : randomGlyph()
        );
      let settled = 0;
      let lastFlap = 0;
      const start = performance.now();
      display.value = noise();

      const tick = (now) => {
        const progress = Math.min((now - start) / SCRAMBLE_MS, 1);
        settled = Math.floor(progress * target.length);
        if (progress === 1) {
          display.value = target;
          return;
        }
        if (now - lastFlap >= FLAP_MS) {
          display.value = noise();
          lastFlap = now;
        }
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    watch(index, (i) => scramble(facts[i].value));

    function show(i) {
      index.value = i;
    }

    function go(step) {
      index.value = (index.value + step + facts.length) % facts.length;
    }

    function shuffle() {
      const other = Math.floor(Math.random() * (facts.length - 1));
      index.value = other >= index.value ? other + 1 : other;
    }

    function onFillEnd(i) {
      if (i === index.value) go(1);
    }

    function onPointer(event, inside) {
      if (event.pointerType === "mouse") hovered.value = inside;
    }

    // Pause for keyboard users only: a mouse click also focuses a button,
    // and the board would otherwise stay frozen after the pointer leaves.
    function onFocusIn(event) {
      try {
        focused.value = event.target.matches(":focus-visible");
      } catch {
        focused.value = false;
      }
    }

    function onFocusOut(event) {
      if (root.value === null || !root.value.contains(event.relatedTarget)) {
        focused.value = false;
      }
    }

    let touchX = 0;
    let touchY = 0;
    function onTouchStart(event) {
      touchX = event.changedTouches[0].clientX;
      touchY = event.changedTouches[0].clientY;
    }

    function onTouchEnd(event) {
      const dx = event.changedTouches[0].clientX - touchX;
      const dy = event.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
        go(dx < 0 ? 1 : -1);
      }
    }

    function onVisibilityChange() {
      pageHidden.value = document.hidden;
    }

    let observer = null;
    onMounted(() => {
      const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
      reducedMotion.value = motion.matches;
      // No auto-rotation for visitors who asked for less motion; they can
      // still press play.
      if (motion.matches) playing.value = false;

      document.addEventListener("visibilitychange", onVisibilityChange);
      if (typeof IntersectionObserver !== "undefined") {
        observer = new IntersectionObserver(
          ([entry]) => {
            inView.value = entry.isIntersecting;
          },
          { threshold: 0.35 }
        );
        observer.observe(root.value);
      }
      scramble(facts[index.value].value);
    });

    onBeforeUnmount(() => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (observer !== null) observer.disconnect();
    });

    return {
      root,
      facts,
      index,
      display,
      playing,
      running,
      duration: DURATION_MS,
      toChars,
      pad,
      show,
      go,
      shuffle,
      onFillEnd,
      onPointer,
      onFocusIn,
      onFocusOut,
      onTouchStart,
      onTouchEnd,
      scrollToSection,
    };
  },
});
</script>

<style lang="scss">
.flash {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 20px 20px 12px;
  border: 1px solid transparent;
  border-radius: 18px;
  // Gradient border: an accent sweep across opposite corners.
  background: linear-gradient(var(--bg-elevated), var(--bg-elevated)) padding-box,
    linear-gradient(
        135deg,
        var(--accent),
        var(--border) 38%,
        var(--border) 62%,
        var(--accent)
      )
      border-box;
  box-shadow: 0 24px 48px -30px var(--glow);

  .body--light & {
    box-shadow: var(--shadow), 0 24px 48px -30px var(--glow);
  }

  @media (min-width: 640px) {
    padding: 26px 32px 14px;
  }

  // Dotted texture, fading in towards the bottom-right corner.
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image: radial-gradient(var(--border) 1.2px, transparent 1.4px);
    background-size: 16px 16px;
    -webkit-mask-image: linear-gradient(120deg, transparent 35%, #000 100%);
    mask-image: linear-gradient(120deg, transparent 35%, #000 100%);
    pointer-events: none;
  }

  // Soft accent glow in the top-left corner.
  &::after {
    content: "";
    position: absolute;
    top: -180px;
    left: -140px;
    z-index: -1;
    width: 380px;
    height: 380px;
    background: radial-gradient(closest-side, var(--glow), transparent);
    pointer-events: none;
  }

  p {
    margin: 0;
  }
}

// Large icon of the current fact, as a watermark.
.flash__mark {
  position: absolute;
  top: 48px;
  right: -22px;
  z-index: -1;
  font-size: 112px;
  color: var(--accent);
  opacity: 0.08;
  transform: rotate(-12deg);
  pointer-events: none;

  @media (min-width: 640px) {
    top: 36px;
    right: -6px;
    font-size: 168px;
  }
}

.flash-mark-enter-active,
.flash-mark-leave-active {
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.flash-mark-enter-from {
  opacity: 0;
  transform: rotate(-36deg) scale(0.8);
}

.flash-mark-leave-to {
  opacity: 0;
  transform: rotate(8deg) scale(1.1);
}

// ---------- Header ----------

.flash__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.flash__label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text);
}

.flash__hint {
  display: none;
  margin-left: -4px;
  letter-spacing: 0.06em;
  text-transform: none;
  color: var(--text-subtle);

  @media (min-width: 640px) {
    display: inline;
  }
}

// "Live" dot: it pulses while the board is rotating.
.flash__pulse {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: var(--accent);
    opacity: 0;
  }

  .flash.is-running &::after {
    animation: flash-pulse 1.8s ease-out infinite;
  }
}

@keyframes flash-pulse {
  from {
    opacity: 0.6;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(3.2);
  }
}

.flash__counter {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: var(--text-subtle);

  strong {
    font-weight: 600;
    color: var(--accent);
  }
}

// ---------- Slides ----------

.flash__stage {
  display: grid;
}

.flash__slide {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0s linear 0.3s;

  &.is-active {
    opacity: 1;
    visibility: visible;
    transform: none;
    transition: opacity 0.5s ease 0.15s,
      transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) 0.15s, visibility 0s;
  }
}

.flash__category {
  font-weight: 600;
}

.flash__value {
  margin-top: 14px !important;
}

.flash__tiles {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  font-family: var(--font-mono);
  font-size: clamp(1.7rem, 6vw, 2.5rem);
  font-weight: 600;
  line-height: 1;
}

// One split-flap tile, with the hinge line across its middle.
.flash__tile {
  position: relative;
  display: inline-grid;
  place-items: center;
  min-width: 1.05em;
  height: 1.4em;
  padding: 0 0.08em;
  border-radius: 8px;
  color: var(--accent);
  background: var(--accent-soft);
  box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--accent) 16%, transparent);

  &::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 0;
    left: 0;
    height: 1px;
    background: var(--bg-elevated);
    opacity: 0.85;
  }
}

.flash__gap {
  width: 0.3em;
}

.flash__text {
  max-width: 36rem;
  margin-top: 16px !important;
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--text);
  text-wrap: pretty;
}

.flash__cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  // Pinned to the bottom of the board, so it stays put from fact to fact.
  margin-top: auto;
  padding: 14px 0 0;
  border: 0;
  background: none;
  font: inherit;
  font-weight: 600;
  color: var(--accent);
  cursor: pointer;

  .q-icon {
    transition: transform 0.2s ease;
  }

  &:hover {
    color: var(--accent-strong);
    text-decoration: none;

    .q-icon {
      transform: translateX(4px);
    }
  }
}

// ---------- Progress & controls ----------

.flash__progress {
  display: flex;
  gap: 4px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;

  li {
    flex: 1;
  }
}

// A tall, invisible button around a thin bar, for an easy touch target.
.flash__segment {
  position: relative;
  display: block;
  width: 100%;
  height: 20px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;

  &::before,
  .flash__fill {
    content: "";
    position: absolute;
    top: 50%;
    right: 0;
    left: 0;
    height: 4px;
    margin-top: -2px;
    border-radius: 999px;
  }

  &::before {
    background: var(--border);
    transition: background-color 0.2s ease;
  }

  &:hover::before {
    background: color-mix(in srgb, var(--accent) 35%, var(--border));
  }
}

.flash__fill {
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;

  .flash__segment.is-done & {
    opacity: 0.55;
    transform: scaleX(1);
  }

  .flash__segment.is-current & {
    animation: flash-fill var(--flash-duration, 7s) linear forwards;
    animation-play-state: paused;
  }

  .flash.is-running .flash__segment.is-current & {
    animation-play-state: running;
  }
}

@keyframes flash-fill {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.flash__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
}

.flash__nav {
  display: flex;
  gap: 2px;
  margin-right: -6px;
}

.flash__shuffle {
  margin-left: -8px;
  padding: 4px 8px !important;
  border-radius: 8px !important;
  font-weight: 600;
  color: var(--accent) !important;

  .q-icon {
    font-size: 18px;
    transition: transform 0.35s ease;
  }

  &:hover .q-icon {
    transform: rotate(180deg);
  }
}

// The global reduced-motion rule shortens every animation, which would make
// the progress bar skip through the facts. Auto-play starts paused for these
// visitors; if they press play, the bar keeps its real duration.
@media (prefers-reduced-motion: reduce) {
  .flash .flash__segment.is-current .flash__fill {
    animation-duration: var(--flash-duration, 7s) !important;
  }
}
</style>
