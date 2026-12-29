<template>
  <button
    type="button"
    class="tune"
    :aria-label="`Site colour: ${label}. Pick another one`"
    @click="retune"
  >
    <span class="tune__swatch" aria-hidden="true" />
    <span class="tune__value">{{ label }}</span>
    <q-tooltip max-width="260px">{{ hint }}</q-tooltip>
  </button>
</template>

<script>
import { computed, defineComponent } from "vue";
import { retune, tuning } from "boot/theme";

export default defineComponent({
  name: "TuneButton",

  setup() {
    const label = computed(() =>
      tuning.value === null ? "purple" : `${tuning.value} nm`
    );
    const hint = computed(() =>
      tuning.value === null
        ? "This purple has no wavelength of its own: your brain mixes it from red and blue. Click to retune."
        : `This visit is tuned to light of about ${tuning.value} nanometres. Click to retune.`
    );
    return { label, hint, retune };
  },
});
</script>

<style lang="scss">
.tune {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  font: inherit;
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: var(--text-muted);
  cursor: pointer;

  &:hover {
    color: var(--text);
    background: var(--accent-soft);
  }
}

.tune__swatch {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--accent);
}

@media (max-width: 359px) {
  .tune__value {
    display: none;
  }
}
</style>
