<template>
    <section class="sct contactsct">
        <div class="inner">
            <article class="card">
                <aside class="bannerTit">
                    <p>
                        <i>
                            <svg xmlns="http://www.w3.org/2000/svg" width="9" height="10" viewBox="0 0 9 10" fill="none">
                                <path d="M4.33 0V10M0 2.5L8.66 7.5M0 7.5L8.66 2.5" stroke="#111111"/>
                            </svg>
                        </i>
                        <span>START A CONVERSATION</span>
                    </p>
                    <h3>
                        Let's fly<br>
                        together.
                    </h3>
                </aside>
                <ul class="contact-bottom">
                    <li class="contact-input">
                        <div class="inputwr">
                            <a
                                href="mailto:pkm9695@naver.com"
                                class="email-link"
                            >
                                <span>이메일로 문의하기</span>
                                <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                        <NuxtLink to="/contact" class="btn-style1 inputsbmint">
                            <span>문의 남기기</span>
                            <i aria-hidden="true">
                                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="10" viewBox="0 0 11 10" fill="none">
                                    <path d="M0.533203 4.53345H9.86654M5.86654 8.53345L9.86654 4.53345L5.86654 0.533447" stroke-width="1.06667" stroke-linecap="round" stroke-linejoin="round" stroke="#111111"/>
                                </svg>
                            </i>
                        </NuxtLink>
                    </li>
                    <li>
                        <NuxtLink to="https://github.com/mandarin1977" class="btn-style2">github Link</NuxtLink>
                    </li>
                    <li>
                        <NuxtLink to="/" class="btn-style2">이력서 PDF</NuxtLink>
                    </li>
                </ul>
            </article>
        </div>
    </section>
</template>
<style scoped>
.contactsct{
    margin-left: 1.5dvw;
    margin-right: 1.5dvw;
    padding-block: clamp(24px, 3vw, 48px);
    background: url('/main/contact-photo.png') lightgray 50% / cover no-repeat;
    border-radius: var(--radius-section);
}
.card{
    display: flex;
    flex-direction: column;
    width: 100%;
}
.bannerTit{
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-32);
}
.bannerTit h3{
    color: var(--ink);
    font-size: var(--type-contact-display);
    font-style: normal;
    font-weight: 600;
    line-height: 85%; /* 15.0875rem */
    letter-spacing: -0.8875rem;    
}
.contact-bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-12);
    padding-top: 6rem;
}
.contact-bottom .contact-input {
    display: flex;
    align-items: center;
    gap: var(--space-8);
    width: 50%;
    min-width: 0;
    padding: var(--space-8);
    border-radius: var(--radius-button);
    background: var(--surface);
}
.contact-bottom .inputwr {
    display: flex;
    flex: 1;
    align-items: center;
    gap: var(--space-12);
    min-width: 0;
    padding-left: var(--space-16);
}
.email-link {
    display: flex;
    flex: 1;
    align-items: center;
    min-height: 48px;
    gap: var(--space-8);
    min-width: 0;
    color: var(--ink);
    line-height: var(--body-leading);
}
.email-link > span:first-child {
    min-width: 0;
    overflow-wrap: anywhere;
}
.email-link > span:last-child {
    flex-shrink: 0;
}
.email-link:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 4px;
}
.contact-bottom .inputsbmint {
    flex-shrink: 0;
}
.contact-bottom li:nth-child(2) {
    margin-left: auto;
}
@media screen and (max-width: 1024px) {
    .contact-bottom .contact-input {
        width: 100%;
    }
}
@media screen and (max-width: 768px) {
    .bannerTit h3 {
        letter-spacing: -0.03em;
    }
    .contact-bottom {
        padding-top: var(--space-32);
    }
    .contact-bottom .contact-input {
        flex-direction: column;
        align-items: stretch;
        border-radius: var(--radius-card);
    }
    .contact-bottom .inputwr {
        flex: auto;
        width: 100%;
    }
    .contact-bottom .inputsbmint {
        justify-content: space-between;
        width: 100%;
    }
}
</style>