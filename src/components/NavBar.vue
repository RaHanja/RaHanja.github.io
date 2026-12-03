<script setup lang="ts">
import { ref } from 'vue'
import { lang, setLang, t } from '../i18n'
import { ui } from '../data/site'
import type { Lang } from '../types'

const languages: Lang[] = ['fr', 'en']
const menuOpen = ref(false)

const closeMenu = () => (menuOpen.value = false)
</script>

<template>
  <nav class="nav" @keydown.esc="closeMenu">
    <div class="wrap">
      <a class="logo" href="#top" @click="closeMenu">hanjasoa<i>.</i>dev</a>

      <div id="main-menu" class="links" :class="{ open: menuOpen }">
        <a href="#projets" @click="closeMenu">{{ t(ui.navProjects) }}</a>
        <a href="#stack" @click="closeMenu">Stack</a>
        <a href="#parcours" @click="closeMenu">{{ t(ui.navCareer) }}</a>
        <a href="#contact" @click="closeMenu">Contact</a>
      </div>

      <div class="nav-r">
        <div class="lang" role="group" aria-label="Langue / Language">
          <button
            v-for="l in languages"
            :key="l"
            type="button"
            :aria-pressed="lang === l"
            @click="setLang(l)"
          >
            {{ l.toUpperCase() }}
          </button>
        </div>

        <button
          type="button"
          class="burger"
          aria-controls="main-menu"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="menuOpen = !menuOpen"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path v-if="menuOpen" d="M6 6l12 12M18 6 6 18" />
            <path v-else d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </div>
  </nav>
</template>
