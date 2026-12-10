// 책 데이터 (출판유통통합전산망 목록 순서 = 출간일 최신순)
// - title = 책 제목이자 이미지 폴더 이름 (book/<title>/)
//   폴더 안: 앞.jpg(앞표지), 뒤.jpg(뒤표지), 책등.jpg(세로 원본), 책등-가로.jpg(목록용, 반시계 90° 회전)
// - w·h = 판형 가로·세로(mm), YES24 품목정보 기준 (2026-12-07 확인)
// - t = 두께(mm), 책등 이미지 비율로 계산 (이미지 세로 ÷ 가로 × 세로 h, 반올림)
//   상세 화면에만 표시 (목록 책등 두께는 이미지 비율로 바로 정해짐)
// - front = 앞표지 파일 이름이 앞.jpg가 아닐 때만 지정
// - spineText = 흰 책등 박스 위 글씨를 제목과 다르게 쓸 때만 지정 (기본은 title, 호버·선택 시엔 숨김)
// - series = 속한 시리즈 (index.html 로고 버튼의 data-series 값: doenda, doit, teacher), 여러 개 가능
const BOOKS = [
  { title: "된다! AI 만능 엑셀", author: "최재석 지음", w: 188, h: 257, t: 14, series: ["doenda"] },
  { title: "된다! 피그마+AI 디자인 10분 레시피", author: "하이서, 김대일, 김시원, 최유빈 지음", w: 188, h: 257, t: 20, series: ["doenda"] },
  { title: "된다! AI 법률 상담", author: "권희성 지음", w: 188, h: 257, t: 15, series: ["doenda"] },
  { title: "된다! 교사를 위한 AI 에듀테크 활용 백과", author: "권의선, 김권수, 배상우, 윤정민, 임석신, 임종택, 황수빈 지음", w: 188, h: 257, t: 17, series: ["doenda", "teacher"] },
  { title: "된다! 하루 만에 끝내는 클로드 활용법", author: "노창범 지음", w: 188, h: 257, t: 15, front: "앞.png", series: ["doenda"] },
  { title: "된다! 하루 만에 만드는 AI 영상 & 음악", author: "윤석관 지음", w: 188, h: 257, t: 13, series: ["doenda"] },
  { title: "Do it! 바이브 코딩 + 클로드 코드", author: "고경희 지음", w: 188, h: 257, t: 18, series: ["doit"] },
  { title: "된다! 7일 실무 엑셀", author: "한정희 지음", w: 188, h: 257, t: 23, series: ["doenda"] },
  { title: "된다! 하루 만에 끝내는 제미나이 활용법", author: "권서림 지음", w: 188, h: 257, t: 15, series: ["doenda"] },
  { title: "된다! 하루 만에 끝내는 나노 바나나 AI 이미지 만들기", author: "김세은 지음", w: 188, h: 257, t: 11, series: ["doenda"] },
  { title: "Do it! 쉽게 배우는 머신러닝 + 딥러닝", author: "이홍재 지음, 김성륜 감수", w: 188, h: 257, t: 19, series: ["doit"] },
  { title: "된다! 교사를 위한 에듀테크 바이브 코딩 수업 활용법", author: "최우현 지음", w: 188, h: 257, t: 15, series: ["doenda", "teacher"] },
  { title: "Do it! 바이브 코딩 + 커서 AI", author: "허주희 지음", w: 188, h: 257, t: 18, series: ["doit"] },
  { title: "Do it! AI 시대에 살아남는 프런트엔드 면접의 기술", author: "정희 지음", w: 170, h: 240, t: 25, series: ["doit"] },
  { title: "Do it! 오토캐드 2027 + AI", author: "박한울 지음", w: 188, h: 257, t: 25, series: ["doit"] },
  { title: "Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문", author: "박매일 지음", w: 188, h: 257, t: 20, series: ["doit"] },
  { title: "된다! 스레드 활용법", author: "거북이걸음 지음", w: 188, h: 257, t: 15, series: ["doenda"] },
  { title: "Do it! 유니티 6로 게임 제작 & 출시하기", author: "고정운 지음", w: 188, h: 257, t: 22, series: ["doit"] },
  { title: "된다! 하루 만에 준비하는 캔바 AI 수업 활용법", author: "정인걸, 김경수 지음", w: 188, h: 257, t: 13, series: ["doenda", "teacher"] },
  { title: "Do it! 바이브 코딩 + 안티그래비티", author: "조준수 지음", w: 188, h: 257, t: 13, series: ["doit"] },
  { title: "된다! 캡컷 영상 편집", author: "지민이 지음", w: 188, h: 257, t: 16, series: ["doenda"] },
  { title: "된다! AI 디자인 2026", author: "김희재 지음", w: 188, h: 257, t: 16, series: ["doenda"] },
  { title: "된다! 포토샵 디자인", author: "강아윤 지음", w: 188, h: 257, t: 22, series: ["doenda"] },
  { title: "된다! 제미나이, 클로드, 챗GPT AI 챗봇 만들기", author: "이재윤, 정해준 지음", w: 188, h: 257, t: 12, series: ["doenda"] },
  { title: "Do it! 깡샘의 안드로이드 앱 프로그래밍 with 코틀린", author: "강성윤 지음", w: 188, h: 257, t: 29, series: ["doit"] },
  { title: "된다! 링크드인 활용법", author: "변재일 지음", w: 188, h: 257, t: 14, series: ["doenda"] },
  { title: "된다! AI 상위 노출", author: "이중대 지음", w: 152, h: 210, t: 10, series: ["doenda"] },
  { title: "된다! 조회수 터지는 인스타그램 릴스 만들기", author: "최지영 지음", w: 188, h: 257, t: 13, series: ["doenda"] },
];

// 책 폴더 안 파일 경로 (제목에 공백·특수문자가 있어서 URL로 인코딩)
const bookFile = (book, name) => encodeURI(`book/${book.title}/${name}`);

const SPINE_LENGTH_MM = 257; // 책등 기준 길이(mm) = li 너비 (index.html에서 257mm × 2px로 고정)
const MULTILINE_AUTHORS = 4; // 저자가 이 수 이상이면 책등에 여러 줄로 씀 (글씨 2px 작게, index.html .multi-line)
const AUTHORS_PER_LINE = 3; // 여러 줄일 때 한 줄 최대 저자 수

document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("book-list");
  const template = document.getElementById("book-item");

  const detail = {
    empty: document.getElementById("detail-empty"),
    root: document.getElementById("detail"),
    cover: document.getElementById("detail-cover"),
    title: document.getElementById("detail-title"),
    author: document.getElementById("detail-author"),
    size: document.getElementById("detail-size"),
    thickness: document.getElementById("detail-thickness"),
  };

  // 오른쪽에 책 내용 표시
  function showDetail(book) {
    detail.empty.hidden = true;
    detail.root.hidden = false;
    detail.cover.src = bookFile(book, book.front ?? "앞.jpg");
    detail.cover.alt = `${book.title} 앞표지`;
    detail.title.textContent = book.title;
    detail.author.textContent = book.author;
    detail.size.textContent = `${book.w} × ${book.h}mm`;
    detail.thickness.textContent = `${book.t}mm`;
  }

  const items = []; // [book, li] — 시리즈·검색 필터용

  for (const book of BOOKS) {
    const item = template.content.cloneNode(true);
    const li = item.querySelector("li");
    li.title = book.title;

    const img = item.querySelector("img");
    img.loading = "lazy"; // 화면에 보일 때 불러오기 (src보다 먼저 지정)
    img.src = bookFile(book, "책등-가로.jpg");
    img.alt = book.title;
    // 짧은 책은 실제 길이 비율만큼만 (예: 210mm → 257mm의 82%), 오른쪽에 붙음
    if (book.h < SPINE_LENGTH_MM) item.querySelector("div").style.width = `${(book.h / SPINE_LENGTH_MM) * 100}%`;

    // 흰 책등 박스 위 글씨: 제목 (기본은 title)
    item.querySelector(".spine-title").textContent = book.spineText ?? book.title;
    // 저자: "지음" 앞까지만 이름 칸에 넣음 ("지음"은 index.html 템플릿에 따로 있어 굵기가 다름)
    //   예: "이홍재 지음, 김성륜 감수" → 이름 "이홍재" + "지음"
    const authorEnd = book.author.indexOf("지음");
    const names = (authorEnd === -1 ? book.author : book.author.slice(0, authorEnd)).split(",").map((name) => name.trim());
    const authorName = item.querySelector(".spine-author-name");
    if (names.length >= MULTILINE_AUTHORS) {
      // 저자가 많으면 여러 줄로: 한 줄 최대 3명, 앞줄부터 고르게 채움 (4명 → 2/2, 7명 → 3/3/1)
      const lineCount = Math.ceil(names.length / AUTHORS_PER_LINE);
      const perLine = Math.ceil(names.length / lineCount);
      const lines = [];
      for (let i = 0; i < names.length; i += perLine) lines.push(names.slice(i, i + perLine).join(", "));
      authorName.textContent = lines.join(",\n"); // 줄 끝 쉼표 + 줄바꿈 ("지음"은 마지막 줄 오른쪽에 붙음)
      item.querySelector(".spine-author").classList.add("multi-line");
    } else {
      authorName.textContent = names.join(", ");
    }
    if (authorEnd === -1) item.querySelector(".spine-author-role").remove();

    // 클릭하면 선택된 책으로 표시(aria-current)하고 오른쪽에 내용 표시
    li.addEventListener("click", () => {
      list.querySelector('[aria-current="true"]')?.removeAttribute("aria-current");
      li.setAttribute("aria-current", "true");
      showDetail(book);
    });

    items.push([book, li]);
    list.append(item);
  }

  // 목록 거르기: 선택된 시리즈 AND 검색어 (둘 다 맞는 책만 보임)
  const search = document.getElementById("search");
  let currentSeries = "all";
  // 대소문자·띄어쓰기 무시 (예: "doit" → "Do it!" 책들)
  const normalize = (text) => text.toLowerCase().replace(/\s+/g, "");

  function applyFilter() {
    const query = normalize(search.value);
    for (const [book, li] of items) {
      const inSeries = currentSeries === "all" || book.series.includes(currentSeries);
      const matches = !query || normalize(`${book.title} ${book.author}`).includes(query);
      li.hidden = !(inSeries && matches);
    }
  }

  // 검색: 입력할 때마다 바로 거름 (제목·저자)
  search.addEventListener("input", applyFilter);

  // 시리즈 로고를 누르면 그 시리즈 책만 보이게
  for (const button of document.querySelectorAll("[data-series]")) {
    button.addEventListener("click", () => {
      // 선택된 시리즈 표시(aria-current → 오른쪽 >>>), 전체(이지스퍼블리싱)는 시작 화면이라 표시 안 함
      document.querySelector('[data-series][aria-current="true"]')?.removeAttribute("aria-current");
      currentSeries = button.dataset.series; // "all"이면 전체
      if (currentSeries !== "all") button.setAttribute("aria-current", "true");
      else {
        // 전체 = 첫 화면: 선택된 책·검색어도 풀고 상세는 안내 문구로
        list.querySelector('[aria-current="true"]')?.removeAttribute("aria-current");
        search.value = "";
        detail.empty.hidden = false;
        detail.root.hidden = true;
      }
      applyFilter();
    });
  }
});
