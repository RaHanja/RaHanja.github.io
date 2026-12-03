<script setup lang="ts">
import { t } from '../i18n'
import { projects, ui } from '../data/site'
import ProjectCard from './ProjectCard.vue'
</script>

<template>
  <section id="projets">
    <div class="head">
      <h2>{{ t(ui.projectsTitle) }}</h2>
      <p>{{ t(ui.projectsSub) }}</p>
    </div>
    <div class="bento">
      <ProjectCard v-for="p in projects" :key="p.title.fr" :project="p" />
    </div>
  </section>
</template>
