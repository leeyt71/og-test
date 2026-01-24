import Home from '../components/Home.vue'
import BM from '../components/BM.vue'
import About from '../components/About.vue'

// 라우트 정의
export const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/bm',
    name: 'BM',
    component: BM
  },
  {
    path: '/about',
    name: 'About',
    component: About
  }
]
