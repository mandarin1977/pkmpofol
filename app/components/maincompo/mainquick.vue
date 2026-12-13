<template>
    <section class="sct mainQuick" aria-label="사용기술">
        <div class="inner">
            <div class="marquee">
                <div class="marquee_track">
                    <ul
                        v-for="copy in 2"
                        :key="copy"
                        class="marguee_list"
                        :aria-hidden="copy === 2 ? true : undefined"
                        >   
                        <li v-for="item in mainQuickLists" :key="item.mqTit">
                            {{ item.mqTit }}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>
<script setup>
const mainQuickLists = [
    {mqTit : 'Figma'},
    {mqTit : 'Photoshop'},
    {mqTit : 'HTML · CSS'},
    {mqTit : 'jQuery'},
    {mqTit : 'WebSquare 5.0'},
    {mqTit : 'Vue 3'},
    {mqTit : 'WordPress'},
    {mqTit : 'Gnuboard'},
    {mqTit : 'Cafe24'},
]
</script>

<style scoped>
.mainQuick {
  padding-top: 2rem;
  min-height: 5.2rem;
}

.mainQuick > .inner {
    min-width: 0;
    padding-inline: unset!important;
}

.marquee {
  width: 100%;
  overflow: hidden;
}

.marquee_track {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  width: max-content;
  animation: tools-scroll 30s linear infinite;
}

.marguee_list {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-around;
  flex-shrink: 0;
  gap: 6rem;
  margin: 0;
  padding: 0 3rem;
  box-sizing: border-box;
  list-style: none;
}

.marguee_list li {
  flex-shrink: 0;
  white-space: nowrap;
  color: var(--ink-3);
  font-weight: 500;
  line-height: 1.6;
}

.marquee:hover .marquee_track {
  animation-play-state: paused;
}

@keyframes tools-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (min-width: 1920px) {
  .marguee_list {
    --marquee-width: 1600px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee {
    overflow-x: auto;
  }

  .marquee_track {
    animation: none;
  }

  .marguee_list[aria-hidden="true"] {
    display: none;
  }
}
</style>