<template>
  <footer class="footer">
    <div class="container-page flex flex-col sm:flex-row gap-2 justify-between py-8 text-sm">
      <p>&copy; {{ year }} Om Ahir</p>
      <nav class="flex gap-5" aria-label="Other sites">
        <a v-for="link in links" :key="link.url" :href="link.url" target="_blank" rel="noopener"
          class="hover:text-white">{{ link.label }}</a>
      </nav>
      <p>Independent blog, not affiliated with Amazon Web Services.</p>
    </div>
  </footer>
</template>

<script>
import { SITE_LINKS } from '@/data/links';

export default {
  data: () => ({ year: new Date().getFullYear(), links: SITE_LINKS }),
}
</script>

<style scoped>
.footer { background: var(--ink-2); color: rgba(255, 255, 255, .65); margin-top: 80px; }
</style>
