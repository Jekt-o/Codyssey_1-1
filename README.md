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
| CSS | 모바일을 기본으로 만들고 768px과 1024px에서 레이아웃을 조정합니다. 내비게이션은 Flexbox, 프로젝트 목록은 Grid의 `auto-fit`과 `minmax()`로 배치합니다. |
| 테마 | 시스템 설정을 처음에 읽고, 사용자가 선택하면 `data-theme`을 바꾸고 `localStorage`에 저장합니다. |
| 스크롤 | 앵커 링크로 부드럽게 이동합니다. 60px부터 헤더 배경이 바뀌고 300px부터 맨 위로 버튼이 나타납니다. `IntersectionObserver`로 요소의 20% 이상이 보일 때 등장 효과를 적용합니다. 모션 감소 설정을 지원합니다. |
| GitHub API | `/users/Jekt-o/repos`를 `fetch`와 `async/await`로 호출합니다. 로딩, 카드 목록, 빈 목록, 재시도 가능한 오류 화면을 표시합니다. 인증 없는 API에서 403 등 HTTP 오류를 수신하면 오류 화면이 나타납니다. |
| 문의 폼 | 이름, 이메일, 메시지의 필수값과 이메일 형식을 확인합니다. 입력란 옆에 오류를 표시하고, 유효한 입력은 확인 메시지를 표시합니다. 문의 폼은 브라우저에서 유효성 검사를 시연합니다. |

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](screenshots/desktop.jpg) | ![모바일 화면](screenshots/mobile.jpg) | ![다크 모드 화면](screenshots/dark.jpg) |

첫 화면의 작업 공간 이미지는 ImageGen으로 제작했습니다. 소개의 프로필 이미지는 공개 GitHub 아바타를 사용했습니다.
