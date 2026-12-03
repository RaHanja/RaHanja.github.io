<script setup lang="ts">
import { t } from '../i18n'
import type { Project } from '../types'
import AppIcon from './AppIcon.vue'

defineProps<{ project: Project }>()
</script>

<template>
  <article class="proj" :class="{ big: project.big }">
    <div class="ico"><AppIcon :name="project.icon" /></div>
    <span class="meta">{{ t(project.meta) }}</span>
    <h3>{{ t(project.title) }}</h3>
    <p>{{ t(project.desc) }}</p>
    <div class="tags">
      <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
    </div>
  </article>
</template>
