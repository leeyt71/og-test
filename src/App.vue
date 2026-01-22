<template>
  <div id="app">
    <!--
      메인 페이지 네비게이션 버튼

      v-slot 사용법:
      - custom: router-link가 기본 <a> 태그 대신 커스텀 엘리먼트를 사용하도록 설정
      - v-slot="{ navigate, isActive }": router-link가 제공하는 데이터와 메서드를 구조 분해 할당으로 받음
        * navigate: 라우터 이동을 실행하는 함수 (button의 @click에서 사용)
        * isActive: 현재 라우트가 활성화되었는지 여부 (boolean, :class에서 사용)

      동작 원리:
      1. 사용자가 버튼 클릭
      2. @click="navigate" 실행
      3. router-link가 해당 경로로 이동
      4. 현재 경로와 일치하면 isActive가 true
      5. active 클래스 적용
    -->
    <nav class="navigation">
      <router-link to="/" custom v-slot="{ navigate, isActive }">
        <button @click="navigate" :class="{ active: isActive }">
          홈
        </button>
      </router-link>
      <router-link to="/bm" custom v-slot="{ navigate, isActive }">
        <button @click="navigate" :class="{ active: isActive }">
          BM
        </button>
      </router-link>
      <router-link to="/about" custom v-slot="{ navigate, isActive }">
        <button @click="navigate" :class="{ active: isActive }">
          About
        </button>
      </router-link>
    </nav>

    <!--
      페이지 컨텐츠
      router-view: 현재 라우트에 매칭되는 컴포넌트를 렌더링하는 영역
      - / 경로 → Home 컴포넌트
      - /bm 경로 → BM 컴포넌트
      - /about 경로 → About 컴포넌트
    -->
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navigation {
  background-color: #2c3e50;
  padding: 1rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.navigation button {
  padding: 0.75rem 2rem;
  font-size: 1rem;
  border: none;
  border-radius: 4px;
  background-color: #34495e;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.navigation button:hover {
  background-color: #42b983;
}

.navigation button.active {
  background-color: #42b983;
}

.content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}
</style>
