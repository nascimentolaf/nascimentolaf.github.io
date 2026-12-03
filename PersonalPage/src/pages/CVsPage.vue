<template>
  <q-page class="subpage">
    <div class="container subpage__inner">
      <header class="subpage__header">
        <p class="eyebrow">Documents</p>
        <h1 class="subpage__title">CV &amp; Resume</h1>
        <p class="subpage__lead muted">
          Download my latest academic CV or my one-page resume. For a quick
          overview, see the
          <router-link to="/">experience and publications</router-link> on the
          home page.
        </p>
      </header>

      <ul class="documents">
        <li
          v-for="doc in documents"
          :key="doc.file"
          v-reveal
          class="document card card--interactive"
        >
          <div class="document__icon">
            <q-icon :name="doc.icon" size="26px" />
          </div>
          <div class="document__body">
            <div class="document__meta">
              <span class="chip">PDF</span>
              <span class="chip">{{ doc.language }}</span>
            </div>
            <h2 class="document__title">{{ doc.title }}</h2>
            <p class="muted">{{ doc.description }}</p>
          </div>
          <div class="document__actions">
            <q-btn
              unelevated
              no-caps
              class="btn btn--solid"
              icon="visibility"
              label="View"
              type="a"
              :href="doc.file"
              target="_blank"
              rel="noopener"
            />
            <q-btn
              flat
              no-caps
              class="btn btn--outline"
              icon="download"
              label="Download"
              type="a"
              :href="doc.file"
              :download="downloadName(doc)"
            />
          </div>
        </li>
      </ul>

      <section v-reveal class="card profiles">
        <div>
          <h2 class="subheading">Prefer an online profile?</h2>
          <p class="muted">
            My academic record is also available on these platforms.
          </p>
        </div>
        <SocialLinks />
      </section>
    </div>
  </q-page>
</template>

<script>
import { defineComponent } from "vue";
import SocialLinks from "components/SocialLinks.vue";
import { documents, profile } from "src/data/profile";

export default defineComponent({
  name: "CVsPage",

  components: { SocialLinks },

  setup() {
    // e.g. "Alaf-Nascimento-Academic-CV.pdf"
    const downloadName = (doc) =>
      `${profile.name} ${doc.title}`.replace(/\s+/g, "-") + ".pdf";

    return { documents, downloadName };
  },
});
</script>

<style lang="scss">
.documents {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0 0 32px;
  padding: 0;
  list-style: none;
}

.document {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 20px;
  align-items: start;

  @media (min-width: 720px) {
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
  }

  p {
    margin: 0;
  }
}

.document__icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  color: var(--accent);
  background: var(--accent-soft);
}

.document__meta {
  display: flex;
  gap: 6px;
  margin-bottom: 8px;

  .chip {
    padding: 0 10px;
    font-size: 0.72rem;
  }
}

.document__title {
  margin: 0 0 4px;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--text);
}

.document__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  grid-column: 1 / -1;

  @media (min-width: 720px) {
    grid-column: auto;
  }
}

.profiles {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  .subheading {
    margin-bottom: 4px;
  }

  p {
    margin: 0;
  }
}
</style>
