<template>
  <div class="w-full max-w-3xl mx-auto">
    <div class="-my-6">
      <div v-for="item in items" :key="item.name" class="relative pl-8 sm:pl-32 py-6 group">
        <div class="flex justify-between p-[12px]">
          <a :href="item.url" target="_blank" rel="noopener" class="label font-medium text-indigo-500 mb-1 sm:mb-0"
            :class="item.small ? 'text-2xl' : 'text-3xl'">{{ item.name }}</a>
          <!-- Vertical line (::before) and circle marker (::after) -->
          <div
            class="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 dark:before:bg-slate-600 sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-indigo-600 after:border-4 after:box-content after:border-slate-50 dark:after:border-slate-800 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
            <div class="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center mb-3 sm:mb-0"
              :class="item.narrowIcon ? 'w-16 h-5' : 'w-20 h-6'">
              <a :href="item.url" target="_blank" rel="noopener">
                <img :src="isDark && item.darkIcon ? item.darkIcon : item.icon" :alt="item.name" :class="item.iconClass" />
              </a>
            </div>
          </div>
        </div>
        <div class="font-light dark:text-[#e4e4e4]">{{ item.text }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { useDark } from "@vueuse/core";
import { ROADMAP } from '@/data/roadmap';

export default {
  setup() {
    return { isDark: useDark() };
  },
  data: () => ({ items: ROADMAP }),
}
</script>

<style scoped>
.label { font-family: 'Caveat', cursive; }
</style>
