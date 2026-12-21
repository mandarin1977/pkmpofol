<template>
    <p class="case-state" v-if="status === 'pending'">불러오는중...</p>
    <p class="case-state" v-else-if="error">오류 : {{error.message}}</p>

    <article v-else-if="project" class="case">
      <header class="case-head">
        <p class="eyebrow">CASE STUDY<span v-if="project.category?.trim()"> · {{ project.category }}</span></p>
        <h2>{{project.title}}</h2>
        <p class="summary" v-if="project.description?.trim()">{{ project.description }}</p>
      </header>
      <dl v-if="metadata.length" class="case-meta">
        <div v-for="field in metadata" :key="field.label">
          <dt>{{ field.label }}</dt>
          <dd>{{ field.value }}</dd>
        </div>
      </dl>

      <div v-if="siteLinks.length" class="case-sites">
        <a
          v-for="site in siteLinks"
          :key="site.url"
          class="case-site"
          :href="site.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ site.label }} <span aria-hidden="true">↗</span>
        </a>
      </div>

    <figure v-if="project.detail_image_url" class="case-main">
      <img v-if="project.detail_image_url" :src="project.detail_image_url" :alt="`${project.title}`">
    </figure>
    <section v-if="story.length" class="case-story">
      <div v-for="(item, index) in story" :key="item.label">
        <p class="eyebrow">{{ sectionNumber(index) }} · {{ item.label }}</p>
        <h2>{{ item.title }}</h2>
        <p>{{ item.text }}</p>
      </div>
    </section>
    <section v-if="points.length" class="case-points">
      <p class="eyebrow">{{ sectionNumber(story.length) }} · 작업 포인트</p>
      <h2>디자인과 코드에서 신경 쓴 것</h2>
      <ul>
        <li v-for="(point, i) in points" :key="i">
          <figure v-if="point.img?.trim()"><img :src="point.img" alt=""></figure>
          <h3 v-if="point.title?.trim()">{{ point.title }}</h3>
          <p v-if="point.desc?.trim()">{{ point.desc }}</p>
        </li>
      </ul>
    </section>     
  </article>
  <!-- 이전/다음 -->
  <nav class="case-nav" aria-label="다른 프로젝트">
    <!-- 아래 3번 참고 -->
    <NuxtLink class="case-nav-prev" v-if="prev" :to="`/projects/${prev.id}`">
      <span>← PREV</span><strong>{{ prev.title }}</strong>
    </NuxtLink>
    <NuxtLink class="case-nav-next" v-if="next" :to="`/projects/${next.id}`">
      <span>NEXT →</span><strong>{{ next.title }}</strong>
    </NuxtLink>
  </nav>  
</template>
<script setup>
import { createClient } from '@supabase/supabase-js';


const config = useRuntimeConfig()

const route = useRoute()

const supabase = createClient(
    config.public.supabaseUrl,
    config.public.supabaseKey,
)

const {data: project, status, error} = await useAsyncData(
  `project-${route.params.id}`,
  async () => {
    const {data, error} = await supabase
      .from('projects')
      .select('*')
      .eq('id', route.params.id)
      .single()

    if (error) throw new Error(error.message)
    return data
  },
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage : '프로젝트를 찾을 수 없습니다.' })
}

const metadata = computed(() => {
  const { client, period, role, tools } = project.value ?? {}
  return [
    { label: 'CLIENT', value: client },
    { label: 'PERIOD', value: period },
    { label: 'ROLE · 기여도', value: role },
    { label: 'TOOLS', value: tools?.filter(tool => tool?.trim()).join(' · ') },
  ].filter(field => field.value?.trim())
})

const story = computed(() => [
  { label: '과제', title: '무엇이 문제였나', text: project.value?.problem },
  { label: '해결', title: '어떻게 풀었나', text: project.value?.solution },
].filter(item => item.text?.trim()))

const points = computed(() => (project.value?.points ?? []).filter(
  point => point?.title?.trim() || point?.desc?.trim() || point?.img?.trim(),
))
const sectionNumber = index => String(index + 1).padStart(2, '0')

const siteLinks = computed(() => {
  const { site_links, site_url } = project.value ?? {}
  if (Array.isArray(site_links)) {
    const links = site_links.filter(site => site?.label && /^https?:\/\//i.test(site.url))
    if (links.length) return links
  }
  return site_url ? [{ label: '라이브 사이트', url: site_url }] : []
})

const {data: siblings} = await useAsyncData('project-siblings' , async () => {
  const {data} = await supabase
    .from('projects')
    .select('id, title')
    .order('sort_order', { ascending: true, nullsFirst: false })   // ← 108번째 줄 자리
    .order('start_date', { ascending: false })
    .order('id', { ascending: false })
  return data
})

const currentIndex = computed(() =>
  siblings.value?.findIndex(p => String(p.id) === String(route.params.id)) ?? -1
)
const prev = computed(() => siblings.value?.[currentIndex.value - 1])
const next = computed(() => siblings.value?.[currentIndex.value + 1])

</script>

<style scoped>
.case,
.case-nav,
.case-state {
  --case-line: #d0d0ca;
  --case-muted: #65655f;
  --case-gap: clamp(56px, 7vw, 120px);
  width: min(calc(100% - 40px), 1520px);
  margin-inline: auto;
  color: var(--ink, #222);
  box-sizing: border-box;
}
.case { padding-top: clamp(32px, 4vw, 72px); }
.case-state { padding-block: 48px; }
.case *, .case-nav * { box-sizing: border-box; }
.case h2, .case h3, .case p, .case dl, .case dd,
.case figure, .case ul { margin: 0; }
.case p, .case dd, .case h2, .case h3, .case-nav strong {
  overflow-wrap: anywhere;
}
.case .eyebrow {
  color: var(--case-muted);
  font-size: 12px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: 0.04em;
}
.case-head h2 {
  margin-top: 20px;
  font-size: clamp(32px, 3vw, 52px);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.04em;
}
.case-head .summary {
  max-width: 960px;
  margin-top: 24px;
  color: var(--ink-2, #555);
  font-size: clamp(16px, 1.2vw, 20px);
  line-height: 1.8;
}
.case .case-meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 24px;
  margin-top: 40px;
  padding-block: 20px;
  border-top: 1px solid var(--ink, #222);
  border-bottom: 1px solid var(--case-line);
}
.case-meta > div { min-width: 0; }
.case-meta dt {
  margin-bottom: 8px;
  color: var(--case-muted);
  font-size: 11px;
  line-height: 1.5;
  letter-spacing: 0.04em;
}
.case-meta dd { font-size: 14px; line-height: 1.7; }
.case-sites {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}
.case-site {
  gap: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 10px 18px;
  border: 1px solid currentColor;
  border-radius: 8px;
  color: inherit;
  font-size: 13px;
  line-height: 1.5;
  text-decoration: none;
}
.case .case-main {
  margin-top: 40px;
  overflow: hidden;
  border: 1px solid var(--case-line);
  border-radius: 12px;
  background: #e3e3df;
}
.case-main img { display: block; width: 100%; height: auto; }
.case-story {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 80px);
  margin-top: var(--case-gap);
  padding: clamp(32px, 4vw, 64px);
  border-block: 1px solid var(--case-line);
  background: #ecece8;
}
.case-story > div:only-child, .case-meta > div:only-child { grid-column: 1 / -1; }
.case-story > div { min-width: 0; }
.case-story h2, .case-points > h2 {
  margin-top: 16px;
  font-size: clamp(24px, 2vw, 32px);
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.03em;
}
.case-story h2 + p {
  margin-top: 20px;
  color: var(--ink-2, #555);
  font-size: 15px;
  line-height: 1.8;
  white-space: pre-line;
}
.case-points { margin-top: var(--case-gap); }
.case-points > ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, max(300px, 30%)), 1fr));
  gap: 24px;
  margin-top: 32px;
  padding: 0;
  list-style: none;
}
.case-points > ul > li {
  min-width: 0;
  padding: 20px;
  border: 1px dashed #aaa;
  border-radius: 12px;
}
.case-points figure {
  overflow: hidden;
  border-radius: 8px;
  background: #e3e3df;
}
.case-points figure img { display: block; width: 100%; height: auto; }
.case-points h3 { margin-top: 16px; font-size: 18px; font-weight: 600; line-height: 1.5; }
.case-points h3:first-child { margin-top: 0; }
.case-points li > p {
  margin-top: 10px;
  color: var(--ink-2, #555);
  font-size: 14px;
  line-height: 1.8;
  white-space: pre-line;
}
.case-nav {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
  margin-top: var(--case-gap);
  padding-block: 32px;
  border-block: 1px solid var(--case-line);
}
.case-nav:empty { display: none; }
.case-nav > a {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: min(100%, 520px);
  min-width: 0;
  padding: 24px;
  border: 1px dashed #aaa;
  border-radius: 12px;
  color: inherit;
  text-decoration: none;
}
.case-nav span { color: var(--case-muted); font-size: 11px; line-height: 1.5; }
.case-nav strong { font-size: 16px; line-height: 1.6; }
.case-nav-prev { grid-column: 1; }
.case-nav-next { grid-column: 2; justify-self: end; text-align: right; }
.case-site:focus-visible, .case-nav > a:focus-visible {
  outline: 2px solid var(--ink, #222);
  outline-offset: 4px;
}
@media (max-width: 1024px) {
  .case .case-meta { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .case-points > ul { grid-template-columns: repeat(auto-fit, minmax(45%, 1fr)); }
}
@media (max-width: 640px) {
  .case-head .summary { margin-top: 16px; }
  .case .case-meta { gap: 24px 16px; margin-top: 28px; }
  .case-story { grid-template-columns: minmax(0, 1fr); gap: 36px; padding: 28px 20px; }
  .case-points > ul { grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 24px; }
  .case-nav { gap: 12px; padding-block: 24px; }
  .case-nav > a { padding: 16px; }
  .case-nav strong { font-size: 14px; }
}
</style>
