# WebtoB 웹서버 배포 가이드

## 목차
1. [WebtoB 개요](#webtob-개요)
2. [배포 전 준비사항](#배포-전-준비사항)
3. [프로젝트 빌드](#프로젝트-빌드)
4. [WebtoB 설정](#webtob-설정)
5. [파일 업로드](#파일-업로드)
6. [WebtoB 재시작](#webtob-재시작)
7. [동작 확인](#동작-확인)
8. [트러블슈팅](#트러블슈팅)

---

## WebtoB 개요

**WebtoB**는 TmaxSoft의 고성능 웹서버로, 주로 국내 기업 환경에서 Jeus 애플리케이션 서버와 함께 사용됩니다.

### 주요 특징
- 멀티스레드 기반 고성능 웹서버
- 정적 파일 서빙 및 WAS 연동 지원
- http.m, wsm.m 등의 설정 파일로 관리

---

## 배포 전 준비사항

### 1. 필요한 정보 확인
```bash
# WebtoB 설치 경로 확인
echo $WEBTOBDIR

# WebtoB 버전 확인
wscfl -v

# 현재 설정 파일 위치
cd $WEBTOBDIR/config
ls -l http.m
```

### 2. 배포 디렉토리 준비
```bash
# 배포 디렉토리 생성 (예시)
mkdir -p /webtob/html/og-test
chmod 755 /webtob/html/og-test
```

---

## 프로젝트 빌드

### 로컬에서 프로젝트 빌드
```bash
# 프로젝트 디렉토리로 이동
cd /Users/yungtaek/Work/claude-workspace/og-test

# 의존성 설치 (처음 또는 변경사항 있을 때)
npm install

# 프로덕션 빌드 (vite-ssg 사용)
npm run build
```

### 빌드 결과물 확인
```bash
# dist 디렉토리 확인
ls -la dist/

# 주요 파일 확인
# - index.html (메인 페이지)
# - bm.html (BM 페이지)
# - assets/ (JS, CSS 파일)
```

**⚠️ 중요**: `bm.html` 파일은 반드시 배포해야 합니다 (OG 태그 포함)

---

## WebtoB 설정

### http.m 파일 설정

WebtoB의 주요 설정 파일인 `http.m`을 수정합니다.

```bash
# 설정 파일 백업
cd $WEBTOBDIR/config
cp http.m http.m.backup.$(date +%Y%m%d)

# 설정 파일 편집
vi http.m
```

### http.m 설정 예시

```tcl
#####################################
# Vue.js SPA + OG 태그 설정
#####################################

*SVRGROUP svrgrp_og_test
  NODENAME = "node01"
  SVRTYPE = HTML
  HTMLDIR = "/webtob/html/og-test/dist"

*SERVER web01
  SVRTYPE = HTML
  PORT = "80"
  SSLPORT = "443"
  DOCROOT = "/webtob/html/og-test/dist"
  LOGGING = "access,error"
  LOGDIR = "/webtob/log"

*VHOST vhost_og_test
  HOSTNAME = "youngtaek.com,www.youngtaek.com"
  DOCROOT = "/webtob/html/og-test/dist"

  # Gzip 압축 설정
  COMPRESSION = "ON"
  COMPRESSION_TYPE = "gzip"
  COMPRESSION_LEVEL = "6"

  # 정적 파일 캐싱 설정
  *URI uri_static_files
    Uri = "*.js,*.css,*.png,*.jpg,*.jpeg,*.gif,*.ico,*.svg,*.woff,*.woff2,*.ttf,*.eot"
    Svrtype = HTML
    CACHE_CONTROL = "public, max-age=31536000, immutable"

  # 메인 페이지 (/)
  *URI uri_main
    Uri = "/"
    Svrtype = HTML
    DirectoryIndex = "index.html"

  # BM 페이지 (/bm) - OG 태그를 위한 정적 HTML
  *URI uri_bm
    Uri = "/bm"
    Svrtype = HTML
    DirectFile = "/webtob/html/og-test/dist/bm.html"

  # SPA 라우팅을 위한 폴백 설정
  # 존재하지 않는 경로는 모두 index.html로
  *URI uri_spa_fallback
    Uri = "/*"
    Svrtype = HTML
    ErrorDocument404 = "/index.html"

*ERRORDOCUMENT
  404 = "/index.html"
```

### 설정 파일 주요 항목 설명

| 항목 | 설명 |
|------|------|
| `SVRGROUP` | 서버 그룹 정의 (HTML 정적 파일 서빙) |
| `SERVER` | 웹서버 정의 (포트, 로깅 설정) |
| `VHOST` | 가상 호스트 정의 (도메인별 설정) |
| `URI` | URI별 처리 규칙 정의 |
| `DirectFile` | 특정 파일로 직접 매핑 |
| `ErrorDocument404` | 404 에러 시 폴백 페이지 |

### 설정 파일 컴파일

```bash
# http.m 설정 파일 컴파일
wscfl -i http.m

# 컴파일 성공 확인
# "Compile Successfully Ended" 메시지 확인
```

---

## 파일 업로드

### 방법 1: SCP를 이용한 업로드

```bash
# 로컬에서 실행
cd /Users/yungtaek/Work/claude-workspace/og-test

# dist 디렉토리 전체를 서버로 업로드
scp -r dist/* user@server:/webtob/html/og-test/dist/

# 권한 설정 (서버에서 실행)
ssh user@server
chmod -R 755 /webtob/html/og-test/dist
```

### 방법 2: FTP/SFTP를 이용한 업로드

```bash
# SFTP 접속
sftp user@server

# 원격 디렉토리로 이동
cd /webtob/html/og-test

# 로컬 dist 디렉토리 업로드
lcd /Users/yungtaek/Work/claude-workspace/og-test
put -r dist
```

### 방법 3: rsync를 이용한 동기화 (권장)

```bash
# 로컬에서 실행
rsync -avz --delete \
  /Users/yungtaek/Work/claude-workspace/og-test/dist/ \
  user@server:/webtob/html/og-test/dist/

# 옵션 설명:
# -a: 아카이브 모드 (권한, 타임스탬프 유지)
# -v: 상세 출력
# -z: 압축 전송
# --delete: 로컬에 없는 파일은 서버에서도 삭제
```

### 업로드 후 파일 확인

```bash
# 서버에서 확인
ls -la /webtob/html/og-test/dist/

# 주요 파일 확인
# index.html (필수)
# bm.html (필수 - OG 태그)
# assets/ 디렉토리 (필수)
```

---

## WebtoB 재시작

### 설정 적용 방법

```bash
# 방법 1: WebtoB 재시작 (권장)
wsdown
wsboot

# 방법 2: 설정만 다시 로드 (서비스 중단 없음)
wscfl -i http.m
wsadmin
> reload config
> quit

# 방법 3: 관리자 명령어 사용
wsadmin
> restart
> quit
```

### WebtoB 상태 확인

```bash
# 프로세스 확인
wsadmin
> si
> quit

# 또는
ps -ef | grep wsm
ps -ef | grep htl
```

---

## 동작 확인

### 1. 웹 브라우저 테스트

```
# 메인 페이지 접속
http://youngtaek.com/

# BM 페이지 직접 접속
http://youngtaek.com/bm

# About 페이지 (SPA 라우팅)
http://youngtaek.com/about
```

### 2. curl 명령어로 확인

```bash
# 메인 페이지 OG 태그 확인
curl -s http://youngtaek.com/ | grep "og:title"
# 출력: <meta property="og:title" content="메인">

# BM 페이지 OG 태그 확인
curl -s http://youngtaek.com/bm | grep "og:title"
# 출력: <meta property="og:title" content="BM">

# 헤더 확인 (Gzip 압축)
curl -I http://youngtaek.com/assets/app.*.js
# Content-Encoding: gzip 확인
```

### 3. 웹 크롤러 시뮬레이션

```bash
# User-Agent를 카카오톡 크롤러로 설정
curl -A "Kakaotalk-Bot" -s http://youngtaek.com/bm | grep "og:"

# 출력 예시:
# <meta property="og:title" content="BM">
# <meta property="og:image" content="http://youngtaek.com/bm.png">
```

### 4. 카카오톡 링크 미리보기 테스트

1. 카카오톡 개발자 도구 접속: https://developers.kakao.com/tool/debugger/sharing
2. URL 입력: `http://youngtaek.com/bm`
3. 미리보기 확인:
   - 제목: "BM"
   - 이미지: BM 이미지
   - 설명: BM 페이지 설명

---

## 트러블슈팅

### 1. 404 에러 발생 (페이지를 찾을 수 없음)

**증상**: 직접 URL 접근 시 404 에러

**원인**:
- 파일이 업로드되지 않음
- DOCROOT 경로가 잘못됨
- 파일 권한 문제

**해결**:
```bash
# 파일 존재 확인
ls -la /webtob/html/og-test/dist/index.html
ls -la /webtob/html/og-test/dist/bm.html

# 권한 확인 및 수정
chmod 644 /webtob/html/og-test/dist/*.html
chmod 755 /webtob/html/og-test/dist

# http.m의 DOCROOT 경로 확인
grep DOCROOT $WEBTOBDIR/config/http.m
```

### 2. JavaScript 파일이 로드되지 않음

**증상**: 페이지가 비어있거나 스타일이 깨짐

**원인**: assets 디렉토리가 업로드되지 않음

**해결**:
```bash
# assets 디렉토리 확인
ls -la /webtob/html/og-test/dist/assets/

# 전체 재업로드
rsync -avz --delete dist/ user@server:/webtob/html/og-test/dist/
```

### 3. OG 태그가 정상 표시되지 않음

**증상**: 카카오톡 공유 시 메타 정보가 잘못 표시됨

**원인**:
- bm.html 파일이 없음
- URI 설정이 잘못됨
- 캐시 문제

**해결**:
```bash
# bm.html 존재 확인
curl -I http://youngtaek.com/bm
# 200 OK 응답 확인

# OG 태그 확인
curl -s http://youngtaek.com/bm | grep "og:title"

# 카카오톡 캐시 초기화
# https://developers.kakao.com/tool/debugger/sharing
# 위 URL에서 캐시 초기화 실행
```

### 4. SPA 라우팅이 동작하지 않음

**증상**: 버튼 클릭 시 페이지가 전환되지 않음

**원인**: JavaScript가 로드되지 않거나 실행되지 않음

**해결**:
```bash
# 브라우저 개발자 도구 콘솔 확인
# F12 → Console 탭에서 에러 확인

# JavaScript 파일 로드 확인
curl -I http://youngtaek.com/assets/app.*.js
# 200 OK 확인

# MIME 타입 확인
curl -I http://youngtaek.com/assets/app.*.js | grep Content-Type
# Content-Type: application/javascript 확인
```

### 5. Gzip 압축이 적용되지 않음

**증상**: 파일 크기가 줄어들지 않음

**해결**:
```bash
# http.m 설정 확인
grep COMPRESSION $WEBTOBDIR/config/http.m

# COMPRESSION = "ON" 확인
# 설정 후 WebtoB 재시작 필요

# 압축 적용 확인
curl -H "Accept-Encoding: gzip" -I http://youngtaek.com/assets/app.*.js | grep Content-Encoding
# Content-Encoding: gzip 출력 확인
```

### 6. 로그 파일 확인

```bash
# 접속 로그 확인
tail -f /webtob/log/access.log

# 에러 로그 확인
tail -f /webtob/log/error.log

# 특정 에러 검색
grep "404" /webtob/log/error.log
grep "500" /webtob/log/error.log
```

---

## 배포 자동화 스크립트 (선택사항)

### deploy.sh 스크립트 예시

```bash
#!/bin/bash

# 설정
PROJECT_DIR="/Users/yungtaek/Work/claude-workspace/og-test"
REMOTE_USER="webtob"
REMOTE_HOST="server.example.com"
REMOTE_DIR="/webtob/html/og-test/dist"

echo "=== Vue.js 프로젝트 빌드 및 WebtoB 배포 ==="

# 1. 프로젝트 디렉토리로 이동
cd "$PROJECT_DIR" || exit 1
echo "[1/4] 프로젝트 디렉토리: $PROJECT_DIR"

# 2. 빌드 실행
echo "[2/4] 프로덕션 빌드 실행 중..."
npm run build
if [ $? -ne 0 ]; then
  echo "빌드 실패!"
  exit 1
fi

# 3. rsync로 배포
echo "[3/4] 서버로 파일 업로드 중..."
rsync -avz --delete \
  "$PROJECT_DIR/dist/" \
  "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/"
if [ $? -ne 0 ]; then
  echo "업로드 실패!"
  exit 1
fi

# 4. 완료 메시지
echo "[4/4] 배포 완료!"
echo ""
echo "배포된 URL:"
echo "  메인: http://$REMOTE_HOST/"
echo "  BM: http://$REMOTE_HOST/bm"
echo ""
echo "OG 태그 확인:"
echo "  curl -s http://$REMOTE_HOST/bm | grep og:title"
```

### 스크립트 사용 방법

```bash
# 실행 권한 부여
chmod +x deploy.sh

# 배포 실행
./deploy.sh
```

---

## 참고 자료

### WebtoB 관련 문서
- WebtoB 관리자 가이드
- http.m 설정 레퍼런스
- wsadmin 명령어 매뉴얼

### 프로젝트 관련 문서
- README.md: 프로젝트 개요
- CLAUDE.md: 프로젝트 요구사항
- unhead-dependencies.txt: OG 태그 라이브러리 정보

### 유용한 명령어

```bash
# WebtoB 버전 확인
wscfl -v

# 현재 설정 확인
wsadmin
> config
> quit

# 가상 호스트 목록
wsadmin
> vhost
> quit

# 서버 상태 확인
wsadmin
> si
> quit
```

---

## 체크리스트

배포 전 확인사항:

- [ ] 로컬에서 `npm run build` 성공
- [ ] `dist/index.html` 파일 존재
- [ ] `dist/bm.html` 파일 존재 (중요!)
- [ ] `dist/assets/` 디렉토리 존재
- [ ] http.m 설정 파일 백업 완료
- [ ] http.m에 VHOST 및 URI 설정 추가
- [ ] wscfl로 설정 파일 컴파일 성공
- [ ] 파일 업로드 완료
- [ ] 파일 권한 확인 (755/644)
- [ ] WebtoB 재시작 완료
- [ ] 브라우저에서 메인 페이지 접속 확인
- [ ] 브라우저에서 BM 페이지 접속 확인
- [ ] curl로 OG 태그 확인
- [ ] 카카오톡 링크 미리보기 확인

---

**작성일**: 2026-01-24
**버전**: 1.0
**문서 관리**: 배포 프로세스 변경 시 업데이트 필요
