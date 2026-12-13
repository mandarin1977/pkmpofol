<template>
    <section class="sct mypoint">
        <div class="inner">
            <article class="mainBoxtit">
                <p>
                    <i>
                        <svg xmlns="http://www.w3.org/2000/svg" width="9" height="10" viewBox="0 0 9 10" fill="none">
                            <path d="M4.33 0V10M0 2.5L8.66 7.5M0 7.5L8.66 2.5" stroke="#111111"/>
                        </svg>
                    </i>
                    <span>
                        WHAT I DO
                    </span>
                </p>
                <h2>
                    기획 의도를 화면으로,
                    <br>
                    <span>
                        화면을 코드로 끝까지 연결합니다.
                    </span>
                </h2>
                <div class="appealsct">
                    <p>SERVICES / 01—04</p>
                </div>
            </article>
            <article class="appealpointul">
                <ul>
                    <li v-for="cando in candos" :key="id">
                        <dl>
                            <dt class="num">{{cando.num}}</dt>
                            <dd class="img">
                                <img v-bind:src="cando.imgsrc">
                            </dd>
                            <dt class="tit">{{cando.tit}}</dt>
                            <dd class="text">{{cando.text}}</dd>
                        </dl>
                    </li>
                </ul>
            </article>
        </div>
    </section>
</template>
<script setup>
const candos = [
    {id: 1, num:'01', imgsrc:'/main/images/service-01-web-design.jpg', tit:'웹디자인', text:'사용자의 흐름을 화면으로 설계하고, 브랜드의 인상을 일관되게 만듭니다.'},
    {id: 2, num:'02', imgsrc:'/main/images/service-02-web-publishing.jpg', tit:'웹퍼블리싱', text:'반응형과 접근성을 고려해, 유지보수하기 좋은 화면을 구현합니다.'},
    {id: 3, num:'03', imgsrc:'/main/images/service-03-cms.jpg', tit:'CMS 구축', text:'운영자가 직접 관리할 수 있도록, 콘텐츠와 관리 구조를 연결합니다.'},
    {id: 4, num:'04', imgsrc:'/main/images/service-04-financial-si.jpg', tit:'금융 SI', text:'복잡한 업무 흐름을 이해하고, 일관된 기준으로 화면을 구현합니다.'},
]


</script>
<style scoped>
.inner{flex-direction: column;width: 100%;align-items: start;row-gap: 9.95831rem;}
.appealpointul{width: 100%;}
.appealpointul ul{display: grid;grid-template-columns: repeat(4, minmax(0, 1fr));gap: var(--space-24);}
.appealpointul > ul > li {
    min-width: 0;
}
.appealpointul > ul > li > dl {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-16);
    margin: 0;
}

.appealpointul dt,
.appealpointul dd {
    margin: 0;
}
.appealpointul .num {
    color: var(--ink-2);
    font-family: var(--font-display), var(--font-kr), sans-serif;
    font-size: var(--type-caption);
    font-weight: 400;
    line-height: var(--caption-leading);
    letter-spacing: var(--caption-tracking);
}

.appealpointul .img {
    width: 100%;
    height: 180px;
    overflow: hidden;
    border-radius: var(--radius-image);
    background: var(--surface-muted);
}

.appealpointul .img img {
   display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1);
    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
.appealpointul .tit {
    color: var(--ink);
    font-size: var(--type-body);
    font-weight: 500;
    line-height: var(--body-leading);
}
.appealpointul .text {
    width: 100%;
    max-width: 295px;
    color: var(--ink-2);
    font-size: var(--type-body);
    font-weight: 400;
    line-height: var(--body-leading);
    word-break: keep-all;
}
@media (hover: hover) and (pointer: fine) {
    .appealpointul > ul > li:hover .img img {
        transform: scale(1.06);
    }
}


@media (prefers-reduced-motion: reduce) {
    .appealpointul .img img {
        transition: none;
    }

    .appealpointul > ul > li:hover .img img {
        transform: none;
    }
}

@media (max-width: 1024px) {
    .appealpointul > ul {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        row-gap: var(--space-40);
    }
}

@media (max-width: 768px) {
    .inner { row-gap: 40px; }
}

@media (max-width: 640px) {
    .appealpointul > ul {
        grid-template-columns: minmax(0, 1fr);
    }

    .appealpointul .text {
        max-width: none;
    }
}
</style>