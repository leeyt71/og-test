import { useHead } from '@unhead/vue'

/**
 * 페이지별 메타 태그를 설정하는 공통 함수
 * @param {Object} options - 메타 태그 설정 옵션
 * @param {string} options.title - 페이지 제목
 * @param {string} options.description - 페이지 설명
 * @param {string} options.url - 페이지 URL
 * @param {string} options.image - OG 이미지 URL
 */
export function usePageMeta(options) {
  const {
    title,
    description = 'Vue.js 3를 활용한 샘플 웹프로젝트',
    url = 'http://youngtaek.com/',
    image = 'http://youngtaek.com/main.png'
  } = options

  useHead({
    title,
    meta: [
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:site_name', content: 'OG Test' },
      { name: 'description', content: description },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image }
    ]
  })
}
