<script setup lang="ts">
import { t } from '../i18n'
import { skillGroups } from '../data/site'
</script>

<template>
  <section id="stack">
    <div class="head">
      <h2>Stack</h2>
    </div>
    <div class="stack">
      <div v-for="g in skillGroups" :key="g.title.fr" class="sgrp">
        <h3>{{ t(g.title) }}</h3>
        <ul>
          <li v-for="item in g.items" :key="t(item.name)" :class="{ hl: item.highlight }">
            {{ t(item.name) }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
