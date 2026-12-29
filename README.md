# Codyssey_1-1

Codyssey 본과정 미션 1-1 · 나를 소개하는 웹페이지 처음부터 만들기

Jekt-o의 반응형 포트폴리오입니다. HTML, CSS, JavaScript를 사용해 소개, 기술, 프로젝트, 문의를 한 페이지에 구성했습니다.

- 배포 페이지 [GitHub Pages](https://jekt-o.github.io/Codyssey_1-1/)
- 소스 저장소 [Jekt-o/Codyssey_1-1](https://github.com/Jekt-o/Codyssey_1-1)

## 로컬에서 실행하기

1. 저장소를 복제하고 VS Code에서 폴더를 엽니다.
2. VS Code 확장 **Live Server**(`ritwickdey.LiveServer`)를 설치합니다.
3. `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다.

## 구현 내용

| 기능 | 구현 |
| --- | --- |
| HTML | 헤더, 내비게이션, 본문, 섹션, 카드, 푸터에 시맨틱 요소를 사용했습니다. |
| CSS | 모바일 기본 스타일을 768px과 1024px에서 확장합니다. 내비게이션에는 Flexbox, 프로젝트 목록에는 Grid를 사용합니다. |
| 테마 | 저장된 사용자 선택을 우선합니다. 직접 선택하기 전에는 시스템 테마와 그 변경을 따릅니다. 버튼을 누르면 `classList.toggle()`로 `dark-mode` 클래스를 전환하고, 같은 `light` 또는 `dark` 값을 `data-theme`과 `localStorage`에 반영합니다. |
| 스크롤 | 앵커 링크로 부드럽게 이동합니다. 60px부터 헤더 배경이 바뀌고 300px부터 맨 위로 버튼이 나타납니다. `IntersectionObserver`로 요소의 20% 이상이 보일 때 등장 효과를 적용합니다. 모션 감소 설정을 지원합니다. |
| GitHub API | `/users/Jekt-o/repos`를 `fetch`와 `async/await`로 호출합니다. 로딩, 카드 목록, 빈 목록, 재시도 가능한 오류 화면을 표시합니다. 인증 없는 API에서 403 등 HTTP 오류를 수신하면 오류 화면이 나타납니다. |
| 문의 폼 | 이름, 이메일, 메시지의 필수값과 이메일 형식을 확인합니다. 입력란 옆에 오류를 표시하고, 유효한 입력은 확인 메시지를 표시합니다. 문의 폼은 브라우저에서 유효성 검사를 시연합니다. |

## 구현 방식과 선택 이유

### 파일 구성

`index.html`이 화면 구조를 정의하고 `styles.css`와 `css/style.css`를 불러옵니다. `styles.css`에는 색상, 글꼴, 기본 간격과 테마 변수, `css/style.css`에는 레이아웃과 요소별 스타일이 있습니다. `app.js`는 사용자 이벤트와 상태를 처리하며, `js/project-card.js`는 저장소 데이터를 카드로 변환합니다.

### Flexbox와 Grid

넓은 화면의 내비게이션은 로고와 메뉴를 가로 주축을 따라 한 줄에 정렬하면 되므로 Flexbox를 사용했습니다. 프로젝트 카드는 여러 행과 열에 맞춰 배치해야 하므로 Grid를 사용했습니다. `auto-fit`과 `minmax()`로 카드의 최소 폭을 확보하고, 공간이 넓어지면 들어갈 수 있는 열 수를 자동으로 늘립니다.

### 모바일 퍼스트

작은 화면에서 한 열로 콘텐츠를 읽고 메뉴와 폼을 이용할 수 있도록 기본 스타일을 정했습니다. 모든 화면이 이 기본 규칙을 공유하므로, 넓은 화면에서는 공간을 활용하는 배치 규칙만 추가하면 됩니다.

- 768px부터는 햄버거 메뉴를 가로 내비게이션으로 전환하고, 소개와 문의 영역을 두 열로 배치합니다.
- 1024px부터는 페이지 여백과 섹션 사이 간격을 늘려 넓은 화면에서 콘텐츠를 읽기 쉽게 배치합니다.

### 이벤트 리스너와 프로젝트 상태

`addEventListener()`로 이벤트와 처리 함수를 JavaScript에 모아 HTML에서는 화면 구조를 읽기 쉽게 유지했습니다. 리스너는 초기화할 때 한 번 등록합니다. 재시도 버튼의 클릭은 상위 요소에 위임해, 오류 화면을 다시 그려 버튼이 교체된 뒤에도 같은 리스너가 처리합니다. 이렇게 화면을 갱신할 때 리스너를 중복 등록하는 일을 피할 수 있습니다.

`projectState`는 현재 상태인 `status`와 화면에 표시할 저장소 목록인 `repositories`를 한곳에 둡니다. `loadProjects()`가 요청 직전에 로딩 상태를 기록하고, 응답을 받으면 보관된 저장소를 걸러 낸 결과로 성공 또는 빈 목록 상태를 기록합니다. 요청에 실패하면 오류 상태를 기록합니다. 상태가 바뀌는 시점에 `renderProjects()`를 호출하면 같은 상태를 기준으로 프로젝트 목록과 접근성 안내를 함께 갱신할 수 있습니다. 이미 로딩 중인 경우에는 추가 요청을 건너뜁니다.

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](screenshots/desktop.jpg) | ![모바일 화면](screenshots/mobile.jpg) | ![다크 모드 화면](screenshots/dark.jpg) |

| 로딩 상태 | 오류 상태 |
| --- | --- |
| GitHub 응답을 기다리는 중 | GitHub API 요청 실패 후 재시도 가능 |
| ![‘프로젝트를 불러오는 중…’ 안내가 표시된 화면](screenshots/projects-loading.jpg) | ![‘프로젝트를 불러올 수 없습니다.’ 안내와 다시 시도 버튼이 표시된 화면](screenshots/projects-error.jpg) |

첫 화면의 작업 공간 이미지는 ImageGen으로 제작했습니다. 소개의 프로필 이미지는 공개 GitHub 아바타를 사용했습니다.

## 과제 목표와 구현 설명

### 1. 시맨틱 태그

페이지의 각 영역이 어떤 역할을 하는지 드러내기 위해 시맨틱 태그를 사용했습니다. 메뉴는 `<nav>`, 본문은 `<main>`, 소개와 프로젝트처럼 주제가 다른 영역은 `<section>`으로 만들었습니다. 이렇게 하면 코드를 읽는 사람과 스크린 리더 사용자 모두 페이지 구조를 파악하기 쉽습니다.

### 2. Flexbox와 Grid

로고와 메뉴는 가로 한 줄로 정렬하면 되기 때문에 Flexbox를 사용했습니다. 프로젝트 목록은 카드의 행과 열을 함께 배치해야 해서 Grid를 사용했습니다. `auto-fit`과 `minmax()`를 적용해 화면 너비에 따라 카드 열 수가 달라지도록 했습니다.

### 3. DOM 선택과 이벤트 연결

버튼과 클릭 동작을 자바스크립트에서 관리하기 위해 `querySelector('#menu-toggle')`로 햄버거 버튼을 찾고, `addEventListener`로 클릭 이벤트를 연결했습니다. 버튼을 누르면 메뉴의 `active` 클래스가 바뀌면서 화면에서 메뉴가 열리거나 닫힙니다.

#### DOM과 햄버거 메뉴

DOM(Document Object Model, 문서 객체 모델)은 브라우저가 HTML을 읽어서 만든 문서 구조입니다. 메뉴 안에 링크가 들어 있는 것처럼 요소들이 부모·자식 관계로 연결됩니다. 자바스크립트는 `document`를 통해 이 구조에서 원하는 요소를 찾고 바꿀 수 있습니다.

```js
const siteNav = document.querySelector('#site-nav');
const menuToggle = document.querySelector('#menu-toggle');

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('active');
  renderMenu(isOpen);
});
```

1. **DOM 요소 선택** — `querySelector()`로 메뉴와 햄버거 버튼을 찾습니다.
2. **이벤트 연결** — `addEventListener()`로 버튼을 눌렀을 때 실행할 동작을 연결합니다.
3. **DOM 조작** — `classList.toggle()`로 메뉴에 `active` 클래스를 붙이거나 뗍니다. CSS가 그 클래스에 맞춰 메뉴를 보여주거나 숨기고, `renderMenu()`는 버튼의 `aria-expanded`를 갱신해 메뉴가 열렸는지 알립니다.

### 4. 화살표 함수, 구조분해 할당, map과 filter

필터 조건을 짧게 표현하기 위해 화살표 함수를 썼고, 구조분해 할당으로 저장소 객체에서 `archived`나 `name`처럼 필요한 속성을 바로 꺼냈습니다. `filter()`로 보관된 저장소를 제외한 뒤 `map()`으로 남은 저장소마다 카드를 하나씩 만들었습니다. 이렇게 하면 표시할 대상을 고르는 단계와 카드를 만드는 단계가 코드에서 분명하게 드러납니다.

#### 구조분해 할당

구조분해 할당은 객체나 배열에서 필요한 값을 꺼내 변수에 담는 문법입니다.

```js
const repository = { name: 'Codyssey_1-1', language: 'JavaScript' };
const { name, language } = repository;
```

`name`에는 `'Codyssey_1-1'`, `language`에는 `'JavaScript'`가 들어갑니다. 이렇게 꺼내면 `repository.name`과 `repository.language`처럼 객체 이름을 매번 반복해서 적을 필요가 줄어듭니다.

#### 배열 메서드 `filter()`와 `map()`

포트폴리오에서는 GitHub API에서 받은 저장소 배열을 `filter()`로 선별한 뒤, `map()`으로 화면에 보여줄 카드로 변환합니다.

```js
const repositories = data.filter(({ archived }) => !archived);
const cards = repositories.map((repository) => renderProjectCard(repository, githubUsername));
```

- `filter()`는 조건을 만족하는 항목만 새 배열에 담습니다. `{ archived }`로 각 저장소의 보관 여부를 꺼내고, `!archived`가 참인 저장소만 남깁니다.
- `map()`은 각 항목을 함수로 변환해 그 결과를 새 배열에 담습니다. 여기서는 `renderProjectCard()`가 남은 저장소마다 카드 HTML을 하나씩 만듭니다.

### 5. GitHub API와 비동기 처리

실제 공개 저장소를 보여주기 위해 `fetch`로 GitHub API를 호출했습니다. `async/await`를 쓰면 응답을 기다리고 처리하는 순서를 코드에서 따라가기 쉽습니다. 사용자가 진행 상황을 알 수 있도록 기다리는 동안에는 로딩 안내를, 응답에 따라 카드 목록이나 빈 목록 안내를, 실패하면 오류 메시지와 다시 시도 버튼을 표시했습니다.

| 문법 | 역할 |
| --- | --- |
| `async` | 함수를 비동기 함수로 선언해. 함수 안에서 `await`를 사용할 수 있고, 함수를 호출하면 결과를 담을 **Promise**를 반환해. |
| `await` | Promise의 결과를 기다렸다가 그 값을 꺼내. 기다리는 동안에는 해당 함수의 다음 줄 실행이 잠시 멈추고, 페이지의 스크롤이나 버튼 클릭은 계속 동작해. |

### 6. 이벤트 → 상태 변경 → 화면 업데이트

선택한 테마와 화면 색이 일치하도록 상태를 먼저 바꾸고 화면에 반영했습니다. 다크 모드 버튼을 누르면 `selectedTheme`이 바뀌고, `renderTheme()`이 `dark-mode` 클래스와 `data-theme` 값을 갱신해서 CSS 색상이 달라집니다. 이처럼 사용자 행동이 상태를 바꾸고 화면이 그 상태를 반영한다는 흐름은 React의 렌더링을 이해하는 기초가 됩니다.

## 보너스 과제

### 시스템 다크 모드 감지

처음 방문한 사용자에게 평소 쓰는 화면 모드를 보여주기 위해 시스템 다크 모드 감지를 구현했습니다. `matchMedia('(prefers-color-scheme: dark)')`로 시스템 설정을 확인하고, 저장된 테마가 없으면 시스템에 맞는 모드를 적용합니다. 이때 페이지를 보는 중에 시스템 테마를 바꿔도 화면에 바로 반영됩니다. 테마 버튼으로 직접 모드를 고르면 그 선택을 `localStorage`에 저장해 다음 방문에도 우선 적용합니다.
