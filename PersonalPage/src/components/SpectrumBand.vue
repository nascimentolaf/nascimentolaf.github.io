<template>
  <section class="spectrum" aria-label="My work, by wavelength">
    <canvas
      ref="canvas"
      class="spectrum__wave"
      aria-hidden="true"
      @click="onWaveClick"
    />

    <ul class="spectrum__stops">
      <li v-for="(stop, i) in stops" :key="stop.label">
        <button
          type="button"
          class="spectrum__stop"
          :class="{ 'is-active': i === active }"
          :aria-pressed="i === active ? 'true' : 'false'"
          @click="select(i)"
        >
          <span class="spectrum__label">{{ stop.label }}</span>
          <span class="spectrum__measure">{{ stop.wavelength }}</span>
        </button>
      </li>
    </ul>

    <!-- All details share one grid cell, so the page never jumps. -->
    <div class="spectrum__details" aria-live="polite">
      <div
        v-for="(stop, i) in stops"
        :key="stop.label"
        class="spectrum__detail"
        :class="{ 'is-active': i === active }"
        :aria-hidden="i === active ? null : 'true'"
      >
        <p>{{ stop.text }}</p>
        <router-link v-if="stop.to" :to="stop.to" class="spectrum__link">{{
          stop.cta
        }}</router-link>
        <button
          v-else
          type="button"
          class="spectrum__link"
          @click="scrollToSection(stop.section)"
        >
          {{ stop.cta }}
        </button>
      </div>
    </div>
  </section>
</template>

<script>
import { defineComponent, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useQuasar } from "quasar";
import { tuning } from "boot/theme";
import { spectrum } from "src/data/profile";
import { scrollToSection } from "src/utils/scroll";

const COUNT = spectrum.length;
const VISIBLE = spectrum
  .map((stop, i) => (stop.visible ? i : -1))
  .filter((i) => i >= 0);
const DARK = spectrum.findIndex((stop) => stop.dark);
// Where the wave dies out: the start of the "dark" stop, if there is one.
const WAVE_END = DARK === -1 ? COUNT : DARK;

const FIRST_CYCLES = 0.55; // cycles across the first stop
const MIN_CYCLE_PX = 7; // shortest wavelength drawn, so it never blurs
const RAINBOW = ["#ff3b30", "#ff9500", "#f2c200", "#2fc14f", "#1a9cf0", "#7a3ff2"];

export default defineComponent({
  name: "SpectrumBand",

  setup() {
    const $q = useQuasar();
    const canvas = ref(null);
    const active = ref(Math.max(spectrum.findIndex((stop) => stop.current), 0));

    let frame = 0;
    let previous = 0;
    let phase = 0;
    let speed = 0;
    let focus = active.value; // eased position of the bulge
    let reducedMotion = false;
    let resizeObserver = null;

    function draw() {
      const el = canvas.value;
      if (el === null) return;
      const width = el.clientWidth;
      const height = el.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (el.width !== Math.round(width * ratio)) el.width = Math.round(width * ratio);
      if (el.height !== Math.round(height * ratio)) el.height = Math.round(height * ratio);

      const ctx = el.getContext("2d");
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const step = width / COUNT;
      const growth =
        Math.log(Math.max(step / MIN_CYCLE_PX, 2) / FIRST_CYCLES) / WAVE_END;
      const ink = getComputedStyle(el).color;

      // Ink everywhere, except the visible window, which shows its colours.
      const stroke = ctx.createLinearGradient(0, 0, width, 0);
      stroke.addColorStop(0, ink);
      if (VISIBLE.length > 0) {
        const from = VISIBLE[0] / COUNT;
        const to = (VISIBLE[VISIBLE.length - 1] + 1) / COUNT;
        stroke.addColorStop(from, ink);
        RAINBOW.forEach((color, i) => {
          const at = (i + 0.5) / RAINBOW.length;
          stroke.addColorStop(from + (to - from) * at, color);
        });
        stroke.addColorStop(to, ink);
      }
      stroke.addColorStop(1, ink);

      const dim = DARK === -1 ? 1 : Math.min(Math.abs(DARK - focus), 1) * 0.8 + 0.2;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 0.5) {
        const u = x / step;
        const angle =
          ((2 * Math.PI * FIRST_CYCLES) / growth) * (Math.exp(growth * u) - 1);
        const bulge = Math.exp(-(((u - focus - 0.5) / 0.6) ** 2));
        const tail = Math.min(Math.max((WAVE_END + 0.15 - u) / 0.3, 0), 1);
        const amplitude = (0.42 + 0.52 * bulge) * tail * dim;
        const y = height / 2 + Math.sin(angle - phase) * amplitude * (height / 2 - 2);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.stroke();
    }

    // The wave travels when it is excited, then settles within a few seconds.
    function tick(now) {
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      speed *= Math.exp(-dt * 0.9);
      phase += speed * dt;
      focus += (active.value - focus) * Math.min(dt * 7, 1);
      draw();
      const settled = speed < 0.05 && Math.abs(active.value - focus) < 0.002;
      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    function excite() {
      if (reducedMotion) {
        focus = active.value;
        draw();
        return;
      }
      speed = 7;
      if (frame === 0) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    function select(i) {
      active.value = i;
      excite();
    }

    function onWaveClick(event) {
      const box = canvas.value.getBoundingClientRect();
      const i = Math.floor(((event.clientX - box.left) / box.width) * COUNT);
      select(Math.min(Math.max(i, 0), COUNT - 1));
    }

    // The ink colour comes from the theme.
    watch([() => $q.dark.isActive, tuning], draw, { flush: "post" });

    onMounted(() => {
      reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(draw);
        resizeObserver.observe(canvas.value);
      }
      excite();
    });

    onBeforeUnmount(() => {
      cancelAnimationFrame(frame);
      if (resizeObserver !== null) resizeObserver.disconnect();
    });

    return { canvas, stops: spectrum, active, select, onWaveClick, scrollToSection };
  },
});
</script>

<style lang="scss">
.spectrum__wave {
  display: block;
  width: 100%;
  height: 120px;
  color: var(--text);
  cursor: pointer;

  @media (min-width: 700px) {
    height: 150px;
  }
}

.spectrum__stops {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 12px 0 0;
  padding: 0;
  list-style: none;

  @media (min-width: 360px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (min-width: 700px) {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}

.spectrum__stop {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 10px 8px 10px 0;
  border: 0;
  border-top: 2px solid var(--border);
  background: none;
  font: inherit;
  line-height: 1.35;
  text-align: left;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: var(--text);
    border-color: var(--text-subtle);
  }

  &.is-active {
    color: var(--accent);
    border-color: var(--accent);
  }
}

.spectrum__label {
  font-weight: 700;
}

.spectrum__measure {
  font-size: 0.85rem;
}

.spectrum__details {
  display: grid;
  margin-top: 16px;
}

.spectrum__detail {
  grid-area: 1 / 1;
  max-width: 44rem;
  visibility: hidden;
  opacity: 0;

  &.is-active {
    visibility: visible;
    opacity: 1;
    transition: opacity 0.35s ease;
  }

  p {
    margin: 0 0 8px;
    font-size: 1.1rem;
    line-height: 1.55;
    color: var(--text);
    text-wrap: pretty;
  }
}

.spectrum__link {
  padding: 4px 0;
  border: 0;
  background: none;
  font: inherit;
  font-weight: 600;
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;

  &:hover {
    color: var(--accent-strong);
  }
}
</style>
