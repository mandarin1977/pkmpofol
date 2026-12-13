<template>
    <section ref="counterArea" class="sct historynum">
        <div class="inner">
            <article class="mainBoxtit">
                <p>
                    <i>
                        <svg xmlns="http://www.w3.org/2000/svg" width="9" height="10" viewBox="0 0 9 10" fill="none">
                            <path d="M4.33 0V10M0 2.5L8.66 7.5M0 7.5L8.66 2.5" stroke="#111111"/>
                        </svg>
                    </i>
                    <span>
                        AT A GLANCE
                    </span>
                </p>
                <h2>
                    경험은 결과로 남깁니다.
                    <br>
                    <span>
                        다양한 프로젝트에서 쌓아온 실무 경험입니다.
                    </span>
                </h2>
            </article>
            <article class="numlistul">
                <ul>
                    <li v-for="(numberlist, index) in numberlists" :key="numberlist.id">
                    <p class="numberTit">
                        <span>[</span>
                        {{ counts[index] }}{{ numberlist.unit }}+
                        <span>]</span>
                    </p>
                    <p>{{ numberlist.txt }}</p>
                    </li>
                </ul>
            </article>
        </div>
    </section>
</template>
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const numberlists = [
  { id: 1, number: 3, unit: '년', txt: '실무 경력' },
  { id: 2, number: 30, unit: '', txt: '참여 프로젝트' },
  { id: 3, number: 4, unit: '건', txt: '공공·금융 프로젝트' },
  { id: 4, number: 4, unit: '건', txt: 'CMS 구축·이전' },
]

const counterArea = ref(null)
const counts = ref(numberlists.map(() => 0))

let observer
let frameId
let started = false

function startCount() {
  if (started) return
  started = true

  // 움직임 최소화 설정을 사용하면 최종 숫자를 바로 표시
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    counts.value = numberlists.map(item => item.number)
    return
  }

  const duration = 1600
  const startTime = performance.now()

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)

    counts.value = numberlists.map(item =>
      Math.floor(item.number * eased)
    )

    if (progress < 1) {
      frameId = requestAnimationFrame(tick)
    }
  }

  frameId = requestAnimationFrame(tick)
}

onMounted(() => {
  observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          startCount()
          observer.unobserve(entry.target)
        }
      }
    },
    {
      threshold: 0.2,
    }
  )

  if (counterArea.value) {
    observer.observe(counterArea.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  if (frameId !== undefined) cancelAnimationFrame(frameId)
})
</script>
<style scoped>
.mainBoxtit{
    align-items: end;
    width: 100%;
    text-align: right;
}
.numlistul{
    width: inherit;
}
.numlistul ul{
    margin-top: 9.95831rem;;
    display: grid;
    width: 100%;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
    padding: var(--space-32) 0;
    align-items: center;
    gap: var(--layout-gutter);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
}
.numlistul ul li{
    flex: 1;
}
.numberTit{
    color: var(--ink);
    /* ORI v2/h2 */
    font-family: Inter;
    font-variant-numeric: tabular-nums;
    font-size: var(--type-h2);
    font-style: normal;
    font-weight: 500;
    line-height: 110%; /* 4.4rem */
    letter-spacing: -0.12rem;
    text-align: center;
}
.numlistul > ul > li > p{
    text-align: center;
}
@media (max-width: 768px) {
    .numlistul ul {
        margin-top: 40px;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 28px 16px;
    }
}
</style>