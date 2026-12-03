<template>
  <ul class="social-links" :class="{ 'social-links--labelled': labelled }">
    <li v-for="item in items" :key="item.label">
      <q-btn
        v-if="!labelled"
        flat
        round
        class="icon-btn"
        type="a"
        :href="item.url"
        target="_blank"
        rel="noopener"
        :icon="iconFor(item.icon)"
        :aria-label="item.label"
      >
        <q-tooltip>{{ item.label }}</q-tooltip>
      </q-btn>
      <a
        v-else
        class="social-links__row"
        :href="item.url"
        target="_blank"
        rel="noopener"
      >
        <q-icon :name="iconFor(item.icon)" size="20px" />
        <span>{{ item.label }}</span>
        <q-icon name="north_east" size="14px" class="social-links__arrow" />
      </a>
    </li>
  </ul>
</template>

<script>
import { defineComponent } from "vue";
import {
  fabGithub,
  fabGoogleScholar,
  fabLinkedin,
  fabOrcid,
} from "@quasar/extras/fontawesome-v6";
import { socials } from "src/data/profile";

// Brand icons are imported as SVG paths, so no icon font is downloaded.
const SOCIAL_ICONS = {
  github: fabGithub,
  linkedin: fabLinkedin,
  orcid: fabOrcid,
  scholar: fabGoogleScholar,
};

export default defineComponent({
  name: "SocialLinks",

  props: {
    // Show each link as a full row with its label (used in the mobile menu).
    labelled: { type: Boolean, default: false },
  },

  setup() {
    return {
      items: socials,
      iconFor: (name) => SOCIAL_ICONS[name] || name,
    };
  },
});
</script>

<style lang="scss">
.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.social-links--labelled {
  flex-direction: column;
  gap: 2px;
}

.social-links__row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  color: var(--text-muted);

  &:hover {
    color: var(--accent);
    background: var(--accent-soft);
    text-decoration: none;
  }
}

.social-links__arrow {
  margin-left: auto;
  opacity: 0.6;
}
</style>
