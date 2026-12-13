<template>
  <header class="mainBoxtit subBoxtit">
    <p class="subEyebrow">
      <i aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="9"
          height="10"
          viewBox="0 0 9 10"
          fill="none"
        >
          <path
            d="M4.33 0V10M0 2.5L8.66 7.5M0 7.5L8.66 2.5"
            stroke="currentColor"
          />
        </svg>
      </i>

      <span>{{ eyebrow }}</span>
    </p>

    <h2 :id="headingId" class="subStatement">
      <span>{{ title }}</span>
      <span class="subStatementMuted">{{ description }}</span>
    </h2>
  </header>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  headingId: { type: String, required: true },
})
</script>