export type Lang = 'fr' | 'en'

/** Texte traduit en français et en anglais */
export type I18n = Record<Lang, string>

export type IconName = 'invoice' | 'refresh' | 'bolt' | 'lock' | 'pulse'

export interface Project {
  icon: IconName
  meta: I18n
  title: I18n
  desc: I18n
  tags: string[]
  big?: boolean
}

export interface Pillar {
  label: string
  title: I18n
  desc: I18n
}

export interface SkillGroup {
  title: I18n
  items: { name: I18n | string; highlight?: boolean }[]
}

export interface Job {
  years: I18n
  role: I18n
  company: I18n | string
  desc: I18n
}

export interface Fact {
  label: I18n
  value: I18n | string
}
