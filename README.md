# hoseop-home

`hoseop.dev`의 공개 메인페이지입니다. 개인 소개와 프로젝트 진입점을 한곳에 모읍니다.

## 구성

- **ARIA**: `seopyi/aira-home-ai` — 개인 AI 비서. 웹 화면은 `https://aria.hoseop.dev/web`이며 기존 로그인 보호를 유지합니다.
- **My Website**: `seopyi/MY-Website` — 개인 관측소와 주식 매매 실험. 메인페이지에서는 프로젝트 소개를 제공합니다.
- **Flow Study**: `seopyi/flow-study` — 코드·영어·일본어 학습 사이트. 메인페이지에서는 학습실 소개를 제공합니다.

로컬 `Developer Brain` 폴더는 별도의 Obsidian 노트이며 Flow Study 웹 저장소와 구분합니다.
메인페이지는 각 프로젝트의 소스·개인 데이터를 복제하거나 비공개 API를 호출하지 않습니다.

## 실행

패키지 설치나 빌드가 필요 없는 HTML·CSS·JavaScript 사이트입니다.

```sh
python3 -m http.server 4387 --bind 127.0.0.1 --directory dist
```

`http://127.0.0.1:4387`을 열면 됩니다. `dist/`는 배포 결과물이면서 원본이므로 Git에 포함합니다.

## 파일

- `dist/index.html`: 메인페이지, 프로젝트 카드, 소개 창
- `dist/styles.css`: 반응형 레이아웃과 CSS 일러스트
- `dist/app.js`: 프로젝트 소개 창, 서울 시각
- `.openai/hosting.json`: Sites 프로젝트 ID와 정적 파일 디렉터리

## 배포

GitHub `origin`은 `git@github-hoseop:seopyi/hoseop-home.git`입니다.
호스팅은 Sites의 소스 저장소에 같은 커밋을 동기화한 뒤 정적 파일을 묶어 배포합니다.
인증 토큰과 로컬 비밀키는 저장소·배포 파일에 포함하지 않습니다.

메인페이지 공개와 개별 서비스 공개 여부는 별도로 관리합니다.

## 보안 설정

- `dist/_headers`에서 CSP, 프레임 삽입 차단, MIME 추측 차단, 리퍼러·브라우저 권한 제한, HSTS를 설정합니다.
- 스크립트·스타일·이미지는 같은 출처에서만 읽고, 페이지의 외부 데이터 통신과 폼 전송을 허용하지 않습니다. 아리아·GitHub로 이동하는 링크는 별도로 동작합니다.
- HSTS는 메인페이지 호스트에만 적용하며 `includeSubDomains`를 사용하지 않습니다.
- `404-page` 라우팅과 `dist/404.html`로 존재하지 않는 경로에 404를 반환합니다. 개인 설정 파일은 배포 디렉터리에 넣지 않습니다.
- 외부 링크에는 `noopener noreferrer`를 적용하고, 프로젝트 설명은 `textContent`로 표시합니다.

보안 설정을 바꾼 뒤에는 배포된 두 호스트(`hoseop.dev`, Sites 기본 주소)의 실제 응답 헤더와 404 상태, 브라우저 기능을 확인합니다.
