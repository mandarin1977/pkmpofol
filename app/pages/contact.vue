<template>
  <div class="subPage contactPage">
    <section class="sct subIntro" aria-labelledby="contact-title">
      <div class="inner">
        <p class="subEyebrow">
          <span aria-hidden="true">✳</span>
          <span>CONTACT</span>
        </p>

        <h1 id="contact-title" class="subPageTitle">
          함께 만들 이야기가 있다면
        </h1>

        <div class="subIntroDescription">
          <p>채용 제안, 프로젝트 의뢰, 가벼운 질문까지 편하게 남겨주세요.</p>
        </div>
      </div>
    </section>

    <section class="sct contactSct" aria-label="연락 수단 및 문의 작성">
      <div class="inner">
        <div class="contactBody">
          <aside class="contactInfo" aria-label="연락 수단 안내">
            <dl class="contactInfoList">
              <div class="contactInfoItem">
                <dt class="subCaption">EMAIL</dt>
                <dd class="contactInfoValue">
                  <component
                    :is="contact.email ? 'a' : 'span'"
                    :href="contact.email ? `mailto:${contact.email}` : undefined"
                  >
                    {{ contact.emailDisplay }}
                  </component>
                  <button
                    type="button"
                    class="subTextLink contactCopy"
                    aria-label="문의용 이메일 주소 복사"
                    :disabled="!contact.email"
                    @click="copyEmail"
                  >
                    복사
                  </button>
                </dd>
              </div>

              <div class="contactInfoItem">
                <dt class="subCaption">GITHUB</dt>
                <dd class="contactInfoValue">
                  <component
                    :is="contact.github ? 'a' : 'span'"
                    :href="contact.github || undefined"
                    :aria-disabled="!contact.github ? 'true' : undefined"
                    class="subTextLink"
                  >
                    <span>{{ contact.github || '[GitHub 주소]' }}</span>
                    <span aria-hidden="true">↗</span>
                  </component>
                </dd>
              </div>

              <div class="contactInfoItem">
                <dt class="subCaption">RESUME</dt>
                <dd class="contactInfoValue">
                  <component
                    :is="contact.resume ? 'a' : 'span'"
                    :href="contact.resume || undefined"
                    :download="contact.resume ? '' : undefined"
                    :aria-disabled="!contact.resume ? 'true' : undefined"
                    class="subTextLink"
                  >
                    <span>이력서 PDF</span>
                    <span aria-hidden="true">↓</span>
                  </component>
                </dd>
              </div>

              <div class="contactInfoItem">
                <dt class="subCaption">STATUS</dt>
                <dd class="contactInfoValue">
                  이직 준비중
                </dd>
              </div>
            </dl>

            <p class="subCaption contactReply">보통 1일 안에 회신드립니다.</p>
            <p class="subCaption contactCopyMessage" role="status">{{ copyMessage }}</p>
          </aside>

          <InquiryForm
            :status="formStatus"
            :privacy-href="contact.privacy"
            @submit="submitInquiry"
            @reset="formStatus = 'default'"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import InquiryForm from '~/components/contact/InquiryForm.vue'
import '../assets/contact.css';

const contact = {
  email: 'pkm9695@naver.com',
  emailDisplay: 'hello@example.com', // 화면 표시용 예시 주소
  github: 'https://github.com/mandarin1977',
  resume: null, // 실제 PDF 경로 입력
  privacy: null, // 개인정보 수집·이용 안내 URL 확정 후 입력
}

const config = useRuntimeConfig()

const inquiryLabels = {
  recruitment: '채용 제안',
  project: '프로젝트 의뢰',
  other: '기타',
}

const copyMessage = ref('')
const formStatus = ref('default')

async function copyEmail() {
  if (!contact.email) return

  try {
    await navigator.clipboard.writeText(contact.email)
    copyMessage.value = '문의용 이메일 주소를 복사했습니다.'
  } catch {
    copyMessage.value = '이메일 주소를 복사하지 못했습니다.'
  }
}

async function submitInquiry(payload) {
  if (formStatus.value === 'sending') return

  formStatus.value = 'sending'

  try {
    const accessKey = String(config.public.web3formsAccessKey || '').trim()

    if (!accessKey || payload.privacyConsent !== true) {
      throw new Error('Contact form is not ready to submit.')
    }

    const inquiryType = inquiryLabels[payload.type] || inquiryLabels.other
    const response = await $fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: {
        access_key: accessKey,
        subject: `[ORI FLYING] ${inquiryType}`,
        from_name: 'ORI FLYING 포트폴리오',
        name: payload.name,
        email: payload.email,
        replyto: payload.email,
        message: payload.message,
        '문의 유형': inquiryType,
        '회사·소속': payload.organization || '미입력',
        '개인정보 수집·이용 동의': '동의',
      },
      timeout: 20000,
      retry: 0,
    })

    if (response?.success !== true) {
      throw new Error('Inquiry was not accepted by Web3Forms.')
    }

    formStatus.value = 'success'
  } catch {
    formStatus.value = 'failure'
  }
}
</script>
