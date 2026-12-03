<template>
  <q-btn
    flat
    round
    dense
    class="icon-btn"
    :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
    :aria-label="label"
    @click="toggle"
  >
    <q-tooltip>{{ label }}</q-tooltip>
  </q-btn>
</template>

<script>
import { computed, defineComponent } from "vue";
import { useQuasar } from "quasar";
import { setTheme } from "boot/theme";

export default defineComponent({
  name: "ThemeToggle",

  setup() {
    const $q = useQuasar();
    const label = computed(() =>
      $q.dark.isActive ? "Switch to light theme" : "Switch to dark theme"
    );

    return {
      label,
      toggle: () => setTheme(!$q.dark.isActive),
    };
  },
});
</script>
