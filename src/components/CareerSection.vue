<script setup lang="ts">
import { t } from '../i18n'
import { jobs, ui } from '../data/site'
</script>

<template>
  <section id="parcours">
    <div class="head">
      <h2>{{ t(ui.careerTitle) }}</h2>
    </div>
    <div class="tl">
      <div v-for="job in jobs" :key="job.years.fr" class="tli">
        <span class="y">{{ t(job.years) }}</span>
        <div>
          <h3>{{ t(job.role) }}</h3>
          <span class="co">{{ t(job.company) }}</span>
        </div>
        <p>{{ t(job.desc) }}</p>
      </div>
    </div>
  </section>
</template>
