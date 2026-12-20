<template>
  <header class="site-header">
    <div class="container-page flex items-center justify-between h-16">
      <router-link to="/" class="flex items-center gap-3 font-semibold">
        <span class="logo">&lt;OA/&gt;</span>
        <span class="hidden sm:inline text-sm text-white/70 border-l border-white/20 pl-3">Cloud &amp; DevOps Blog</span>
      </router-link>
      <nav class="flex items-center gap-5 sm:gap-7 text-sm font-medium">
        <router-link :to="{ path: '/', hash: '#articles' }" class="nav-link">Articles</router-link>
        <router-link :to="{ path: '/', hash: '#roadmap' }" class="nav-link">Roadmap</router-link>
        <button type="button" class="theme-btn" @click="isDark = !isDark"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'">
          <SunIcon v-if="isDark" class="w-5 h-5" />
          <MoonIcon v-else class="w-5 h-5" />
        </button>
      </nav>
    </div>
  </header>
</template>

<script>
import { useDark } from "@vueuse/core";
import { MoonIcon, SunIcon } from '@heroicons/vue/24/outline';

export default {
  components: { MoonIcon, SunIcon },
  setup() {
    return { isDark: useDark() };
  },
}
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  color: #fff;
  background: rgba(35, 47, 62, .94);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, .08);
}
.logo { font-family: var(--mono); color: var(--orange); font-size: 20px; }
.nav-link { color: rgba(255, 255, 255, .82); }
.nav-link:hover { color: var(--orange); }
.theme-btn {
  border: 1px solid rgba(255, 255, 255, .22);
  border-radius: 8px;
  padding: 7px;
}
.theme-btn:hover { border-color: var(--orange); color: var(--orange); }
</style>
