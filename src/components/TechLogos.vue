<template>
  <ul class="logos" aria-label="Technologies used">
    <li v-for="tech in items" :key="tech.name" :title="tech.label">
      <img :src="tech.src" :alt="tech.label" />
    </li>
  </ul>
</template>

<script>
import { techFor } from '@/data/tech';

export default {
  props: { blog: { type: Object, required: true } },
  computed: {
    items() {
      return techFor(this.blog);
    },
  },
}
</script>

<style scoped>
.logos { display: flex; flex-wrap: wrap; gap: 8px; }
.logos li {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 10px;
}
.logos img { width: 28px; height: 28px; object-fit: contain; }
</style>
