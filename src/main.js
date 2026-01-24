import { ViteSSG } from 'vite-ssg'
import { createUnhead } from '@unhead/vue'
import App from './App.vue'
import { routes } from './router'

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app }) => {
    // unhead 플러그인 설치
    const head = createUnhead()
    app.use(head)
  }
)
