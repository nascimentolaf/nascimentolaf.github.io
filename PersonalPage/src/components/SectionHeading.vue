<template>
  <h2 class="section-heading" :style="{ '--wdth': width }">{{ title }}</h2>
</template>

<script>
import { computed, defineComponent } from "vue";
import { sections } from "src/data/profile";

const WIDEST = 150;
const NARROWEST = 70;

// Headings get narrower down the page, like the wavelengths in the hero.
export default defineComponent({
  name: "SectionHeading",

  props: {
    // Id of the section in `sections` (profile.js): sets the letter width.
    section: { type: String, required: true },
    title: { type: String, required: true },
  },

  setup(props) {
    const width = computed(() => {
      const i = Math.max(sections.findIndex(({ id }) => id === props.section), 0);
      return Math.round(
        WIDEST - ((WIDEST - NARROWEST) * i) / Math.max(sections.length - 1, 1)
      );
    });
    return { width };
  },
});
</script>

<style lang="scss">
.section-heading {
  margin: 0 0 28px;
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 5vw, 2.75rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: 0;
  font-variation-settings: "wdth" var(--wdth);
  color: var(--text);
  text-wrap: balance;
}
</style>
