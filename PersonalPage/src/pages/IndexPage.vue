<template>
  <q-page class="home">
    <header class="hero container">
      <ChirpName :name="profile.name" />
      <div class="hero__row">
        <img
          class="hero__photo"
          :src="profile.photo"
          :alt="`Portrait of ${profile.name}`"
          width="104"
          height="104"
        />
        <div class="hero__text">
          <p class="hero__statement">{{ profile.statement }}</p>
          <p class="hero__tagline muted">
            {{ profile.role }}. {{ profile.tagline }}
          </p>
        </div>
        <div class="hero__cta">
          <q-btn
            unelevated
            no-caps
            class="btn btn--solid"
            label="CV & Resume"
            to="/CV"
          />
          <SocialLinks class="hero__socials" />
        </div>
      </div>
      <SpectrumBand />
    </header>

    <div class="container home__grid">
      <aside class="side">
        <nav class="section-nav" aria-label="Sections">
          <ul>
            <li v-for="section in sections" :key="section.id">
              <button
                type="button"
                class="section-nav__item"
                :class="{ 'is-active': activeSection === section.id }"
                :aria-current="activeSection === section.id ? 'true' : null"
                @click="scrollToSection(section.id)"
              >
                {{ section.label }}
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      <!-- Content -->
      <div class="content">
        <FlashBoard v-reveal class="home__flash" />

        <section id="about" class="section">
          <SectionHeading section="about" title="About" />
          <div v-reveal class="prose">
            <p class="prose__lead">
              I like systems that have no excuse for being late.
            </p>
            <p>
              I'm a PhD student at the
              <a href="https://www.ip-paris.fr/en" target="_blank" rel="noopener"
                >Institut Polytechnique de Paris</a
              >, researching critical systems and mobile networks, specifically
              real-time scheduling for 5G NR in industrial SCADA systems. My
              background is in electronics and telecommunications, with
              <strong>over 5 years of R&amp;D</strong> experience spanning
              hardware and software for IoT systems.
            </p>
            <p>
              I hold a bachelor's degree in Electrical Engineering from the
              <a href="https://www.ufes.br/" target="_blank" rel="noopener"
                >Federal University of Espírito Santo</a
              >
              (Brazil), a double diploma in Computer Engineering from
              <a
                href="https://www.telecom-paris.fr/en/home"
                target="_blank"
                rel="noopener"
                >Télécom Paris</a
              >, and a master's degree in Embedded Systems and Information
              Processing from the Institut Polytechnique de Paris. Along the
              way, I developed centralized supervision for industrial PLCs at
              the
              <a
                href="https://www.synchrotron-soleil.fr/en"
                target="_blank"
                rel="noopener"
                >SOLEIL synchrotron</a
              >, enabled remote access to Matter IoT devices at
              <a href="https://www.orange.com/en" target="_blank" rel="noopener"
                >Orange</a
              >, and explored Visible Light Communication at UFES's
              Telecommunications Laboratory (LabTel).
            </p>
            <p>
              I've also been active in science outreach and student life, from
              the Museum of Life Sciences to the Tutorial Education Program, and
              I keep an
              <router-link to="/ArtistLife">artistic practice</router-link> in
              photography and music.
            </p>
          </div>

          <ul v-reveal class="highlights">
            <li v-for="item in highlights" :key="item.label" class="highlight">
              <span class="highlight__value">{{ item.value }}</span>
              <span class="highlight__label">{{ item.label }}</span>
            </li>
          </ul>

          <div v-reveal class="interests">
            <h3 class="subheading">Research interests</h3>
            <ul class="chip-list">
              <li v-for="item in researchInterests" :key="item" class="chip">
                {{ item }}
              </li>
            </ul>
          </div>
        </section>

        <section id="experience" class="section">
          <SectionHeading section="experience" title="Experience" />
          <ol class="timeline">
            <li
              v-for="job in experience"
              :key="job.position + job.period"
              v-reveal
              class="timeline__item"
            >
              <p class="timeline__period">{{ job.period }}</p>
              <div class="timeline__body">
                <h3 class="timeline__title">{{ job.position }}</h3>
                <p class="timeline__org">
                  <a :href="job.url" target="_blank" rel="noopener">{{
                    job.company
                  }}</a>
                  <span class="muted"> · {{ job.location }}</span>
                </p>
                <ul class="timeline__details">
                  <li v-for="detail in job.details" :key="detail">
                    {{ detail }}
                  </li>
                </ul>
                <ul class="chip-list">
                  <li v-for="tag in job.tags" :key="tag" class="chip">
                    {{ tag }}
                  </li>
                  <li v-for="n in job.publications || []" :key="'pub' + n">
                    <button
                      type="button"
                      class="chip chip--ref"
                      :aria-label="`Go to publication ${n}`"
                      @click="scrollToSection(`pub-${n}`)"
                    >
                      <q-icon name="article" size="14px" /> Publication [{{ n }}]
                    </button>
                  </li>
                </ul>
              </div>
            </li>
          </ol>
          <router-link to="/CV" class="more-link">
            View full CV and resume <q-icon name="arrow_forward" size="18px" />
          </router-link>
        </section>

        <section id="education" class="section">
          <SectionHeading section="education" title="Education" />
          <ol class="timeline">
            <li
              v-for="edu in education"
              :key="edu.degree"
              v-reveal
              class="timeline__item"
            >
              <p class="timeline__period">{{ edu.period }}</p>
              <div class="timeline__body">
                <h3 class="timeline__title">{{ edu.degree }}</h3>
                <p class="timeline__org">
                  <a :href="edu.url" target="_blank" rel="noopener">{{
                    edu.institution
                  }}</a>
                  <span class="muted"> · {{ edu.location }}</span>
                </p>
                <p v-if="edu.note" class="timeline__note">
                  <q-icon name="verified" size="16px" /> {{ edu.note }}
                </p>
                <ul class="timeline__details">
                  <li v-for="detail in edu.details" :key="detail">
                    {{ detail }}
                  </li>
                </ul>
              </div>
            </li>
          </ol>
        </section>

        <section id="publications" class="section">
          <SectionHeading section="publications" title="Publications" />
          <ol class="publications">
            <li
              v-for="(pub, i) in publications"
              :id="`pub-${i + 1}`"
              :key="pub.title"
              v-reveal
              class="publication"
            >
              <span class="publication__index">[{{ i + 1 }}]</span>
              <div>
                <p class="publication__title">{{ pub.title }}</p>
                <p class="publication__authors">
                  <template
                    v-for="(part, j) in splitAuthors(pub.authors)"
                    :key="j"
                  >
                    <strong v-if="part === authorMe">{{ part }}</strong>
                    <template v-else>{{ part }}</template>
                  </template>
                </p>
                <p class="publication__venue">
                  <em>{{ pub.venue }}</em> · {{ pub.year }}
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section id="awards" class="section">
          <SectionHeading section="awards" title="Honours & Awards" />
          <ul class="awards">
            <li
              v-for="award in awards"
              :key="award.title"
              v-reveal
              class="award"
            >
              <q-icon :name="award.icon" size="32px" class="award__icon" />
              <p class="timeline__period">{{ award.year }}</p>
              <h3 class="award__title">{{ award.title }}</h3>
              <p class="award__org">{{ award.org }}</p>
              <p class="award__desc muted">{{ award.description }}</p>
              <a
                v-if="award.link"
                :href="award.link.url"
                target="_blank"
                rel="noopener"
                class="more-link"
              >
                {{ award.link.label }} <q-icon name="north_east" size="16px" />
              </a>
            </li>
          </ul>
        </section>

        <section id="more" class="section">
          <SectionHeading section="more" title="Languages & Volunteering" />
          <div class="more-grid">
            <div v-reveal>
              <h3 class="subheading">
                <q-icon name="translate" size="20px" /> Languages
              </h3>
              <ul class="languages">
                <li
                  v-for="lang in languages"
                  :key="lang.name"
                  class="language"
                >
                  <div class="language__row">
                    <span class="language__name">{{ lang.name }}</span>
                    <span
                      class="language__meter"
                      role="img"
                      :aria-label="`${lang.label}, level ${lang.level} of 5`"
                    >
                      <span
                        v-for="n in 5"
                        :key="n"
                        class="language__dot"
                        :class="{ 'is-on': n <= lang.level }"
                      />
                    </span>
                  </div>
                  <p class="language__label muted">
                    {{ lang.label }}
                    <template v-if="lang.note">· {{ lang.note }}</template>
                  </p>
                </li>
              </ul>
            </div>

            <div v-reveal>
              <h3 class="subheading">
                <q-icon name="volunteer_activism" size="20px" /> Volunteering
              </h3>
              <ul class="volunteering">
                <li v-for="item in volunteering" :key="item.role">
                  <p class="timeline__period">{{ item.period }}</p>
                  <p class="volunteering__role">{{ item.role }}</p>
                  <p class="volunteering__org muted">{{ item.org }}</p>
                  <p class="muted">{{ item.description }}</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="hello" class="section">
          <SectionHeading section="hello" title="Say hello" />
          <LightMessage />
          <p class="hello__note">
            That message never leaves your screen. To reach me for real,
            <a v-if="profile.email" :href="`mailto:${profile.email}`"
              >send me an email</a
            >
            <a
              v-else
              href="https://www.linkedin.com/in/nascimentolaf"
              target="_blank"
              rel="noopener"
              >write to me on LinkedIn</a
            >. I'm in {{ profile.location }}.
          </p>
        </section>
      </div>
    </div>
  </q-page>
</template>

<script>
import { defineComponent, onBeforeUnmount, onMounted, ref } from "vue";
import ChirpName from "components/ChirpName.vue";
import FlashBoard from "components/FlashBoard.vue";
import LightMessage from "components/LightMessage.vue";
import SectionHeading from "components/SectionHeading.vue";
import SocialLinks from "components/SocialLinks.vue";
import SpectrumBand from "components/SpectrumBand.vue";
import {
  authorMe,
  awards,
  education,
  experience,
  highlights,
  languages,
  profile,
  publications,
  researchInterests,
  sections,
  volunteering,
} from "src/data/profile";
import { scrollToSection } from "src/utils/scroll";

export default defineComponent({
  name: "IndexPage",

  components: {
    ChirpName,
    FlashBoard,
    LightMessage,
    SectionHeading,
    SocialLinks,
    SpectrumBand,
  },

  setup() {
    const activeSection = ref(sections[0].id);
    let frame = 0;

    // Scroll-spy: the active section is the last one whose top has passed
    // ~35% of the viewport, or the last section once the page bottom is reached.
    function updateActiveSection() {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        activeSection.value = sections[sections.length - 1].id;
        return;
      }
      const threshold = window.innerHeight * 0.35;
      let current = sections[0].id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el !== null && el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      activeSection.value = current;
    }

    function onScroll() {
      if (frame === 0) frame = requestAnimationFrame(updateActiveSection);
    }

    onMounted(() => {
      window.addEventListener("scroll", onScroll, { passive: true });
      updateActiveSection();
    });

    onBeforeUnmount(() => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== 0) cancelAnimationFrame(frame);
    });

    // Splits an author list so the site owner's name can be emphasized.
    function splitAuthors(authors) {
      return authors
        .split(authorMe)
        .flatMap((part, i) => (i === 0 ? [part] : [authorMe, part]))
        .filter((part) => part !== "");
    }

    return {
      profile,
      sections,
      highlights,
      researchInterests,
      experience,
      education,
      publications,
      authorMe,
      awards,
      languages,
      volunteering,
      activeSection,
      scrollToSection,
      splitAuthors,
    };
  },
});
</script>

<style lang="scss">
.home__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);

  @media (min-width: 1024px) {
    grid-template-columns: 180px minmax(0, 1fr);
    gap: 72px;
  }
}

// ---------- Hero ----------

.hero {
  padding-top: 32px;
  padding-bottom: 56px;

  @media (min-width: 1024px) {
    padding-top: 40px;
  }
}

.hero__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
  margin: 28px 0 24px;

  @media (min-width: 700px) {
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 28px;
  }

  @media (min-width: 1024px) {
    grid-template-columns: auto minmax(0, 1fr) auto;
  }
}

.hero__photo {
  display: block;
  width: 104px;
  height: 104px;
  border-radius: var(--radius);
  object-fit: cover;
}

.hero__statement {
  margin: 0;
  font-size: clamp(1.45rem, 3.4vw, 2rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.015em;
  color: var(--text);
  text-wrap: balance;
}

.hero__tagline {
  max-width: 40rem;
  margin: 10px 0 0;
  font-size: 1.05rem;
  text-wrap: pretty;
}

.hero__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;

  @media (min-width: 700px) {
    grid-column: 2;
  }

  @media (min-width: 1024px) {
    flex-direction: column;
    align-items: flex-end;
    grid-column: auto;
  }
}

// ---------- Section navigation (desktop only) ----------

.side {
  display: none;

  @media (min-width: 1024px) {
    display: block;
  }
}

.section-nav {
  position: sticky;
  top: calc(var(--header-h) + 32px);

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
}

.section-nav__item {
  padding: 5px 0;
  border: 0;
  background: none;
  font: inherit;
  text-align: left;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.15s ease;

  &:hover {
    color: var(--text);
  }

  &.is-active {
    font-weight: 700;
    color: var(--accent);
  }
}

// ---------- Content sections ----------

.section {
  padding: 48px 0;
  scroll-margin-top: calc(var(--header-h) + 8px);

  @media (min-width: 1024px) {
    padding: 56px 0;
  }
}

.prose {
  color: var(--text-muted);
  font-size: 1.05rem;

  p {
    margin: 0 0 1.1em;
  }

  strong {
    color: var(--text);
    font-weight: 600;
  }

  .prose__lead {
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.35;
    color: var(--text);
  }
}

.hello__note {
  margin: 20px 0 0;
}

.highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 32px 0;
  padding: 0;
  list-style: none;

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.highlight {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.highlight__value {
  font-family: var(--font-display);
  font-size: 1.9rem;
  font-weight: 800;
  line-height: 1.2;
  color: var(--accent);
}

.highlight__label {
  font-size: 0.85rem;
  line-height: 1.35;
  color: var(--text-muted);
}

// ---------- Timeline (experience & education) ----------

.timeline {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline__item {
  display: grid;
  padding: 28px 0;
  border-top: 1px solid var(--border);
  grid-template-columns: minmax(0, 1fr);
  gap: 4px;

  @media (min-width: 640px) {
    grid-template-columns: 150px minmax(0, 1fr);
    gap: 24px;
  }
}

.timeline__period {
  margin: 0;
  padding-top: 3px;
  font-weight: 600;
  color: var(--accent);
}

.timeline__title {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--text);
}

.timeline__org {
  margin: 2px 0 0;
  font-size: 0.95rem;
  font-weight: 500;
}

.timeline__note {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 10px 0 0;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent);
}

.timeline__details {
  margin: 12px 0 16px;
  padding-left: 18px;
  font-size: 0.95rem;
  color: var(--text-muted);

  li {
    margin-bottom: 6px;
  }

  li::marker {
    color: var(--accent);
  }

  &:last-child {
    margin-bottom: 0;
  }
}

.chip--ref {
  border: 1px dashed var(--accent);
  background: transparent;
  font-family: inherit;
  cursor: pointer;

  &:hover {
    background: var(--accent-soft);
  }
}

.more-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 24px;
  font-weight: 600;

  &:hover {
    gap: 10px;
  }
}

// ---------- Publications ----------

.publications {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.publication {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  gap: 8px;
  padding: 16px;
  border-radius: var(--radius);
  scroll-margin-top: calc(var(--header-h) + 24px);
  transition: background-color 0.2s ease;

  &:hover,
  &:target {
    background: var(--surface-hover);
  }

  p {
    margin: 0;
  }
}

.publication__index {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent);
  padding-top: 2px;
}

.publication__title {
  font-weight: 600;
  line-height: 1.45;
  color: var(--text);
}

.publication__authors {
  margin-top: 6px !important;
  font-size: 0.875rem;
  color: var(--text-subtle);

  strong {
    color: var(--text);
  }
}

.publication__venue {
  margin-top: 2px !important;
  font-size: 0.875rem;
  color: var(--text-muted);
}

// ---------- Awards ----------

.awards {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 32px 40px;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (min-width: 700px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.award {
  display: flex;
  flex-direction: column;
  padding-top: 20px;
  border-top: 1px solid var(--border);

  p {
    margin: 0;
  }

  .more-link {
    margin-top: auto;
    padding-top: 16px;
  }
}

.award__icon {
  margin-bottom: 14px;
  color: var(--accent);
}

.award__title {
  margin: 6px 0 0;
  font-size: 1.02rem;
  font-weight: 700;
  line-height: 1.4;
  color: var(--text);
}

.award__org {
  margin-top: 4px !important;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-muted);
}

.award__desc {
  margin-top: 10px !important;
  font-size: 0.92rem;
}

// ---------- Languages & volunteering ----------

.more-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 40px;

  @media (min-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.languages,
.volunteering {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;

  p {
    margin: 0;
  }
}

.language__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.language__name {
  font-weight: 600;
  color: var(--text);
}

.language__meter {
  display: inline-flex;
  gap: 5px;
}

.language__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--border);

  &.is-on {
    background: var(--accent);
  }
}

.language__label {
  margin-top: 2px !important;
  font-size: 0.85rem;
}

.volunteering {
  gap: 20px;
  font-size: 0.92rem;
}

.volunteering__role {
  margin-top: 4px !important;
  font-weight: 700;
  color: var(--text);
}

.volunteering__org {
  margin-bottom: 6px !important;
  font-size: 0.85rem;
  font-weight: 500;
}
</style>
