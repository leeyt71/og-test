<template>
  <div class="page">
    <h1>About</h1>
  </div>
</template>

<script setup>
import { usePageMeta } from '@/composables/usePageMeta'

// About 페이지는 별도 HTML을 생성하지 않지만
// 클라이언트 사이드 라우팅 시 Home과 동일한 OG 태그 사용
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
