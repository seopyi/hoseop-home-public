# hoseop-home

`https://hoseop.dev` 공개 메인페이지입니다. 개인 소개와 프로젝트 진입점을 한곳에 모읍니다.

## 프로젝트 연결

- **ARIA**: `seopyi/aira-home-ai` — 개인 AI 비서. `https://aria.hoseop.dev/web`은 기존 Cloudflare Access 로그인이 필요합니다.
- **My Website**: `seopyi/MY-Website` — 개인 관측소와 주식 매매 실험. 홈에서는 소개 창을 제공합니다.
- **Flow Study**: `seopyi/flow-study` — 코드·영어·일본어 학습 사이트. 홈에서는 학습실 소개 창을 제공합니다.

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
- 프로젝트 설명은 `textContent`로 표시하고 외부 링크에는 `noopener noreferrer`를 적용합니다.

배포 후 `hoseop.dev`와 Sites 기본 주소의 실제 헤더·상태 코드·브라우저 동작을 검사합니다. 메인페이지 공개와 개인 서비스의 인증은 별도로 관리합니다.

## 저장소와 배포

GitHub `origin`은 `git@github-hoseop:seopyi/hoseop-home.git`입니다. Sites 소스 저장소와 같은 커밋을 동기화한 뒤 공식 빌드·검증·패키징 흐름으로 배포합니다.
