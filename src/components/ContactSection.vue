<script setup lang="ts">
import { ref } from 'vue'
import { t } from '../i18n'
import { contact, links, ui } from '../data/site'

const copiedKey = ref<string | null>(null)

async function copy(key: string, value: string) {
  try {
    await navigator.clipboard.writeText(value)
    copiedKey.value = key
    setTimeout(() => (copiedKey.value = null), 1600)
  } catch {
    /* presse-papiers refusé : le texte reste sélectionnable */
  }
}

const items = [
  { key: 'email', label: { fr: 'Email', en: 'Email' }, value: contact.email },
  { key: 'phone', label: ui.phone, value: contact.phone },
]
</script>

<template>
  <section id="contact">
    <div class="cta-band">
      <div>
        <h2>{{ t(ui.contactTitle) }}</h2>
        <p>{{ t(ui.contactSub) }}</p>
      </div>
      <div class="cards">
        <div v-for="item in items" :key="item.key" class="ci">
          <div>
            <span class="lbl">{{ t(item.label) }}</span>
            <span class="val">{{ item.value }}</span>
          </div>
          <button type="button" @click="copy(item.key, item.value)">
            {{ copiedKey === item.key ? t(ui.copied) : t(ui.copy) }}
          </button>
        </div>
        <div v-if="links.github" class="ci">
          <div>
            <span class="lbl">GitHub</span>
            <a class="val" :href="links.github" target="_blank" rel="noopener">
              {{ links.github.replace('https://', '') }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
