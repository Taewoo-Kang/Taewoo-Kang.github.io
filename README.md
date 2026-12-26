# 공학과 개발 사이

개인 GitHub 블로그 [https://taewoo-kang.github.io](https://taewoo-kang.github.io) 입니다. 피지컬 AI와 에이전틱 시스템의 공개 연구를 읽고, 직접 돌려보며 검증하는 엔지니어의 기록입니다.

이 저장소는 예전의 Jekyll · Minimal Mistakes 테마를 걷어 내고, 확정된 **v3.1 디자인 시안**을 기준으로 만든 커스텀 정적 사이트입니다. 빌드 단계 없이 HTML, CSS, JavaScript만으로 동작하며 GitHub Pages가 `master` 브랜치 루트를 그대로 배포합니다.

## 소개

- 제목: 공학과 개발 사이 / Between Engineering & Development
- 기본 테마: 미드나잇 다크. 라이트 모드는 토글로 전환하고 `localStorage`에 유지합니다.
- 언어: `/ko`, `/en` 경로와 내비게이션의 KO/EN 토글을 함께 지원합니다.
- 글 목록은 비대칭 벤토 카드로 보여 주고, 글을 누르면 슬라이드오버 리더가 열립니다.
- 히어로와 글 상세에는 드래그 가능한 지식 그래프가 있습니다.
- 이 블로그의 모든 글은 개인적인 학습과 경험의 기록이며, 소속 회사의 공식 입장과 무관합니다.

## 구조

```
.
├── index.html              # / 접속 시 저장된 언어 또는 /ko/ 로 이동
├── 404.html                # GitHub Pages 404에서 /ko 또는 /en 으로 복귀
├── .nojekyll               # GitHub Pages가 Jekyll 빌드를 건너뛰게 함
├── ko/index.html           # 한국어 홈
├── ko/physical-ai/         # 한국어 Physical AI
├── ko/agentic-systems/     # 한국어 Agentic Systems
├── ko/about/               # 한국어 About
├── en/index.html           # 영어 홈
├── en/physical-ai/         # 영어 Physical AI
├── en/agentic-systems/     # 영어 Agentic Systems
├── en/about/               # 영어 About
├── assets/css/blog.css     # v3.1 디자인 토큰과 레이아웃
├── assets/js/data.js       # 글, 그래프, 번역 문자열
└── assets/js/blog.js       # 테마, 언어, 그래프, 리더, 커맨드 팔레트
```

주요 화면은 독립 페이지로 나뉩니다.

- 홈 `/ko/`, `/en/`: 히어로, 개념 지식 그래프, 기록 빈 상태
- Physical AI: `/ko/physical-ai/`, `/en/physical-ai/`
- Agentic Systems: `/ko/agentic-systems/`, `/en/agentic-systems/`
- About: `/ko/about/`, `/en/about/` — 소개, 경력, 학력, 논문, 연락 링크, 면책 고지
- Graph: 상단 내비게이션에서 전체 화면 지식 그래프를 엽니다
- 글 상세: 슬라이드오버 리더, 수식 툴팁, 로컬 그래프

## 로컬 실행

별도 패키지 설치나 정적 사이트 제너레이터가 필요 없습니다. 저장소 루트에서 아무 정적 서버나 띄우면 됩니다.

```bash
python3 -m http.server 4173
```

브라우저에서 아래 주소를 엽니다.

- 한국어: [http://localhost:4173/ko/](http://localhost:4173/ko/)
- 영어: [http://localhost:4173/en/](http://localhost:4173/en/)
- 루트: [http://localhost:4173/](http://localhost:4173/) (`/ko/` 또는 이전에 고른 언어로 이동)

파일을 직접 열면(`/ko/index.html`) 절대 경로 `/assets/...` 때문에 스타일과 스크립트가 빠질 수 있으니, 반드시 HTTP 서버로 확인하세요.

## 글 작성

글 데이터는 `assets/js/data.js`의 `POSTS` 배열에 있습니다. 현재는 공개된 글이 없어 빈 배열이며, 홈과 카테고리 화면에는 `첫 기록을 준비 중입니다.`가 표시됩니다. 새 글을 추가할 때는 아래 필드를 맞춥니다.

1. `id`: 그래프와 리더에서 쓰는 고유 값
2. `area`: 벤토 위치. 현재 레이아웃은 `a`, `b`, `feat`, `d`, `e`를 사용합니다
3. `cat`: `physical` 또는 `agents`
4. `featured`: 피처드 카드에만 `true`. 수식 미리보기는 이 카드에만 붙습니다
5. `ko` / `en`: `title`, `excerpt`, `body`
6. `tags.ko` / `tags.en`
7. `links`: 로컬 그래프에 이을 다른 글 또는 개념 id

그래프에 새 개념을 넣으려면 같은 파일의 `CONCEPTS`, `SHORT`, `EDGES`를 함께 수정합니다. 배경 노드 이름은 시안과 같이 `Systems`를 유지합니다.

글을 공개 상태로 바꿀 때는 `blog.js`의 상태 필(`예정` / `Planned`) 표시도 함께 조정하면 됩니다.

수식은 원시 LaTeX를 그대로 노출하지 않고, 피처드 카드와 리더에서 렌더된 기호와 툴팁으로 보여 줍니다.

## 배포

GitHub Pages 설정은 이전과 같습니다.

- 저장소: `Taewoo-Kang/Taewoo-Kang.github.io`
- 소스: `master` 브랜치, 루트(`/`)
- 공개 주소: [https://taewoo-kang.github.io](https://taewoo-kang.github.io)

`.nojekyll`이 있으므로 Pages는 Jekyll을 실행하지 않고 정적 파일을 그대로 서비스합니다. `master`에 반영되면 `/`, `/ko/`, `/en/`과 하위 페이지가 배포됩니다.

## 라이선스

사이트 코드는 MIT 라이선스를 따릅니다. 글과 About 본문은 개인 기록입니다.
