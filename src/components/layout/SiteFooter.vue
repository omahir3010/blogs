<template>
  <footer class="footer">
    <div class="container-page flex flex-col sm:flex-row gap-2 justify-between py-8 text-sm">
      <p>&copy; {{ year }} Om Ahir</p>
      <p>Independent blog, not affiliated with Amazon Web Services.</p>
    </div>
  </footer>
</template>

<script>
export default {
  data: () => ({ year: new Date().getFullYear() }),
}
</script>

<style scoped>
.footer { background: var(--ink-2); color: rgba(255, 255, 255, .65); margin-top: 80px; }
</style>
