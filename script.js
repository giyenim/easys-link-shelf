// 책 데이터 (출판유통통합전산망 목록 순서 = 출간일 최신순)
// - title = 책 제목이자 이미지 폴더 이름 (book/<title>/)
//   폴더 안: 앞.jpg(앞표지), 뒤.jpg(뒤표지), 책등.jpg(세로 원본), 책등-가로.jpg(목록용, 반시계 90° 회전)
// - w·h·t = 판형 가로·세로·두께(mm), YES24 품목정보 기준 (2026-12-07 확인). 상세 화면에만 표시
//   (목록 책등 두께는 이 값이 아니라 책등 이미지 비율로 정해짐)
// - front = 앞표지 파일 이름이 앞.jpg가 아닐 때만 지정
// - spineLength = 책등을 257mm로 늘이지 않고 실제 길이(mm)로 둘 때만 지정 (박스 오른쪽에 붙음)
const BOOKS = [
  { title: "된다! AI 만능 엑셀", author: "최재석 지음", w: 188, h: 257, t: 14 },
  { title: "된다! 피그마+AI 디자인 10분 레시피(개정판)", author: "하이서, 김대일, 김시원, 최유빈 지음", w: 188, h: 257, t: 20 },
  { title: "된다! AI 법률 상담", author: "권희성 지음", w: 188, h: 257, t: 15 },
  { title: "된다! 교사를 위한 AI 에듀테크 활용 백과", author: "권의선, 김권수, 배상우, 윤정민, 임석신, 임종택, 황수빈 지음", w: 188, h: 257, t: 17 },
  { title: "된다! 하루 만에 끝내는 클로드 활용법", author: "노창범 지음", w: 188, h: 257, t: 20, front: "앞.png" },
  { title: "된다! 하루 만에 만드는 AI 영상 & 음악", author: "윤석관 지음", w: 188, h: 257, t: 14 },
  { title: "Do it! 바이브 코딩 + 클로드 코드", author: "고경희 지음", w: 188, h: 257, t: 30 },
  { title: "된다! 7일 실무 엑셀 [전면 개정판]", author: "한정희 지음", w: 188, h: 257, t: 30 },
  { title: "된다! 하루 만에 끝내는 제미나이 활용법 [전면 개정판]", author: "권서림 지음", w: 188, h: 257, t: 20 },
  { title: "된다! 하루 만에 끝내는 나노 바나나 AI 이미지 만들기", author: "김세은 지음", w: 188, h: 257, t: 11 },
  { title: "Do it! 쉽게 배우는 머신러닝 + 딥러닝", author: "이홍재 지음, 김성륜 감수", w: 188, h: 257, t: 20 },
  { title: "된다! 교사를 위한 에듀테크 바이브 코딩 수업 활용법", author: "최우현 지음", w: 188, h: 257, t: 15 },
  { title: "Do it! 바이브 코딩 + 커서 AI", author: "허주희 지음", w: 188, h: 257, t: 15 },
  { title: "Do it! AI 시대에 살아남는 프런트엔드 면접의 기술", author: "정희 지음", w: 170, h: 240, t: 35, spineLength: 240 },
  { title: "Do it! 오토캐드 2027 + AI", author: "박한울 지음", w: 188, h: 257, t: 25 },
  { title: "Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문", author: "박매일 지음", w: 188, h: 257, t: 20 },
  { title: "된다! 스레드 활용법", author: "거북이걸음 지음", w: 188, h: 257, t: 15 },
  { title: "Do it! 유니티 6로 게임 제작 & 출시하기", author: "고정운 지음", w: 188, h: 257, t: 21 },
  { title: "된다! 하루 만에 준비하는 캔바 AI 수업 활용법 with 2022 개정 교육과정", author: "정인걸, 김경수 지음", w: 188, h: 257, t: 13 },
  { title: "Do it! 바이브 코딩 + 안티그래비티", author: "조준수 지음", w: 188, h: 257, t: 13 },
  { title: "된다! 캡컷 영상 편집", author: "지민이 지음", w: 188, h: 257, t: 16 },
  { title: "된다! AI 디자인 2026", author: "김희재 지음", w: 188, h: 257, t: 16 },
  { title: "된다! 포토샵 디자인", author: "강아윤 지음", w: 188, h: 257, t: 22 },
  { title: "된다! 제미나이, 클로드, 챗GPT AI 챗봇 만들기", author: "이재윤, 정해준 지음", w: 188, h: 257, t: 12 },
  { title: "Do it! 깡샘의 안드로이드 앱 프로그래밍 with 코틀린 ─ 개정 5판", author: "강성윤 지음", w: 188, h: 257, t: 30 },
  { title: "된다! 링크드인 활용법", author: "변재일 지음", w: 188, h: 257, t: 20 },
  { title: "된다! AI 상위 노출", author: "이중대 지음", w: 152, h: 210, t: 15, spineLength: 210 },
  { title: "된다! 조회수 터지는 인스타그램 릴스 만들기", author: "최지영 지음", w: 188, h: 257, t: 13 },
];

// 책 폴더 안 파일 경로 (제목에 공백·특수문자가 있어서 URL로 인코딩)
const bookFile = (book, name) => encodeURI(`book/${book.title}/${name}`);

const SPINE_LENGTH_MM = 257; // 책등 기준 길이(mm) = li 너비 (index.html에서 257mm × 1.8px로 고정)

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

  for (const book of BOOKS) {
    const item = template.content.cloneNode(true);
    const li = item.querySelector("li");
    li.title = book.title;

    const img = item.querySelector("img");
    img.loading = "lazy"; // 화면에 보일 때 불러오기 (src보다 먼저 지정)
    img.src = bookFile(book, "책등-가로.jpg");
    img.alt = book.title;
    // 짧은 책은 실제 길이 비율만큼만 (예: 210mm → 257mm의 82%), 오른쪽에 붙음
    if (book.spineLength) img.style.width = `${(book.spineLength / SPINE_LENGTH_MM) * 100}%`;

    // 클릭하면 선택된 책으로 표시(aria-current)하고 오른쪽에 내용 표시
    li.addEventListener("click", () => {
      list.querySelector('[aria-current="true"]')?.removeAttribute("aria-current");
      li.setAttribute("aria-current", "true");
      showDetail(book);
    });

    list.append(item);
  }
});
