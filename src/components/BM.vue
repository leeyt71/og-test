<template>
  <div class="page">
    <h1>BM</h1>
    <div class="buttons">
      <button @click="goToHome">Home</button>
      <button @click="goToAbout">About</button>
    </div>
  </div>
</template>

<script setup>
import { usePageMeta } from '@/composables/usePageMeta'
import { useRouter } from 'vue-router'

// 라우터 설정
const router = useRouter()

// 페이지 이동 함수
const goToHome = () => {
  router.push('/')
}

const goToAbout = () => {
  router.push('/about')
}

// 메타 태그 설정
usePageMeta({
  title: 'BM',
  description: 'Vue.js 3를 활용한 샘플 웹프로젝트 - BM 페이지',
  url: 'http://youngtaek.com/bm',
  image: 'http://youngtaek.com/bm.png'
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

.buttons {
  margin-top: 2rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
}

button {
  padding: 0.8rem 2rem;
  font-size: 1rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #33a372;
}
</style>
