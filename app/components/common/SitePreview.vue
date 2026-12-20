<script setup>
defineProps({ step: String })
const works = [
  ['ccourt', '헌법재판소'],
  ['nh', 'NH농협'],
  ['namgu', '부산남구육아종합지원센터'],
]
const labels = {
  '01': 'Supabase에서 조회한 프로젝트를 카드로 표시하는 예시',
  '02': '데스크톱과 모바일에서 달라지는 프로젝트 목록 배치',
  '03': '화면 가까이 있는 이미지부터 불러오는 지연 로딩 예시',
}
</script>

<template>
  <svg viewBox="0 0 900 500" role="img" :aria-label="labels[step]">
    <defs>
      <pattern id="noteDots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.3" fill="#111" opacity=".14"/>
      </pattern>
      <g v-for="([slug, title], i) in works" :id="'noteCard'+i" :key="slug">
        <rect width="260" height="190" rx="12" fill="white"/>
        <image :href="'/main/images/work-'+slug+'-desktop.jpg'" x="6" y="6" width="248" height="136" preserveAspectRatio="xMidYMin slice"/>
        <text x="14" y="171" font-size="15" font-weight="750">{{ title }}</text>
        <text x="226" y="173" font-size="22">↗</text>
      </g>
    </defs>
    <rect width="900" height="500" fill="#eaeae6"/>
    <rect width="900" height="500" fill="url(#noteDots)"/>
    <g v-if="step === '01'">
      <rect x="44" y="84" width="526" height="332" rx="20" fill="#18191b"/>
      <g font-family="monospace" font-size="19" fill="#fff">
        <text x="76" y="132" fill="#ffca28">projects/index.vue</text>
        <path d="M44 156H570" stroke="#444"/>
        <text x="76" y="209"><tspan fill="#c6b1ff">const</tspan> { data, error } =</text>
        <text x="96" y="247"><tspan fill="#c6b1ff">await</tspan> supabase</text>
        <text x="116" y="285">.from(<tspan fill="#9ee2c1">'projects'</tspan>)</text>
        <text x="116" y="323">.select(<tspan fill="#9ee2c1">'id, title, year, image_url'</tspan>)</text>
        <text x="76" y="379" fill="#aaa">// Project list</text>
      </g>
      <use href="#noteCard1" transform="translate(621 53) scale(.91)"/>
      <use href="#noteCard0" transform="translate(621 270) scale(.91)"/>
      <circle cx="586" cy="250" r="35" fill="#ffc928"/>
      <path d="M570 250h32m-13-13 13 13-13 13" stroke="#111" stroke-width="4" fill="none"/>
    </g>
    <g v-else-if="step === '02'">
      <rect x="48" y="64" width="700" height="365" rx="18" fill="#fafaf8" stroke="#ccc"/>
      <text x="81" y="112" font-weight="800" font-size="21">ORI FLYING</text>
      <text x="505" y="111" font-size="15">About　 Project　 Career</text>
      <text x="81" y="186" font-size="43" font-weight="800">웹 프로젝트</text>
      <circle cx="304" cy="174" r="8" fill="#ffc928"/>
      <use v-for="i in 3" :key="i" :href="'#noteCard'+(i-1)" :transform="'translate('+(81+(i-1)*212)+' 225) scale(.78)'"/>
      <rect x="643" y="103" width="204" height="367" rx="29" fill="#161616"/>
      <rect x="651" y="111" width="188" height="351" rx="22" fill="#f6f6f3"/>
      <path d="M720 125h50" stroke="#111" stroke-width="7" stroke-linecap="round"/>
      <text x="667" y="166" font-size="21" font-weight="800">웹 프로젝트</text>
      <path d="M802 153h20m-20 7h20" stroke="#111" stroke-width="2"/>
      <use href="#noteCard0" transform="translate(662 186) scale(.64)"/>
      <use href="#noteCard1" transform="translate(662 319) scale(.64)"/>
    </g>
    <g v-else>
      <rect x="55" y="50" width="790" height="400" rx="22" fill="#191a1b"/>
      <text x="94" y="109" font-family="monospace" font-size="26" fill="#ffc928">&lt;img loading="lazy"&gt;</text>
      <use href="#noteCard0" transform="translate(94 142) scale(.94)"/>
      <use href="#noteCard1" transform="translate(357 142) scale(.94)"/>
      <text x="658" y="236" fill="white" font-size="22">이미지 표시</text>
      <path d="M55 349H845" stroke="#ffc928" stroke-dasharray="8 6" stroke-width="2"/>
      <g fill="#393a3b">
        <rect x="94" y="375" width="244" height="54" rx="9"/>
        <rect x="357" y="375" width="244" height="54" rx="9"/>
      </g>
      <text x="658" y="410" fill="#ccc" font-size="22">불러오기 대기</text>
    </g>
  </svg>
</template>
