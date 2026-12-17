[포트폴리오 과제] 2023100890 신형찬

1. 기능 체크리스트
- Header — About·Skills·Projects·Contact 메뉴, 768px 이하에서 햄버거 메뉴, 다크 모드 전환
- Hero — 이름을 중심으로 네 메뉴를 연결한 마인드맵. 각 항목을 클릭하면 해당 섹션으로 이동
- Projects — 프로젝트 이미지와 영상 표시. 프로젝트 영상은 음소거 상태로 자동·반복 재생
- 직접 구현한 애니메이션
  - 마인드맵 메뉴·연결선 15° 회전 (0.85초, CSS `@keyframes`)
  - 메뉴 클릭 시 기존 화면 0.4초 페이드아웃 → 새 화면 0.6초 페이드업 (CSS `@keyframes` + JavaScript `setTimeout()`)
- 라이브러리 애니메이션
  - AOS 2.3.4 `fade-up`으로 첫 화면 마인드맵 전체 등장 (0.65초, 1회 실행)
2. 사용한 라이브러리
- AOS 2.3.4 — Hero 마인드맵의 등장 효과에 사용.

3. 참고 사이트
- MDN Web Docs — 화면 전환, CSS 효과, HTML 영상 재생에 사용한 문법 참고
- https://ninnydesign.tistory.com/59
- https://developer-talk.tistory.com/535
- https://anerim.tistory.com/16 - AOS 사용법 참고
- https://hianna.tistory.com/736 - 얇은 대각선 참고
- https://inpa.tistory.com/entry/CSS-%F0%9F%93%9A-pointer-events-%ED%81%B4%EB%A6%AD-%EC%9D%B4%EB%B2%A4%ED%8A%B8-%EB%B0%A9%EC%A7%80 - 클릭 이벤트 방지(pointer-events : none 참고)
- 학교 로고 사진 : https://www.syu.ac.kr/pg_thum/

4. 배포 주소
- https://kyujinsol.github.io/portfolio/

[AI 사용 서약]
본 과제의 코드, 디자인, 글은 생성형 AI(ChatGPT, Claude,
Gemini, Copilot 등)를 사용하지 않고 직접 작성했습니다.
참고한 자료는 아래 "참고 사이트"에 모두 적었으며,
제출한 코드에 대해 설명을 요청받으면 직접 설명할 수 있습니다.
 
학번: 2023100890
이름: 신형찬
날짜: 2026. 12. 17.
