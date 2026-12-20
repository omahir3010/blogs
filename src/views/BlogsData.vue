<template>
  <div>
    <section class="hero">
      <div class="container-page py-14">
        <router-link :to="{ path: '/', hash: '#articles' }" class="text-sm text-white/60 hover:text-white">
          &larr; All articles
        </router-link>
        <template v-if="blog">
          <h1 class="mt-5 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight max-w-4xl">
            {{ blog.subtitle }}
          </h1>
          <div class="mt-6 flex flex-wrap items-center gap-2 text-sm">
            <span v-if="level" class="tag tag-level">{{ level }}</span>
            <span v-for="service in blog.services" :key="service" class="tag">{{ service }}</span>
          </div>
          <TechLogos :blog="blog" class="mt-5" />
        </template>
      </div>
    </section>

    <div class="container-page pt-10">
      <div v-if="state === 'loading'" class="max-w-3xl space-y-4" aria-label="Loading article">
        <div v-for="n in 4" :key="n" class="skeleton h-32"></div>
      </div>

      <div v-else-if="state !== 'ready'" class="card p-10 text-center">
        <p class="mb-4">{{ state === 'missing' ? 'This article does not exist.' : 'This article could not be loaded.' }}</p>
        <button v-if="state === 'error'" type="button" class="btn btn-primary" @click="retry">Try again</button>
        <router-link v-else to="/" class="btn btn-primary">Back to home</router-link>
      </div>

      <div v-else class="layout">
        <!-- HTML comes from our own S3 bucket -->
        <article ref="article" class="article" v-html="content"></article>
        <aside v-if="toc.length > 1" class="toc">
          <p class="eyebrow mb-3">On this page</p>
          <button v-for="item in toc" :key="item.id" type="button" @click="scrollTo(item.id)">{{ item.text }}</button>
        </aside>
      </div>
    </div>
  </div>
</template>

<script>
import TechLogos from '@/components/TechLogos.vue';
import { LEVELS } from '@/data/levels';

// Each post ships its own page-wide CSS, which would override the site theme,
// so only the body content is kept and styled by assets/article.css.
function parseArticle(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('style, script, link, meta, title, body > header').forEach((el) => el.remove());

  const root = doc.querySelector('main') || doc.body;
  const toc = Array.from(root.querySelectorAll('h2'), (heading, index) => {
    heading.id = `section-${index}`;
    return { id: heading.id, text: heading.textContent.trim() };
  });
  return { content: root.innerHTML, toc };
}

export default {
  components: { TechLogos },
  props: { path: { type: String, required: true } },
  data() {
    return { content: '', toc: [], state: 'loading' };
  },
  computed: {
    blog() {
      return this.$store.state.blogsData.find((blog) => String(blog.path) === this.path);
    },
    level() {
      return this.blog && LEVELS[this.blog.level];
    },
    source() {
      return `${this.$store.state.status}|${this.blog ? this.blog.url : ''}`;
    },
  },
  watch: {
    source: { immediate: true, handler: 'load' },
  },
  methods: {
    async load() {
      const { status } = this.$store.state;
      this.state = 'loading';
      if (status === 'loading') return;
      if (status === 'error') { this.state = 'error'; return; }
      if (!this.blog || !this.blog.url) { this.state = 'missing'; return; }

      const { url, subtitle } = this.blog;
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const parsed = parseArticle(await response.text());
        if (!this.blog || this.blog.url !== url) return; // navigated away meanwhile
        Object.assign(this, parsed, { state: 'ready' });
        document.title = `${subtitle} | OA Blog`;
      } catch (error) {
        console.error(error);
        this.state = 'error';
      }
    },
    retry() {
      if (this.$store.state.status === 'error') this.$store.dispatch('getBlogsData');
      else this.load();
    },
    scrollTo(id) {
      this.$refs.article.querySelector(`#${id}`)?.scrollIntoView();
    },
  },
  unmounted() {
    document.title = 'Everything about AWS | DevOps';
  },
}
</script>

<style scoped>
.tag { border: 1px solid rgba(255, 255, 255, .22); border-radius: 999px; padding: 4px 12px; color: rgba(255, 255, 255, .85); }
.tag-level { background: var(--orange); border-color: var(--orange); color: var(--ink); font-weight: 600; }
.layout { display: grid; gap: 40px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 1024px) {
  .layout { grid-template-columns: minmax(0, 1fr) 260px; }
}
.toc { display: none; }
@media (min-width: 1024px) {
  .toc {
    display: block;
    align-self: start;
    position: sticky;
    top: 88px;
    max-height: calc(100vh - 110px);
    overflow-y: auto;
  }
}
.toc button {
  display: block;
  width: 100%;
  text-align: left;
  font-size: 13px;
  line-height: 1.45;
  padding: 6px 0 6px 12px;
  border-left: 2px solid var(--border);
  color: var(--muted);
}
.toc button:hover { color: var(--text); border-color: var(--orange); }
</style>
