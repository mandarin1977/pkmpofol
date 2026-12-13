<template>
  <section class="sct subCtaSct" :aria-labelledby="headingId">
    <div class="inner">
      <div class="subCtaBox">
        <h2 :id="headingId" class="subStatement">
          {{ title }}
        </h2>

        <div class="subCtaActions">
          <component
            :is="primary.href ? 'a' : 'span'"
            :href="primary.href || undefined"
            :aria-disabled="!primary.href ? 'true' : undefined"
            class="btn-style1"
          >
            <span>{{ primary.label }}</span>

            <i aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="11"
                height="10"
                viewBox="0 0 11 10"
                fill="none"
              >
                <path
                  d="M0.533203 4.53345H9.86654M5.86654 8.53345L9.86654 4.53345L5.86654 0.533447"
                  stroke="currentColor"
                  stroke-width="1.06667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </i>
          </component>

          <component
            :is="item.href ? 'a' : 'span'"
            v-for="item in secondary"
            :key="item.label"
            :href="item.href || undefined"
            :aria-disabled="!item.href ? 'true' : undefined"
            class="btn-style2"
          >
            <span>{{ item.label }}</span>
          </component>

          <NuxtLink :to="more.to" class="subTextLink">
            {{ more.label }}
            <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  headingId: { type: String, required: true },
  title: { type: String, required: true },
  primary: { type: Object, required: true },
  secondary: { type: Array, default: () => [] },
  more: { type: Object, required: true },
})
</script>