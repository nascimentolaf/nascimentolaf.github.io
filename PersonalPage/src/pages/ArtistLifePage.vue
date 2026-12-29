<template>
  <q-page class="subpage">
    <div class="container subpage__inner">
      <header class="subpage__header">
        <h1 class="subpage__title">Artist's Life</h1>
        <p class="subpage__lead muted">
          Light again, and sound, but with no deadlines this time. This is where
          I gather my photographic series, musical projects, performances, and
          experiments.
        </p>
      </header>

      <ul class="acts">
        <li v-for="item in artLinks" :key="item.title">
          <a class="act" :href="item.url" target="_blank" rel="noopener">
            <span class="act__kind">{{ item.title }}</span>
            <span class="act__name">{{ item.name }}</span>
            <span class="act__text">{{ item.description }}</span>
            <q-icon name="north_east" size="28px" class="act__arrow" />
          </a>
        </li>
      </ul>

      <p class="art-note muted">
        For collaborations, exhibitions, performances, or commissions, feel free
        to
        <a
          href="https://www.linkedin.com/in/nascimentolaf"
          target="_blank"
          rel="noopener"
          >get in touch</a
        >.
      </p>
    </div>
  </q-page>
</template>

<script>
import { defineComponent } from "vue";
import { artLinks } from "src/data/profile";

export default defineComponent({
  name: "ArtistLifePage",

  setup() {
    return { artLinks };
  },
});
</script>

<style lang="scss">
.acts {
  margin: 0 0 32px;
  padding: 0;
  list-style: none;
  border-bottom: 1px solid var(--border);
}

.act {
  position: relative;
  display: grid;
  gap: 4px;
  padding: 28px 48px 28px 0;
  border-top: 1px solid var(--border);
  color: var(--text);

  &:hover {
    color: var(--accent);
    text-decoration: none;
  }
}

.act__kind {
  font-weight: 700;
}

.act__name {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 7.5vw, 4.25rem);
  font-weight: 800;
  line-height: 1.05;
  font-variation-settings: "wdth" 75;
  transition: font-variation-settings 0.4s ease;

  .act:hover &,
  .act:focus-visible & {
    font-variation-settings: "wdth" 100;
  }
}

.act__text {
  color: var(--text-muted);
}

.act__arrow {
  position: absolute;
  top: 28px;
  right: 0;
}

.art-note {
  font-size: 1.02rem;
}
</style>
