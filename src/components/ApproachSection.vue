<script setup lang="ts">
import { t } from '../i18n'
import { pillars, ui } from '../data/site'
</script>

<template>
  <section id="approche">
    <div class="head">
      <h2>{{ t(ui.approachTitle) }}</h2>
    </div>
    <div class="pillars">
      <div v-for="p in pillars" :key="p.label" class="pillar">
        <span class="n">{{ p.label }}</span>
        <h3>{{ t(p.title) }}</h3>
        <p>{{ t(p.desc) }}</p>
      </div>
    </div>
  </section>
</template>
