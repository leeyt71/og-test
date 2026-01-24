<template>
  <div class="page">
    <h1>Home(홈)</h1>
  </div>
</template>

<script setup>
import { usePageMeta } from '@/composables/usePageMeta'

// 메타 태그 설정
usePageMeta({
  title: '메인',
  description: 'Vue.js 3를 활용한 샘플 웹프로젝트',
  url: 'http://youngtaek.com/',
  image: 'http://youngtaek.com/main.png'
})
</script>

<style scoped>
.page {
  text-align: center;
}

h1 {
  font-size: 3rem;
  color: #2c3e50;
}
</style>
