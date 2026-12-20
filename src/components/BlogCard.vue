<template>
  <router-link :to="`/blogs/${blog.path}`" class="card card-hover flex flex-col p-6 h-full">
    <div class="flex items-center justify-between gap-3 mb-4">
      <span class="eyebrow">{{ blog.services[0] }}</span>
      <span v-if="level" class="level" :title="`Level: ${level}`">
        <span class="bars" aria-hidden="true">
          <i v-for="n in 3" :key="n" :class="{ on: n <= Number(blog.level) }"></i>
        </span>
        {{ level }}
      </span>
    </div>
    <h3 class="text-lg font-semibold leading-snug mb-5">{{ blog.subtitle }}</h3>
    <TechLogos :blog="blog" class="mb-4" />
    <div class="flex flex-wrap gap-2 mt-auto">
      <span v-for="service in blog.services" :key="service" class="pill">{{ service }}</span>
    </div>
    <span class="read">Read article &rarr;</span>
  </router-link>
</template>

<script>
import TechLogos from '@/components/TechLogos.vue';
import { LEVELS } from '@/data/levels';

export default {
  components: { TechLogos },
  props: { blog: { type: Object, required: true } },
  computed: {
    level() {
      return LEVELS[this.blog.level];
    },
  },
}
</script>

<style scoped>
.level { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--muted); }
.bars { display: inline-flex; align-items: flex-end; gap: 2px; }
.bars i { width: 3px; border-radius: 1px; background: var(--border); }
.bars i:nth-child(1) { height: 6px; }
.bars i:nth-child(2) { height: 9px; }
.bars i:nth-child(3) { height: 12px; }
.bars i.on { background: var(--orange); }
.read {
  border-top: 1px solid var(--border);
  margin-top: 20px;
  padding-top: 14px;
  font-size: 13px;
  font-weight: 600;
  color: var(--link);
}
</style>
