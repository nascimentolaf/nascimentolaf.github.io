<template>
  <div class="not-found">
    <h1 class="not-found__title">Deadline missed</h1>
    <p class="muted">
      In a real-time system, an answer that never arrives is a failure. This
      page doesn't exist or has moved (error 404).
    </p>
    <q-btn
      unelevated
      no-caps
      class="btn btn--solid"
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
  align-items: flex-start;
  justify-content: center;
  gap: 16px;
  max-width: 880px;
  min-height: 100vh;
  margin: 0 auto;
  padding: 24px;

  p {
    max-width: 34rem;
    margin: 0;
    font-size: 1.1rem;
  }

  .btn {
    margin-top: 12px;
  }
}

.not-found__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 10vw, 6rem);
  font-weight: 800;
  font-variation-settings: "wdth" 70;
  letter-spacing: 0;
  line-height: 0.95;
  color: var(--text);
}
</style>
