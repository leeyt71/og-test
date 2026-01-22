import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import BM from '../components/BM.vue'
import About from '../components/About.vue'

const meta = {
  title: '메인',
  ogTitle: '메인',
  ogDescription: 'Vue.js 3를 활용한 샘플 웹프로젝트',
  ogUrl: 'https://leeyt71.github.io/og-test/',
  ogImage: 'https://leeyt71.github.io/og-test/main.png'
}
// 라우트 정의 (메타 정보 포함)
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      ...meta
    }
  },
  {
    path: '/bm',
    name: 'BM',
    component: BM,
    meta: {
      title: 'BM',
      ogTitle: 'BM',
      ogDescription: 'Vue.js 3를 활용한 샘플 웹프로젝트 - BM 페이지',
      ogUrl: 'https://leeyt71.github.io/og-test/bm',
      ogImage: 'https://leeyt71.github.io/og-test/bm.png'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: {
      ...meta      
    }
  }
]

// 라우터 인스턴스 생성
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 메타 태그 업데이트 함수
function updateMetaTags(meta) {
  // title 업데이트
  document.title = meta.title || '샘플 웹프로젝트'

  // 메타 태그 목록 정의
  const metaTags = [
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: meta.ogTitle || meta.title || '샘플 웹프로젝트' },
    { property: 'og:description', content: meta.ogDescription || 'Vue.js 3를 활용한 샘플 웹프로젝트' },
    { property: 'og:url', content: meta.ogUrl || 'https://leeyt71.github.io/og-test/' },
    { property: 'og:site_name', content: 'OG Test' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: meta.ogTitle || meta.title || '샘플 웹프로젝트' },
    { name: 'twitter:description', content: meta.ogDescription || 'Vue.js 3를 활용한 샘플 웹프로젝트' },
    { name: 'description', content: meta.ogDescription || 'Vue.js 3를 활용한 샘플 웹프로젝트' }
  ]

  // og:image가 있을 때만 추가
  if (meta.ogImage) {
    metaTags.push(
      { property: 'og:image', content: meta.ogImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:image', content: meta.ogImage }
    )
  }

  // 메타 태그 업데이트 또는 생성
  metaTags.forEach(tag => {
    const selector = tag.property
      ? `meta[property="${tag.property}"]`
      : `meta[name="${tag.name}"]`

    let element = document.querySelector(selector)

    if (element) {
      element.setAttribute('content', tag.content)
    } else {
      element = document.createElement('meta')
      if (tag.property) {
        element.setAttribute('property', tag.property)
      } else {
        element.setAttribute('name', tag.name)
      }
      element.setAttribute('content', tag.content)
      document.head.appendChild(element)
    }
  })
}

// 라우트 변경 시 메타 태그 업데이트
router.beforeEach((to, _from, next) => {
  updateMetaTags(to.meta)
  next()
})

export default router
