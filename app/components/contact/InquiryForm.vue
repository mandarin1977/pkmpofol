<template>
  <div class="inquiryForm" :class="{ isSending }">
    <div
      v-if="status === 'success'"
      ref="successMessage"
      class="inquirySuccess"
      role="status"
      tabindex="-1"
    >
      <h2 class="subCardTitle">문의가 전송되었습니다.</h2>
      <p class="subDescription">남겨주신 내용은 확인 후 회신드리겠습니다.</p>
      <button type="button" class="btn-style2" @click="resetForm">
        <span>다른 문의 남기기</span>
      </button>
    </div>

    <form
      v-else
      ref="formElement"
      class="inquiryFormContent"
      aria-label="문의 작성"
      :aria-busy="isSending"
      novalidate
      @submit.prevent="submitForm"
    >
      <div
        v-if="status === 'failure'"
        ref="failureMessage"
        class="inquiryAlert"
        role="alert"
        tabindex="-1"
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 3 2 21h20L12 3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
          <path d="M12 9v5m0 3h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
        <p>전송에 실패했습니다. 다시 시도해주세요.</p>
      </div>

      <fieldset class="inquiryType" :disabled="isSending">
        <legend class="formLabel">문의 유형</legend>
        <ul class="typeList">
          <li v-for="item in inquiryTypes" :key="item.value">
            <label class="btn-style3 typePill" :class="{ on: form.type === item.value }">
              <input
                v-model="form.type"
                class="typeInput"
                type="radio"
                name="type"
                :value="item.value"
              >
              <span>{{ item.label }}</span>
            </label>
          </li>
        </ul>
      </fieldset>

      <div class="inquiryFields">
        <div
          v-for="field in fields"
          :key="field.name"
          class="formField"
          :class="{ isError: !!errors[field.name] }"
        >
          <label :for="`${formId}-${field.name}`" class="formLabel">
            <span>{{ field.label }}</span>
            <span class="subCaption">{{ field.required ? '필수' : '선택' }}</span>
          </label>

          <!-- 구현 메모: 문의 내용과 안내 문구에 word-break: keep-all 적용 -->
          <textarea
            v-if="field.name === 'message'"
            :id="`${formId}-${field.name}`"
            v-model="form[field.name]"
            class="formControl formTextarea"
            :name="field.name"
            :placeholder="field.placeholder"
            :required="field.required"
            :disabled="isSending"
            :aria-invalid="errors[field.name] ? 'true' : undefined"
            :aria-describedby="errors[field.name] ? `${formId}-${field.name}-error` : undefined"
            rows="6"
            @blur="validateField(field.name)"
            @input="clearError(field.name)"
          ></textarea>
          <input
            v-else
            :id="`${formId}-${field.name}`"
            v-model="form[field.name]"
            class="formControl"
            :name="field.name"
            :type="field.type"
            :autocomplete="field.autocomplete"
            :placeholder="field.placeholder"
            :required="field.required"
            :disabled="isSending"
            :aria-invalid="errors[field.name] ? 'true' : undefined"
            :aria-describedby="errors[field.name] ? `${formId}-${field.name}-error` : undefined"
            @blur="validateField(field.name)"
            @input="clearError(field.name)"
          >

          <p
            v-if="errors[field.name]"
            :id="`${formId}-${field.name}-error`"
            class="formError subCaption"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 3 2 21h20L12 3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
              <path d="M12 9v5m0 3h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            </svg>
            <span>{{ errors[field.name] }}</span>
          </p>
        </div>
      </div>

      <div class="privacyField" :class="{ isError: !!errors.privacyConsent }">
        <!-- 체크박스의 48px 터치 영역은 SCSS에서 확보합니다. -->
        <div class="privacyConsent">
          <input
            :id="`${formId}-privacy`"
            v-model="form.privacyConsent"
            class="formCheckbox"
            type="checkbox"
            name="privacyConsent"
            required
            :disabled="isSending"
            :aria-invalid="errors.privacyConsent ? 'true' : undefined"
            :aria-describedby="errors.privacyConsent ? `${formId}-privacy-error` : undefined"
            @change="clearError('privacyConsent')"
          >
          <label :for="`${formId}-privacy`">개인정보 수집·이용에 동의합니다</label>
          <span class="subCaption">필수</span>
          <button
            type="button"
            class="subTextLink privacyLink"
            aria-haspopup="dialog"
            :aria-controls="`${formId}-notice`"
            @click="privacyDialog.showModal()"
          >
            내용 보기
          </button>
        </div>

        <p v-if="errors.privacyConsent" :id="`${formId}-privacy-error`" class="formError subCaption">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 3 2 21h20L12 3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
            <path d="M12 9v5m0 3h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <span>{{ errors.privacyConsent }}</span>
        </p>
      </div>

      <div class="inquiryActions">
        <button type="submit" class="btn-style1 inquirySubmit" :disabled="isSending">
          <span>{{ isSending ? '보내는 중…' : '보내기' }}</span>
          <i aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="10" viewBox="0 0 11 10" fill="none">
              <path
                d="M0.533203 4.53345H9.86654M5.86654 8.53345L9.86654 4.53345L5.86654 0.533447"
                stroke="currentColor"
                stroke-width="1.06667"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </i>
        </button>
        <p class="subCaption inquiryProgress" role="status">{{ isSending ? '문의를 전송하고 있습니다.' : '' }}</p>
      </div>
    </form>

    <dialog
      ref="privacyDialog"
      :id="`${formId}-notice`"
      class="privacyDialog"
      :aria-labelledby="`${formId}-notice-title`"
    >
      <h2 :id="`${formId}-notice-title`" class="subCardTitle">개인정보 수집·이용 안내</h2>
      <dl>
        <dt>이용 목적</dt>
        <dd>채용 제안, 프로젝트 의뢰 및 기타 문의를 확인하고 답변하기 위해 사용합니다.</dd>
        <dt>수집 항목</dt>
        <dd>필수 항목은 문의 유형, 이름, 이메일, 문의 내용입니다. 회사·소속은 선택 사항입니다.</dd>
        <dt>전송 및 보유 기간</dt>
        <dd>문의는 Web3Forms를 통해 담당자 이메일로 전달됩니다. 담당자는 문의 처리가 끝날 때까지 정보를 보관하고 이후 삭제합니다.</dd>
        <dt>동의 거부 안내</dt>
        <dd>수집·이용에 동의하지 않을 수 있습니다. 동의하지 않으면 이 양식으로 문의를 보낼 수 없습니다.</dd>
      </dl>
      <button type="button" class="btn-style1" autofocus @click="privacyDialog.close()">
        <span>닫기</span>
      </button>
    </dialog>
  </div>
</template>

<script setup>
const props = defineProps({
  status: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'sending', 'success', 'failure'].includes(value),
  },
})

const emit = defineEmits(['submit', 'reset'])
const formId = useId()
const privacyDialog = ref(null)
const formElement = ref(null)
const successMessage = ref(null)
const failureMessage = ref(null)
const isSending = computed(() => props.status === 'sending')

const inquiryTypes = [
  { value: 'recruitment', label: '채용 제안' },
  { value: 'project', label: '프로젝트 의뢰' },
  { value: 'other', label: '기타' },
]

const fields = [
  { name: 'name', label: '이름', type: 'text', autocomplete: 'name', required: true, placeholder: '홍길동' },
  { name: 'email', label: '이메일', type: 'email', autocomplete: 'email', required: true, placeholder: 'name@company.com' },
  { name: 'organization', label: '회사·소속', type: 'text', autocomplete: 'organization', required: false, placeholder: '회사명 또는 팀명' },
  { name: 'message', label: '문의 내용', required: true, placeholder: '포지션이나 프로젝트 내용, 일정, 참고 링크를 함께 적어주시면 더 빠르게 답변드릴게요.' },
]

function createForm() {
  return {
    type: 'recruitment',
    name: '',
    email: '',
    organization: '',
    message: '',
    privacyConsent: false,
  }
}

const form = reactive(createForm())
const errors = reactive({})

function clearError(name) {
  delete errors[name]
}

function validateField(name) {
  clearError(name)

  if (name === 'privacyConsent') {
    if (!form.privacyConsent) errors[name] = '개인정보 수집·이용에 동의해주세요.'
    return !errors[name]
  }

  const field = fields.find((item) => item.name === name)
  if (!field) return true

  const value = form[name].trim()

  if (field.required && !value) {
    errors[name] = '필수 항목을 입력해주세요.'
  } else if (name === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    errors[name] = '올바른 이메일 주소를 입력해주세요.'
  }

  return !errors[name]
}

async function submitForm() {
  if (isSending.value) return

  for (const field of fields) validateField(field.name)
  validateField('privacyConsent')

  const firstInvalid = [...fields.map((field) => field.name), 'privacyConsent']
    .find((name) => errors[name])

  if (firstInvalid) {
    await nextTick()
    formElement.value?.elements.namedItem(firstInvalid)?.focus()
    return
  }

  emit('submit', {
    type: form.type,
    name: form.name.trim(),
    email: form.email.trim(),
    organization: form.organization.trim(),
    message: form.message.trim(),
    privacyConsent: form.privacyConsent,
  })
}

async function resetForm() {
  Object.assign(form, createForm())
  Object.keys(errors).forEach(clearError)
  emit('reset')
  await nextTick()
  formElement.value?.elements.namedItem('name')?.focus()
}

watch(() => props.status, async (status) => {
  await nextTick()
  if (status === 'success') successMessage.value?.focus()
  if (status === 'failure') failureMessage.value?.focus()
})
</script>
