<template>
  <div class="subPage aboutPage">
    <section class="sct subIntro" aria-labelledby="about-title">
      <div class="inner">
        <p class="subEyebrow">
          <span aria-hidden="true">✳</span>
          <span>UI DEVELOPER · WEB DESIGNER</span>
        </p>

        <h1 id="about-title" class="subPageTitle">
          디자인을<span class="aboutTitleBreak"></span>
          이해하는<br>
          UI 개발자
        </h1>

        <div class="subIntroDescription">
          <p v-for="text in introduction" :key="text">
            {{ text }}
          </p>
        </div>
      </div>
    </section>

    <section class="sct aboutStrengths" aria-labelledby="strengths-title">
      <div class="inner">
        <SubSectionTitle
          eyebrow="STRENGTHS"
          heading-id="strengths-title"
          title="구현의 기준을 세우고,"
          description="작업으로 설명합니다."
        />

        <ul class="strengthList">
          <li v-for="item in strengths" :key="item.id">
            <article class="strengthCard">
              <p class="subCaption">{{ item.id }}</p>
              <h3 class="subCardTitle">{{ item.title }}</h3>
              <p class="subDescription">{{ item.description }}</p>

              <div class="strengthWork">
                <span class="subCaption">WORK</span>

                <component
                  :is="item.href ? 'a' : 'span'"
                  :href="item.href || undefined"
                  class="strengthWorkLink"
                >
                  <span>{{ item.work }}</span>
                  <span aria-hidden="true">→</span>
                </component>
              </div>
            </article>
          </li>
        </ul>
      </div>
    </section>

    <section class="sct aboutSkills" aria-labelledby="skills-title">
      <div class="inner">
        <SubSectionTitle
          eyebrow="SKILLS"
          heading-id="skills-title"
          title="도구는 역할에 맞게,"
          description="숙련도는 솔직하게 구분합니다."
        />

        <div class="skillColumns">
          <article v-for="group in skillGroups" :key="group.title">
            <h3 class="subCardTitle">{{ group.title }}</h3>

            <ul class="skillList">
              <li v-for="skill in group.items" :key="skill">
                {{ skill }}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="sct aboutProcess" aria-labelledby="process-title">
      <div class="inner">
        <div class="processBox">
          <SubSectionTitle
            eyebrow="PROCESS"
            heading-id="process-title"
            title="시안을 읽는 순간부터,"
            description="마지막 검수까지 직접 연결합니다."
          />

          <div class="processContent">
            <ol class="processList">
              <li v-for="item in processes" :key="item.id">
                <div class="processStepTitle">
                  <span class="subCaption">{{ item.id }}</span>
                  <h3>{{ item.title }}</h3>
                </div>

                <p>{{ item.description }}</p>
              </li>
            </ol>

            <p class="processNote">
              시안 탐색과 반복 작업은 AI로,
              구조 설계와 구현·검수는 직접 합니다.
            </p>
          </div>
        </div>
      </div>
    </section>

    <div class="aboutEducationBehind">
      <section class="sct aboutEducation" aria-labelledby="education-title">
        <div class="inner">
          <SubSectionTitle
            eyebrow="EDUCATION"
            heading-id="education-title"
            title="기초를 다지고,"
            description="실무에서 계속 확장합니다."
          />

          <dl class="educationList subBodyColumn">
            <div v-for="item in education" :key="item.title">
              <dt>{{ item.period }}</dt>
              <dd>{{ item.title }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section class="sct aboutBehind" aria-labelledby="behind-title">
        <div class="inner">
          <SubSectionTitle
            eyebrow="BEHIND THIS SITE"
            heading-id="behind-title"
            title="보여주는 포트폴리오에서,"
            description="직접 운영하는 사이트로."
          />

          <div class="siteNotesLayout">
            <ol class="siteNoteList">
              <li v-for="item in siteNotes" :key="item.id"
                  :class="{ selected: activeNote === item.id }"
                  @pointerenter="$event.pointerType === 'mouse' && (activeNote = item.id)">
                <h3>
                  <button type="button" :aria-pressed="activeNote === item.id"
                    @focus="activeNote = item.id" @click="activeNote = item.id">
                    <span class="subCaption">{{ item.id }}</span>
                    {{ item.title }}
                  </button>
                </h3>
                <p>{{ item.description }}</p>
              </li>
            </ol>

            <div class="siteBrowser">
              <div class="siteBrowserBar">
                <span></span>
                <span></span>
                <span></span>
                <div></div>
              </div>
              <div class="siteBrowserScreen">
                <Transition name="preview" mode="out-in">
                  <SitePreview :key="activeNote" :step="activeNote" />
                </Transition>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <SubPageCta
      heading-id="about-cta-title"
      title="다음 프로젝트에서 함께하겠습니다."
      :primary="{ label: '메일 보내기', href: links.email }"
      :secondary="[
        { label: '이력서 PDF', href: links.resume },
        { label: 'GitHub', href: links.github },
        { label: '이전 포트폴리오 바로가기', href: links.previousPortfolio },
      ]"
      :more="{ label: '경력 자세히 보기', to: '/career' }"
    />
  </div>
</template>

<script setup>
import SitePreview from '~/components/common/SitePreview.vue'
import SubSectionTitle from '~/components/common/SubSectionTitle.vue'
import SubPageCta from '~/components/common/SubPageCta.vue'

const links = {
  email: null, // 실제 mailto: 주소 입력
  resume: null, // 실제 PDF 경로 입력
  github: 'https://github.com/mandarin1977',
  previousPortfolio: 'http://pkm2023.dothome.co.kr/',
}

const introduction = [
  '디자인에서 시작해 웹 퍼블리싱과 CMS 구축으로 작업 범위를 넓혀왔습니다.',
  '공공기관 홈페이지부터 금융 SI 업무 화면까지, 서로 다른 환경의 UI를 구현했습니다.',
  '보기 좋은 화면을 넘어, 구조·반응형·접근성까지 살피며 작업합니다.',
]

const strengths = [
  {
    id: '01',
    title: '웹표준 · 접근성',
    description: '여러 사이트에서 웹표준과 접근성을 고려해 마크업을 작성하고, 화면의 가독성을 높였습니다.',
    work: '헌법재판소 누리집 심판사건 조회 화면 웹 접근성 개선',
    href: null,
  },
  {
    id: '02',
    title: '디자인 → 코드',
    description: '시각적 의도를 읽고 실제 화면의 동작으로 연결합니다.',
    work: '이 포트폴리오 사이트 · 육아종합지원센터 디자인·퍼블리싱',
    href: null,
  },
  {
    id: '03',
    title: '대규모 업무 화면',
    description: '복잡한 업무 흐름을 일관된 UI로 구현합니다.',
    work: 'NH농협 차세대 계정계 WebSquare 화면',
    href: null,
  },
  {
    id: '04',
    title: 'CMS · 데이터 연동',
    description: '관리와 운영을 고려해 콘텐츠 구조를 연결합니다.',
    work: '그누보드 커스터마이징 · Supabase 관리자 CMS',
    href: null,
  },
]

const skillGroups = [
  {
    title: '실무 주력',
    items: [
      'HTML/CSS(SCSS)',
      'JavaScript · jQuery',
      'Figma',
      'Gnuboard',
      'WebSquare 5.0',
    ],
  },
  {
    title: '사용 가능',
    items: ['Vue 3 / Nuxt', 'Supabase', 'Git', 'Vercel', 'Cafe24', 'WordPress'],
  },
  {
    title: '학습 중',
    items: ['React', 'Java'],
  },
]

const processes = [
  {
    id: '01',
    title: '시안 분석',
    description: '정보 구조와 컴포넌트 단위를 먼저 나눕니다',
  },
  {
    id: '02',
    title: '토큰 정리',
    description: '색·간격·타입을 변수로 정리합니다',
  },
  {
    id: '03',
    title: '시맨틱 마크업',
    description: '의미에 맞는 태그와 헤딩 구조로 짭니다',
  },
  {
    id: '04',
    title: '반응형',
    description: '브레이크포인트별 레이아웃을 검증합니다',
  },
  {
    id: '05',
    title: '접근성·크로스브라우징 검수',
    description: '키보드·스크린리더·브라우저를 점검합니다',
  },
]

const education = [
  { period: '2021', title: '동서대학교 디지털미디어디자인 전공 졸업' },
  { period: '2023', title: '웹디자인기능사' },
  { period: '2021', title: 'GTQ 2급' },
]

const activeNote = ref('01')
const siteNotes = [
  {
    id: '01',
    title: 'Nuxt + Supabase 데이터 연동',
    description: 'Supabase의 데이터베이스와 Storage를 연동해 프로젝트 정보와 이미지를 관리합니다. Nuxt의 동적 라우팅을 활용해 프로젝트별 상세 페이지를 구현하고, 데이터 조회 방식을 목록과 상세로 분리했습니다.',
  },
  {
    id: '02',
    title: 'Figma 디자인을 반응형 UI로 구현',
    description: '색상, 여백, 모서리 크기 등 반복되는 디자인 요소를 CSS 변수로 관리합니다. CSS Grid와 clamp()를 활용해 다양한 화면 크기에서도 일관된 디자인을 유지하도록 구현했습니다.',
  },
  {
    id: '03',
    title: '이미지 지연 로딩 적용',
    description: '이미지가 많은 포트폴리오의 특성을 고려해 프로젝트 썸네일에 Lazy Loading을 적용했습니다. 화면에 가까워진 이미지부터 불러오도록 구성해 초기 로딩 부담을 줄였습니다.',
  },
]
</script>

<style scoped>
.siteNoteList > li { position: relative; }
.siteNoteList button {
  display: flex; align-items: center; gap: 12px; text-align: left;
  background: none; border: none; padding: 0; font: inherit; color: inherit; cursor: pointer;
}
.siteNoteList button::after { content: ''; position: absolute; inset: 0; }
.siteNoteList button:focus-visible::after { outline: 2px solid var(--ink); outline-offset: 5px; }
.siteNoteList .subCaption {
  padding: 4px 10px; border-radius: 99px; background: var(--surface-muted);
}
.selected button .subCaption { background: var(--accent); color: var(--ink); }
.selected button { font-weight: 750; }
.siteBrowserScreen { position: relative; }
.siteBrowserScreen svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.preview-enter-active, .preview-leave-active { transition: opacity .24s ease; }
.preview-enter-from, .preview-leave-to { opacity: 0; }
@media (max-width: 768px) {
  .siteBrowser { grid-row: 1; position: sticky; top: 76px; z-index: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .preview-enter-active, .preview-leave-active { transition: none; }
}
</style>
