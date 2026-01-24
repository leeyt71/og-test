## 개발환경
- OS: macOS
- 언어: javascript
- 프레임워크: vue.js 3.2.13

## 샘플 웹프로젝트 구현
- 메인 페이지 : 버튼 3개 (홈, BM, About)
- 홈 페이지 : "Home" 문구 표기
- BM 페이지 : "BM" 문구 표기
- About 페이지 : "About" 문구 표기
- 페이지 이동은 router 방식으로 구현

## 기타사항
- 단순한 구조로 구현
- 의존성 라이브러리 최소화

## 메인 페이지의 OG 메타 태그
- title : 메인
- image : "Main"글자 모양 이미지
- url : http://youngtaek.com

## BM 페이지의 OG 메타 태그
- title : BM
- image : "BM"글자 모양 이미지
- url : http://youngtaek.com/bm
- @unjs/unhead 라이브러리를 이용하여 별도의 메타 태그 구성
- @unjs/unhead 라이브러리와 의존성 라이브러리 목록은 별도의 txt 파일로 정리

## 프로젝트 개선사항
- **메타 태그 공통 함수**: src/composables/usePageMeta.js로 중복 코드 제거
- **@ 별칭 설정**: vite.config.js에 resolve.alias 추가로 import 경로 간소화
- **BM 페이지 네비게이션**: Home, About 버튼 추가 (useRouter 사용)
- **선택적 SSG 빌드**: includedRoutes 설정으로 메인, BM만 정적 HTML 생성

## vite-ssg 사용에 따른 main.js 차이점
**일반 Vue 앱:**
- createApp()으로 앱 생성 → 라우터 생성 → 플러그인 설치 → mount('#app')

**vite-ssg 사용:**
- ViteSSG(App, { routes }, 콜백) 함수로 앱 생성
- 라우터 자동 생성 (routes만 전달)
- 콜백 함수 내에서 플러그인 설치 (unhead 등)
- mount() 자동 처리
- export로 createApp 함수 내보내기
- **빌드 시 각 라우트를 정적 HTML로 프리렌더링하여 OG 태그가 포함된 HTML 생성**
- 참고) package.json의 빌드스크립트 : "build": "vite-ssg build"

## 참고) 라이브러리 파일 압축해지
tar -xzf unhead.tar -C node_modules/     
tar -xzf vite-ssg.tar -C node_modules/