<template>
  <q-layout view="hHh lpR fff">
    <q-header class="site-header">
      <div class="container site-header__inner">
        <router-link to="/" class="brand" aria-label="Home">
          <span class="brand__mark" aria-hidden="true">AN</span>
          <span class="brand__name">{{ profile.name }}</span>
        </router-link>

        <nav class="site-nav gt-sm" aria-label="Main">
          <router-link
            v-for="page in pages"
            :key="page.to"
            :to="page.to"
            class="site-nav__link"
            exact-active-class="is-active"
          >
            {{ page.label }}
          </router-link>
        </nav>

        <div class="site-header__actions">
          <ThemeToggle />
          <q-btn
            flat
            round
            dense
            class="icon-btn lt-md"
            icon="menu"
            aria-label="Open menu"
            @click="drawerOpen = true"
          />
        </div>
      </div>
    </q-header>

    <q-drawer
      v-model="drawerOpen"
      side="right"
      overlay
      behavior="mobile"
      :width="300"
      class="mobile-menu"
    >
      <div class="mobile-menu__inner">
        <div class="mobile-menu__top">
          <span class="eyebrow">Menu</span>
          <q-btn
            flat
            round
            dense
            class="icon-btn"
            icon="close"
            aria-label="Close menu"
            @click="drawerOpen = false"
          />
        </div>

        <nav aria-label="Pages">
          <router-link
            v-for="page in pages"
            :key="page.to"
            :to="page.to"
            class="mobile-menu__link"
            exact-active-class="is-active"
            @click="drawerOpen = false"
          >
            <q-icon :name="page.icon" size="20px" />
            {{ page.label }}
          </router-link>
        </nav>

        <template v-if="$route.path === '/'">
          <p class="eyebrow mobile-menu__label">On this page</p>
          <nav aria-label="Sections">
            <button
              v-for="section in sections"
              :key="section.id"
              type="button"
              class="mobile-menu__section"
              @click="goToSection(section.id)"
            >
              {{ section.label }}
            </button>
          </nav>
        </template>

        <p class="eyebrow mobile-menu__label">Elsewhere</p>
        <SocialLinks labelled />
      </div>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer class="site-footer">
      <div class="container site-footer__inner">
        <span>© {{ year }} {{ profile.name }}</span>
        <span>
          Built with Vue.js &amp; Quasar ·
          <a :href="profile.repo" target="_blank" rel="noopener">View source</a>
        </span>
      </div>
    </q-footer>
  </q-layout>
</template>

<script>
import { defineComponent, ref } from "vue";
import ThemeToggle from "components/ThemeToggle.vue";
import SocialLinks from "components/SocialLinks.vue";
import { profile, sections } from "src/data/profile";
import { scrollToSection } from "src/utils/scroll";

const pages = [
  { to: "/", label: "Home", icon: "home" },
  { to: "/CV", label: "CV & Resume", icon: "description" },
  { to: "/ArtistLife", label: "Artist's Life", icon: "brush" },
];

export default defineComponent({
  name: "MainLayout",

  components: { ThemeToggle, SocialLinks },

  setup() {
    const drawerOpen = ref(false);

    function goToSection(id) {
      drawerOpen.value = false;
      // let the drawer start closing before scrolling
      setTimeout(() => scrollToSection(id), 150);
    }

    return {
      profile,
      pages,
      sections,
      drawerOpen,
      goToSection,
      year: new Date().getFullYear(),
    };
  },
});
</script>

<style lang="scss">
.site-header {
  background: var(--header-bg) !important;
  color: var(--text) !important;
  border-bottom: 1px solid var(--border);
  backdrop-filter: saturate(180%) blur(12px);
  -webkit-backdrop-filter: saturate(180%) blur(12px);
}

.site-header__inner {
  display: flex;
  align-items: center;
  gap: 24px;
  height: var(--header-h);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-right: auto;
  color: var(--text);
  font-weight: 700;
  letter-spacing: -0.01em;

  &:hover {
    color: var(--text);
    text-decoration: none;
  }
}

.brand__mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid var(--border);
}

.site-nav {
  display: flex;
  gap: 4px;
}

.site-nav__link {
  position: relative;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-muted);

  &:hover {
    color: var(--text);
    background: var(--accent-soft);
    text-decoration: none;
  }

  &.is-active {
    color: var(--accent);
  }
}

.site-header__actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

// ---------- Mobile menu ----------

.mobile-menu.q-drawer,
.mobile-menu .q-drawer {
  background: var(--bg-elevated);
  color: var(--text);
}

.mobile-menu__inner {
  padding: 16px 20px 32px;
}

.mobile-menu__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.mobile-menu__label {
  margin: 28px 0 8px;
  color: var(--text-subtle);
}

.mobile-menu__link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: var(--radius-sm);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text);

  &:hover,
  &.is-active {
    color: var(--accent);
    background: var(--accent-soft);
    text-decoration: none;
  }
}

.mobile-menu__section {
  display: block;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  font: inherit;
  text-align: left;
  color: var(--text-muted);
  cursor: pointer;

  &:hover {
    color: var(--accent);
    background: var(--accent-soft);
  }
}

// ---------- Footer ----------

.site-footer {
  background: transparent !important;
  color: var(--text-subtle) !important;
  border-top: 1px solid var(--border);
  font-size: 0.875rem;
}

.site-footer__inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  padding-top: 24px;
  padding-bottom: 24px;
}
</style>
