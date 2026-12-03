<template>
  <div class="not-found">
    <p class="eyebrow">Error 404</p>
    <h1 class="not-found__title">Page not found</h1>
    <p class="muted">The page you're looking for doesn't exist or has moved.</p>
    <q-btn
      unelevated
      no-caps
      class="btn btn--solid"
      icon="arrow_back"
      label="Back to home"
      to="/"
    />
  </div>
</template>

<script>
import { defineComponent } from "vue";

export default defineComponent({
  name: "ErrorNotFound",
});
</script>

<style lang="scss">
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 100vh;
  padding: 24px;
  text-align: center;
  background: radial-gradient(600px 400px at 50% 30%, var(--glow), transparent 70%);

  p {
    margin: 0;
  }

  .btn {
    margin-top: 16px;
  }
}

.not-found__title {
  margin: 0;
  font-size: clamp(2.25rem, 7vw, 3.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: var(--text);
}
</style>
