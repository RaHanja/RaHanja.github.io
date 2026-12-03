import { ref, watchEffect } from 'vue'
import type { I18n, Lang } from './types'

function readSavedLang(): Lang {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    /* stockage indisponible : on garde le français */
  }
  return 'fr'
}

export const lang = ref<Lang>(readSavedLang())

export function setLang(l: Lang): void {
  lang.value = l
}

watchEffect(() => {
  document.documentElement.lang = lang.value
  try {
    localStorage.setItem('lang', lang.value)
  } catch {
    /* ignoré */
  }
})

/** Renvoie le texte dans la langue active (accepte aussi une chaîne non traduite) */
export function t(value: I18n | string): string {
  return typeof value === 'string' ? value : value[lang.value]
}
