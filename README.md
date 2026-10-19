# hoseop-home

`https://hoseop.dev` 공개 메인페이지입니다. 개인 소개와 프로젝트 진입점을 한곳에 모읍니다.

## 프로젝트 연결

- **ARIA**: `seopyi/aira-home-ai` — 개인 AI 비서. `https://aria.hoseop.dev/web`은 기존 Cloudflare Access 로그인이 필요합니다.
- **My Website**: `seopyi/MY-Website` — 개인 관측소와 주식 매매 실험. `https://my.hoseop.dev/`에서 본인 로그인 후 엽니다.
- **Flow Study**: `seopyi/flow-study` — 코드·영어·일본어 학습 사이트. `https://study.hoseop.dev/`에서 본인 로그인 후 엽니다.

로컬 `Developer Brain`은 별도의 Obsidian 노트입니다. 이 홈은 각 프로젝트의 소스·개인 데이터를 복제하거나 비공개 API를 호출하지 않습니다.

## 실행과 빌드

Node.js 22 이상을 사용합니다. 외부 패키지 설치가 필요 없습니다.

```sh
node scripts/dev.mjs
```

미리보기 주소는 `http://127.0.0.1:4387`입니다. 서버는 loopback에만 바인딩합니다.

```sh
node --test
bash scripts/build.sh
node scripts/validate-artifact.mjs
```

## 소스 구조

- `worker/index.js`: 공개 HTML·CSS·JavaScript·favicon·robots·404 화면과 응답 처리. 직접 수정하는 원본입니다.
- `scripts/build.sh`: Worker 원본과 호스팅 설정만 복사하는 결정적 빌드
- `scripts/validate-artifact.mjs`: 생성된 ES 모듈의 fetch 진입점 검사
- `scripts/dev.mjs`: 같은 Worker를 실행하는 로컬 개발 서버
- `tests/security.test.mjs`: 파일 경로, HTTP 메서드, 보안 헤더, HTTPS 동작 검사
- `.openai/hosting.json`: 기존 Sites 프로젝트 ID. 공개 범위와 도메인은 유지합니다.

빌드 결과인 `dist/`는 Git에서 제외합니다. 배포에는 `dist/server/index.js`와 `dist/.openai/hosting.json`만 사용합니다. 정적 파일의 `_headers`가 현재 Sites 배포에서 반영되지 않아, 보안 헤더를 Worker 응답에 직접 적용합니다.

## 보안 정책

- CSP로 같은 출처의 스크립트·스타일·이미지만 허용하며 외부 데이터 통신, 객체 삽입, 폼 전송, 다른 페이지의 프레임 삽입을 금지합니다.
- 프레임 삽입 차단, MIME 추측 차단, 리퍼러 전송 제한, 브라우저 카메라·마이크·위치·결제 권한 제한을 응답 헤더로 적용합니다.
- HTTP는 HTTPS로 이동하며 HSTS에는 `includeSubDomains`를 사용하지 않습니다.
- 명시된 공개 파일 경로만 제공합니다. 다른 경로는 내용을 반사하지 않는 404 응답이고 GET·HEAD 이외의 메서드는 405입니다.
- 파일시스템·데이터베이스·사용자 입력 저장·외부 네트워크 요청을 사용하지 않습니다. 인증키·런타임 비밀값을 배포하지 않습니다.
- 서비스는 HTTPS 링크로 열고 외부 링크에는 `noopener noreferrer`를 적용합니다. 메인페이지에서 개인 API를 호출하거나 인증 토큰을 전달하지 않습니다.

배포 후 `hoseop.dev`와 Sites 기본 주소의 실제 헤더·상태 코드·브라우저 동작을 검사합니다. 메인페이지 공개와 개인 서비스의 인증은 별도로 관리합니다.

## 저장소와 배포

GitHub `origin`은 `git@github-hoseop:seopyi/hoseop-home.git`입니다. Sites 소스 저장소와 같은 커밋을 동기화한 뒤 공식 빌드·검증·패키징 흐름으로 배포합니다.

## 개인 서비스 운영

`my.hoseop.dev`와 `study.hoseop.dev`는 Cloudflare Access의 별도 `Hoseop Personal Sites` 앱으로 보호합니다. 기존 소유자 이메일 허용 정책만 연결하며 Everyone·Bypass·새 서비스 토큰을 추가하지 않습니다. 인증 쿠키에는 HttpOnly, Binding Cookie, SameSite=Lax를 사용합니다.

기존 `aria-home` 터널에 각 호스트를 등록합니다. origin은 각각 `http://127.0.0.1:3000`, `http://127.0.0.1:2010`이며, 두 경로 모두 Protect with Access가 켜져 있고 해당 앱의 AUD만 검증합니다. ARIA 기존 경로·앱·iPhone 정책은 유지합니다. DB·분석 서버·Docker 소켓은 터널 대상에 넣지 않습니다.

Flow Study의 로컬 `.env`는 `COMPOSE_FILE=compose.yaml:data/compose.domain.yaml`을 선택합니다. 무시되는 이 override는 study와 analysis 두 서비스에 `FLOW_REPOSITORY_ALLOWED_HOSTS=study.hoseop.dev`만 전달합니다. 원본 Compose의 loopback 포트·읽기 전용 마운트·권한 제한과 API의 Origin·변경 토큰 검사를 유지합니다. Git에 개인 설정·데이터를 올리지 않습니다.

시작·확인: 각 프로젝트에서 `docker compose up -d --no-build --wait`, Flow Study 상태 수집기는 기존 `node scripts/runtime.mjs --start`를 사용합니다. 외부 접속에는 맥, Docker, 기존 cloudflared 프로세스가 켜져 있어야 합니다. 개인 학습 기록은 해당 브라우저에 저장하며 자동 동기화는 추가하지 않습니다. localhost와 새 HTTPS 도메인은 다른 저장소이므로 기존 기록은 필요할 때 앱의 내보내기·가져오기로 옮깁니다.

보안 확인은 인증 없는 `/`, API, `/.env` 요청의 Access 로그인 이동, 로그인 브라우저의 화면·API 성공, Flow API의 허용하지 않은 Host·교차 Origin·변경 토큰 없는 POST 차단으로 수행합니다. 실제 거래나 학습 자료 생성은 검증 과정에서 실행하지 않습니다.
