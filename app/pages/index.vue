<template>
    <mainvisual/>
    <div ref="mainContent" class="maincontent">
        <mainquick/>
        <appeal/>
        <numberlist/>
        <selectwrok/>
        <career/>
        <contact/>
    </div>
</template>
<script setup>
import contact from '../components/maincompo/contact.vue';
import Career from '../components/maincompo/career.vue';
import Mainquick from '../components/maincompo/mainquick.vue';
import Mainvisual from '../components/maincompo/mainvisual.vue';

import Appeal from '~/components/maincompo/appeal.vue';
import Numberlist from '~/components/maincompo/numberlist.vue';
import Selectwrok from '~/components/maincompo/selectwrok.vue';

import { ref, onMounted, onBeforeUnmount } from 'vue'

const mainContent = ref(null)

let revealObserver

onMounted(() => {
    if (!mainContent.value) return

    // 움직임 최소화 설정에서는 그대로 표시
    if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !('IntersectionObserver' in window)
    ) {
        return
    }

    const titles = mainContent.value.querySelectorAll(
        '.mainBoxtit, .selecth2'
    )

    revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return

                entry.target.classList.add('is-visible')

                // 한 번 등장한 타이틀은 다시 숨기지 않음
                revealObserver.unobserve(entry.target)
            })
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -60px 0px',
        }
    )

    titles.forEach(title => {
        title.classList.add('scroll-reveal')
        revealObserver.observe(title)
    })
})

onBeforeUnmount(() => {
    revealObserver?.disconnect()
})
</script>