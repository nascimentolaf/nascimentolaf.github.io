<template>
  <h1 class="chirp">
    <span class="sr-only">{{ name }}</span>
    <span
      v-for="(word, w) in words"
      :key="w"
      class="chirp__word"
      aria-hidden="true"
      ><span
        v-for="letter in word"
        :key="letter.i"
        class="chirp__letter"
        :style="{ '--wdth': letter.width }"
        >{{ letter.char }}</span
      ></span
    >
  </h1>
</template>

<script>
import { computed, defineComponent } from "vue";

// Width axis of the Anybody typeface, in percent.
const WIDEST = 150;
const NARROWEST = 50;

// The name set as a chirp: letters go from stretched to condensed, like the
// wave underneath goes from long to short wavelengths.
export default defineComponent({
  name: "ChirpName",

  props: {
    name: { type: String, required: true },
  },

  setup(props) {
    const words = computed(() => {
      const parts = props.name.split(" ");
      const last = Math.max(parts.join("").length - 1, 1);
      let i = 0;
      return parts.map((part) =>
        [...part].map((char) => {
          const width = Math.round(
            WIDEST - ((WIDEST - NARROWEST) * i) / last
          );
          return { char, width, i: i++ };
        })
      );
    });

    return { words };
  },
});
</script>

<style lang="scss">
.chirp {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.22em;
  margin: 0;
  font-family: var(--font-display);
  // Sized to fill the container (viewport minus its padding): "NASCIMENTO" is
  // about 6em wide, the full name about 10em. Adjust if the name changes.
  font-size: calc((100vw - 48px) / 6.15);
  font-weight: 800;
  line-height: 0.92;
  letter-spacing: 0;
  text-transform: uppercase;
  color: var(--text);

  @media (min-width: 700px) {
    flex-wrap: nowrap;
    font-size: calc((100vw - 48px) / 10.2);
  }

  @media (min-width: 1024px) {
    font-size: min(calc((100vw - 96px) / 10.2), 6.75rem);
  }
}

.chirp__word {
  display: inline-flex;
}

.chirp__letter {
  font-variation-settings: "wdth" var(--wdth);
  animation: chirp-in 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
}

@keyframes chirp-in {
  from {
    font-variation-settings: "wdth" 90;
  }
}
</style>
