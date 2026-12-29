<template>
  <div class="lamp" :class="{ 'is-on': lit }">
    <form class="lamp__form" @submit.prevent="sending ? stop() : send()">
      <label for="lamp-input" class="lamp__title">Say it with light</label>
      <p>
        Type a short word and this panel will blink it, one bit at a time: light
        on for 1, off for 0. It's called on-off keying, and I designed a
        transmitter that works this way.
      </p>
      <div class="lamp__row">
        <input
          id="lamp-input"
          v-model="message"
          class="lamp__input"
          type="text"
          :maxlength="MAX_LENGTH"
          :readonly="sending"
          autocomplete="off"
          spellcheck="false"
        />
        <button type="submit" class="lamp__button" :disabled="!message.trim()">
          {{ sending ? "Stop" : "Transmit" }}
        </button>
      </div>
    </form>

    <p class="lamp__bits" aria-hidden="true">
      <span v-for="(byte, b) in bytes" :key="b" class="lamp__byte"
        ><span
          v-for="(bit, i) in byte"
          :key="i"
          :class="{ 'is-sent': b * 8 + i < position }"
          >{{ bit }}</span
        ></span
      >
    </p>
    <p class="lamp__status" role="status">{{ status }}</p>
  </div>
</template>

<script>
import { computed, defineComponent, onBeforeUnmount, ref, watch } from "vue";

const MAX_LENGTH = 8;
// Alternating bits give one flash every two bits: 180 ms per bit stays under
// the 3 flashes per second allowed by WCAG 2.3.1. Do not go faster.
const BIT_MS = 180;

export default defineComponent({
  name: "LightMessage",

  setup() {
    const message = ref("Olá");
    const position = ref(0);
    const sending = ref(false);
    const status = ref("");
    let timer = 0;

    const bytes = computed(() =>
      [...new TextEncoder().encode(message.value.trim())].map((byte) =>
        byte.toString(2).padStart(8, "0")
      )
    );
    const lit = computed(
      () => sending.value && bytes.value.join("")[position.value - 1] === "1"
    );

    function stop() {
      clearInterval(timer);
      sending.value = false;
      position.value = 0;
      status.value = "";
    }

    function finish() {
      clearInterval(timer);
      sending.value = false;
      position.value = bytes.value.length * 8;
      status.value = `Received: “${message.value.trim()}”. ${position.value} bits, no errors.`;
    }

    function send() {
      const total = bytes.value.length * 8;
      if (total === 0) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      status.value = "Transmitting…";
      position.value = 0;
      sending.value = true;
      timer = setInterval(() => {
        if (position.value >= total) finish();
        else position.value += 1;
      }, BIT_MS);
    }

    // Editing the message starts over.
    watch(message, () => {
      position.value = 0;
      status.value = "";
    });
    onBeforeUnmount(() => clearInterval(timer));

    return { MAX_LENGTH, message, bytes, position, sending, status, lit, send, stop };
  },
});
</script>

<style lang="scss">
.lamp {
  padding: 24px;
  border-radius: var(--radius);
  color: var(--text);
  background: var(--bg-elevated);
  border: 1px solid var(--border);

  // Hard switching: a lamp is either on or off.
  &.is-on {
    color: var(--accent-contrast);
    background: var(--accent);
  }

  p {
    margin: 0;
  }

  @media (min-width: 640px) {
    padding: 32px;
  }
}

.lamp__title {
  display: block;
  margin-bottom: 8px;
  font-size: 1.25rem;
  font-weight: 700;
}

.lamp__form p {
  max-width: 34rem;
}

.lamp__row {
  display: flex;
  gap: 8px;
  margin-top: 20px;
}

.lamp__input,
.lamp__button {
  height: 48px;
  border: 2px solid currentColor;
  border-radius: var(--radius-sm);
  font: inherit;
  color: inherit;
  background: transparent;
}

.lamp__input {
  flex: 1;
  min-width: 0;
  max-width: 240px;
  padding: 0 14px;
}

.lamp__button {
  padding: 0 20px;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

.lamp__bits {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 14px;
  min-height: 3.2em;
  margin-top: 24px !important;
  align-content: flex-start;
  font-family: var(--font-mono);
  font-size: 0.95rem;
}

.lamp__byte span {
  opacity: 0.55;

  &.is-sent {
    font-weight: 600;
    opacity: 1;
  }
}

.lamp__status {
  min-height: 1.65em;
  font-weight: 600;
}
</style>
