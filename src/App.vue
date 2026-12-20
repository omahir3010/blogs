<template>
  <div class="min-h-screen flex flex-col">
    <SiteHeader />
    <main class="flex-1">
      <router-view />
    </main>
    <SiteFooter />
  </div>
</template>

<script>
import SiteHeader from '@/components/layout/SiteHeader.vue';
import SiteFooter from '@/components/layout/SiteFooter.vue';

export default {
  name: 'App',
  components: { SiteHeader, SiteFooter },
  created() {
    this.$store.dispatch('getBlogsData');
  },
}
</script>
