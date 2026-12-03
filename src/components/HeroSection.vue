<script setup lang="ts">
import { t } from '../i18n'
import { links, stats, ui } from '../data/site'
import AppIcon from './AppIcon.vue'
import CodeWindow from './CodeWindow.vue'
import photo from '../assets/photo.jpg'
</script>

<template>
  <div class="hero">
    <div class="hero-l">
      <!-- Textes contrôlés dans data/site.ts : v-html sans risque ici -->
      <h1 v-html="t(ui.heroTitle)"></h1>
      <p class="sub" v-html="t(ui.heroSub)"></p>

      <div class="ctas">
        <a class="btn primary" href="#projets">{{ t(ui.seeProjects) }}</a>
        <a class="btn" :href="links.linkedin" target="_blank" rel="noopener">
          <AppIcon name="linkedin" />LinkedIn
        </a>
        <a v-if="links.github" class="btn" :href="links.github" target="_blank" rel="noopener">
          <AppIcon name="github" />GitHub
        </a>
        <a v-if="links.cv" class="btn" :href="links.cv" target="_blank" rel="noopener">
          <AppIcon name="file" /><span>{{ t(ui.cv) }}</span>
        </a>
      </div>

      <div class="who">
        <img class="avatar" :src="photo" alt="Hanjasoa Rasolofomanana" width="132" height="132" />
        <div class="who-r">
          <div class="stats">
            <div v-for="s in stats" :key="s.value + s.label.fr" class="stat">
              <b>{{ s.value }}</b><span>{{ t(s.label) }}</span>
            </div>
          </div>
          <span class="badge">
            <span class="dot" aria-hidden="true"></span>
            <span>{{ t(ui.available) }}</span>
          </span>
        </div>
      </div>
    </div>

    <CodeWindow />
  </div>
</template>
