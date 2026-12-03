<script setup lang="ts">
import { t } from './i18n'
import { ui } from './data/site'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ApproachSection from './components/ApproachSection.vue'
import StackSection from './components/StackSection.vue'
import CareerSection from './components/CareerSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'

const year = new Date().getFullYear()
</script>

<template>
  <NavBar />
  <main id="top" class="wrap">
    <HeroSection />
    <ProjectsSection />
    <ApproachSection />
    <StackSection />
    <CareerSection />
    <AboutSection />
    <ContactSection />
    <footer>
      <span>© {{ year }} Hanjasoa Rasolofomanana</span>
      <span>{{ t(ui.footer) }}</span>
    </footer>
  </main>
</template>
