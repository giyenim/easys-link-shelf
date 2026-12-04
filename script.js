// 책 데이터
// - w·h = 판형 가로·세로(mm), t = 두께(mm)
// - spine = 가로로 돌린 책등 이미지, front = 앞표지 이미지
// - accent = 책등 이미지에서 뽑은 대표 색 (박스 테두리·빗금 색)
// - author = 표지·책등에 적힌 지은이
const BOOKS = [
  {
    title: "된다! AI 법률상담",
    author: "권희성 지음",
    spine: "images/books/law-spine-h.jpg",
    front: "images/books/law-front.jpg",
    w: 188, h: 257, t: 15.1,
    accent: "#EC6E47", // 'AI' 주황
  },
  {
    title: "된다! 교사를 위한 AI 에듀테크 활용 백과",
    author: "권의선, 김권수, 배상우, 윤정민, 임석신, 임종택, 황수빈 지음",
    spine: "images/books/edutech-spine-h.jpg",
    front: "images/books/edutech-front.jpg",
    w: 188, h: 257, t: 17.0,
    accent: "#8C93C9", // 'AI' 보라빛 파랑
  },
  {
    title: "된다! 교사를 위한 에듀테크 바이브 코딩 수업 활용법",
    author: "최우현 지음",
    spine: "images/books/vibe-spine-h.jpg",
    front: "images/books/vibe-front.jpg",
    w: 188, h: 257, t: 15.0,
    accent: "#567DBE", // '바이브' 파랑
  },
];

const LIST_COUNT = 50; // 목록에 넣을 개수 (BOOKS를 순서대로 반복)
const PX_PER_MM = 1.8; // 화면 크기 = 실제 크기(mm) × 이 값
const BOX_LENGTH_MM = 257; // 박스 가로 기준 판형 길이(mm). 이보다 짧은 책은 박스 안 가운데 정렬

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
    detail.cover.src = book.front;
    detail.cover.alt = `${book.title} 앞표지`;
    detail.title.textContent = book.title;
    detail.author.textContent = book.author;
    detail.size.textContent = `${book.w} × ${book.h}mm`;
    detail.thickness.textContent = `${book.t}mm`;
  }

  for (let i = 0; i < LIST_COUNT; i++) {
    const book = BOOKS[i % BOOKS.length];
    const item = template.content.cloneNode(true);
    const button = item.querySelector("button");
    button.style.setProperty("--accent", book.accent);
    button.setAttribute("aria-label", book.title);

    const img = item.querySelector("img");
    img.loading = "lazy"; // 화면에 보일 때 불러오기 (src보다 먼저 지정)
    img.src = book.spine;
    img.alt = "";
    // 박스: 가로는 모든 책이 같음(기준 판형 길이), 세로는 두께에 따라 정해짐
    // (박스 너비 = 기준 길이 + 좌우 여백 p-3(12px×2) + 테두리(1px×2))
    button.style.width = `calc(${BOX_LENGTH_MM * PX_PER_MM}px + 1.5rem + 2px)`;
    // 책등 이미지: 실제 크기(mm)대로. 같은 판형이면 가로가 일정, 작은 책은 mx-auto로 가운데
    // (이미지 픽셀 비율의 반올림 오차는 무시하고 판형에 맞춤)
    img.style.width = `${book.h * PX_PER_MM}px`;
    img.style.height = `${book.t * PX_PER_MM}px`;

    // 클릭하면 선택 표시(빗금 유지)하고 오른쪽에 내용 표시
    button.addEventListener("click", () => {
      list.querySelector('[aria-current="true"]')?.removeAttribute("aria-current");
      button.setAttribute("aria-current", "true");
      showDetail(book);
    });

    list.append(item);
  }
});
