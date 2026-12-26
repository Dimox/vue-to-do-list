import { computed, watch } from 'vue'
import DOMPurify from 'dompurify'
import { marked } from 'marked'

import { useToDoStorage } from '@/composables/useToDoStorage'

import { messages } from './messages'

const storage = useToDoStorage()

export const lang = computed(() => storage.value.options.lang)
export const t = (key: keyof typeof messages) => messages[key][lang.value]
export const tHtml = (key: keyof typeof messages) =>
  DOMPurify.sanitize(marked.parse(messages[key][lang.value]) as string)

export const setHtmlLang = () => {
  document.documentElement.setAttribute('lang', lang.value)
}
watch(lang, () => {
  setHtmlLang()
})
