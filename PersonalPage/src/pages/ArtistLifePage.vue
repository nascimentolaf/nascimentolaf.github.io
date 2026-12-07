<template>
  <q-page class="subpage">
    <div class="container subpage__inner">
      <header class="subpage__header">
        <p class="eyebrow">Beyond engineering</p>
        <h1 class="subpage__title">Artist's Life</h1>
        <p class="subpage__lead muted">
          This page gathers my ongoing artistic work, including photographic
          series, musical projects, performances, and experiments.
        </p>
      </header>

      <ul class="art-links">
        <li v-for="item in links" :key="item.title" v-reveal>
          <a
            class="art-link card card--interactive"
            :href="item.url"
            target="_blank"
            rel="noopener"
          >
            <span class="art-link__icon">
              <q-icon :name="item.icon" size="28px" />
            </span>
            <span class="art-link__text">
              <span class="art-link__title">{{ item.title }}</span>
              <span class="muted">{{ item.description }}</span>
            </span>
            <q-icon name="north_east" size="20px" class="art-link__arrow" />
          </a>
        </li>
      </ul>

      <p v-reveal class="art-note muted">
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

const links = [
  {
    title: "Photography",
    description: "Photographic series on VSCO",
    icon: "photo_camera",
    url: "https://vsco.co/per-lentes-meas/gallery",
  },
  {
    title: "Music",
    description: "Musical projects and performances",
    icon: "music_note",
    url: "https://www.instagram.com/olafhollow/",
  },
];

export default defineComponent({
  name: "ArtistLifePage",

  setup() {
    return { links };
  },
});
</script>

<style lang="scss">
.art-links {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  margin: 0 0 32px;
  padding: 0;
  list-style: none;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.art-link {
  display: flex;
  align-items: center;
  gap: 18px;
  height: 100%;
  color: var(--text);

  &:hover {
    color: var(--text);
    text-decoration: none;
  }
}

.art-link__icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 60px;
  height: 60px;
  border-radius: 16px;
  color: var(--accent);
  background: var(--accent-soft);
}

.art-link__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 0.92rem;
}

.art-link__title {
  font-size: 1.2rem;
  font-weight: 700;
}

.art-link__arrow {
  margin-left: auto;
  color: var(--text-subtle);
  transition: transform 0.2s ease, color 0.2s ease;

  .art-link:hover & {
    color: var(--accent);
    transform: translate(2px, -2px);
  }
}

.art-note {
  font-size: 1.02rem;
}
</style>
