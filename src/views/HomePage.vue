<template>
  <div>
    <section class="hero">
      <div class="container-page py-20 sm:py-28">
        <p class="eyebrow mb-4">Hands-on AWS &amp; DevOps guides</p>
        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] max-w-3xl">
          Your roadmap to <span class="accent">Amazon Web Services</span> and becoming a Cloud Engineer
        </h1>
        <p class="mt-6 text-lg text-white/70 max-w-2xl">
          Step-by-step walkthroughs on serverless, CI/CD, infrastructure as code and AI on AWS.
        </p>
        <div class="mt-9 flex flex-wrap gap-3">
          <router-link :to="{ hash: '#articles' }" class="btn btn-primary">Browse articles</router-link>
          <router-link :to="{ hash: '#roadmap' }" class="btn btn-ghost">View roadmap</router-link>
        </div>
      </div>
    </section>

    <section id="articles" class="container-page pt-16">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p class="eyebrow mb-2">Library</p>
          <h2 class="text-3xl font-bold tracking-tight">Articles</h2>
        </div>
        <div class="flex flex-col sm:flex-row gap-3">
          <label class="search">
            <MagnifyingGlassIcon class="w-4 h-4" />
            <input v-model="query" type="search" placeholder="Search by topic or service" aria-label="Search articles" />
          </label>
          <div class="segments" role="group" aria-label="Filter by level">
            <button v-for="option in levelOptions" :key="option.value" type="button"
              :class="{ active: level === option.value }" :aria-pressed="level === option.value"
              @click="level = option.value">
              {{ option.label }}
            </button>
          </div>
        </div>
      </div>

      <div v-if="status === 'loading'" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading articles">
        <div v-for="n in 6" :key="n" class="skeleton h-56"></div>
      </div>

      <div v-else-if="status === 'error'" class="card p-10 text-center">
        <p class="mb-4">The article list could not be loaded.</p>
        <button type="button" class="btn btn-primary" @click="$store.dispatch('getBlogsData')">Try again</button>
      </div>

      <div v-else-if="filtered.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <BlogCard v-for="blog in filtered" :key="blog.id" :blog="blog" />
      </div>

      <p v-else class="card p-10 text-center">No articles match your search.</p>
    </section>

    <section id="roadmap" class="container-page pt-20">
      <p class="eyebrow mb-2">Learning path</p>
      <h2 class="text-3xl font-bold tracking-tight mb-8">The DevOps roadmap</h2>
      <ol class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(item, index) in roadmap" :key="item.name">
          <a :href="item.url" target="_blank" rel="noopener" class="card card-hover block h-full p-6">
            <div class="flex items-center justify-between mb-5">
              <span class="icon">
                <img :src="isDark && item.darkIcon ? item.darkIcon : item.icon" alt="" />
              </span>
              <span class="step-no">{{ String(index + 1).padStart(2, '0') }}</span>
            </div>
            <h3 class="font-semibold mb-2">{{ item.name }}</h3>
            <p class="text-sm leading-relaxed text-[color:var(--muted)]">{{ item.text }}</p>
          </a>
        </li>
      </ol>
    </section>
  </div>
</template>

<script>
import { useDark } from "@vueuse/core";
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline';
import BlogCard from '@/components/BlogCard.vue';
import { LEVELS } from '@/data/levels';
import { ROADMAP } from '@/data/roadmap';

export default {
  components: { BlogCard, MagnifyingGlassIcon },
  setup() {
    return { isDark: useDark() };
  },
  data() {
    return {
      query: '',
      level: '',
      roadmap: ROADMAP,
      levelOptions: [
        { value: '', label: 'All' },
        ...Object.entries(LEVELS).map(([value, label]) => ({ value, label })),
      ],
    };
  },
  computed: {
    status() {
      return this.$store.state.status;
    },
    filtered() {
      const query = this.query.trim().toLowerCase();
      return this.$store.state.blogsData.filter((blog) =>
        (!this.level || String(blog.level) === this.level) &&
        [blog.title, blog.subtitle, ...blog.services].join(' ').toLowerCase().includes(query)
      );
    },
  },
}
</script>

<style scoped>
section { scroll-margin-top: 64px; }
.accent { color: var(--orange); }
.search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  height: 40px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  color: var(--muted);
}
.search:focus-within { border-color: var(--orange); }
.search input { background: transparent; outline: none; font-size: 14px; color: var(--text); min-width: 220px; }
.segments {
  display: flex;
  overflow-x: auto;
  padding: 3px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
}
.segments button { flex: 1; padding: 6px 12px; border-radius: 6px; font-size: 13px; font-weight: 500; color: var(--muted); }
.segments button.active { background: var(--ink-2); color: #fff; }
.icon { display: flex; align-items: center; height: 40px; }
.icon img { height: 36px; width: auto; max-width: 76px; object-fit: contain; }
.step-no { font-family: var(--mono); font-size: 13px; color: var(--orange); }
</style>
