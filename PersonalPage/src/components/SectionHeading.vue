<template>
  <header class="section-heading">
    <span class="eyebrow">{{ index }}</span>
    <h2>{{ title }}</h2>
    <span class="section-heading__rule" aria-hidden="true" />
  </header>
</template>

<script>
import { defineComponent } from "vue";

export default defineComponent({
  name: "SectionHeading",

  props: {
    index: { type: String, default: "" },
    title: { type: String, required: true },
  },
});
</script>

<style lang="scss">
.section-heading {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 28px;

  h2 {
    margin: 0;
    font-size: 1.6rem;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: var(--text);
  }
}

.section-heading__rule {
  flex: 1;
  height: 1px;
  align-self: center;
  background: var(--border);
}
</style>
