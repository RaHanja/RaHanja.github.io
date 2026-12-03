<script setup lang="ts">
import { t } from '../i18n'
import { facts, ui } from '../data/site'
</script>

<template>
  <section id="apropos">
    <div class="about">
      <div class="head" style="margin-bottom: 0">
        <h2>{{ t(ui.aboutTitle) }}</h2>
        <p class="big">{{ t(ui.aboutText) }}</p>
      </div>
      <div class="facts">
        <div v-for="f in facts" :key="f.label.fr" class="fact">
          <span>{{ t(f.label) }}</span>
          <span>{{ t(f.value) }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
