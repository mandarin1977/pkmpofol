<template>
    <section class="sct mainQuick" aria-label="사용기술">
        <div class="inner">
            <div ref="marquee" class="marquee">
              <div
                class="marquee_track"
                :class="{ 'is-ready': ready }"
                :style="{
                  '--distance': `${distance}px`,
                  '--duration': `${distance / 45}s`,
                }"
              >
                  <ul
                    v-for="copy in copies"
                    :key="copy"
                    class="marquee_list"
                    :aria-hidden="copy > 1 ? 'true' : undefined"
                  > 
                    <li v-for="item in mainQuickLists" :key="item">
                      {{ item }}
                    </li>
                  </ul>
              </div>
            </div>
        </div>
    </section>
</template>
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const mainQuickLists = [
  'Figma',
  'Photoshop',
  'HTML · CSS',
  'jQuery',
  'WebSquare 5.0',
  'Vue 3',
  'WordPress',
  'Gnuboard',
  'Cafe24',
]

const marquee = ref(null)
const copies = ref(2)
const distance = ref(0)
const ready = ref(false)

let resizeObserver
let disposed = false

function measure() {
  const container = marquee.value
  const list = container?.querySelector('.marquee_list')

  if (!container || !list) return

  const width = list.getBoundingClientRect().width
  if (!width) return

  distance.value = width


  copies.value = Math.max(
    2,
    Math.ceil(container.clientWidth / width) + 2
  )

  ready.value = true
}

onMounted(async () => {
  await document.fonts.ready
  if (disposed) return

  measure()

  resizeObserver = new ResizeObserver(measure)
  resizeObserver.observe(marquee.value)

  const list = marquee.value.querySelector('.marquee_list')
  if (list) resizeObserver.observe(list)
})

onBeforeUnmount(() => {
  disposed = true
  resizeObserver?.disconnect()
})
</script>

<style scoped>
.mainQuick {
  padding-top: 2rem;
  min-height: 5.2rem;
}

.mainQuick > .inner {
  min-width: 0;
  padding-inline: 0 !important;
}

.marquee {
  width: 100%;
  min-width: 0;
  overflow: hidden;
}

.marquee_track {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  width: max-content;
}

.marquee_track.is-ready {
  animation: tools-scroll var(--duration) linear infinite;
}

.mainQuick .marquee_list {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: flex-start;
  flex: 0 0 auto;
  width: max-content;
  gap: 6rem;
  margin: 0;

  /* 最後の項目と次のFigmaの間も同じ間隔 */
  padding: 0 6rem 0 0;

  list-style: none;
  box-sizing: border-box;
}

.marquee_list li {
  flex: 0 0 auto;
  white-space: nowrap;
  color: var(--ink-3);
  font-weight: 500;
  line-height: 1.6;
}

@keyframes tools-scroll {
  from {
    transform: translateX(0);
  }
  to {
    /* 全体の半分ではなく、1묶음 너비만큼 이동 */
    transform: translateX(calc(-1 * var(--distance)));
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee_track.is-ready {
    animation: none;
  }

  .marquee {
    overflow-x: auto;
  }

  .marquee_list[aria-hidden="true"] {
    display: none;
  }
}
</style>