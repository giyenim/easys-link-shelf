// 책 데이터(BOOKS)는 books.js에 있음 (index.html에서 이 파일보다 먼저 불러옴)

// 책 폴더 안 파일 경로 (제목에 공백·특수문자가 있어서 URL로 인코딩)
const bookFile = (book, name) => encodeURI(`book/${book.title}/${name}`);

const SPINE_LENGTH_MM = 257; // 책등 기준 길이(mm) = li 너비 (index.html에서 257mm × 2px로 고정)
const MULTILINE_AUTHORS = 4; // 저자가 이 수 이상이면 책등에 두 줄로 씀 (index.html .multi-line)

document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("book-list");
  const template = document.getElementById("book-item");

  // 책 상세: books.js의 links(접고 펴는 항목)와 책 폴더의 입체.png로 채움, book이 없으면 숨김
  const detail = document.getElementById("book-detail");
  const detailLinks = document.getElementById("book-links");
  const detailImage = document.getElementById("book-image");
  const linkTemplate = document.getElementById("link-item");
  function showDetail(book) {
    detail.hidden = !book;
    if (!book) return;
    detailLinks.replaceChildren(
      ...(book.links ?? []).map((link) => {
        const item = linkTemplate.content.cloneNode(true);
        item.querySelector(".link-title").textContent = link.title;
        const body = item.querySelector(".link-body");
        body.innerHTML = link.body;
        // 본문 링크는 모두 새 탭으로
        for (const a of body.querySelectorAll("a[href]")) {
          a.target = "_blank";
          a.rel = "noopener";
        }
        return item;
      }),
    );
    // 새 이미지가 다 불러와질 때까지 이전 책 이미지가 남아 보이지 않게 비워 둠 (자리 크기는 index.html에서 고정)
    detailImage.removeAttribute("src");
    detailImage.src = bookFile(book, "입체.png");
    detailImage.alt = `${book.title} 입체 표지`;
  }

  // 상세 자리: 데스크톱은 오른쪽 칸(원래 자리), 모바일(1240px 미만)은 고른 책 바로 아래 목록 칸(li)
  const desktop = matchMedia("(min-width: 77.5rem)"); // Tailwind desk(1240px)와 같은 기준
  const detailHome = detail.parentElement;
  const detailSlot = document.createElement("li");
  let selected = null; // 고른 책 { book, li }, 없으면 null

  function placeDetail() {
    if (selected && !desktop.matches) {
      detailSlot.append(detail);
      selected.li.after(detailSlot);
    } else {
      detailHome.append(detail);
      detailSlot.remove();
    }
  }

  // 책 고르기: 선택 표시(aria-current) + 상세 채우고 자리 잡기, book이 null이면 선택 풀기
  function select(book, li) {
    selected?.li.removeAttribute("aria-current");
    selected = book ? { book, li } : null;
    li?.setAttribute("aria-current", "true");
    showDetail(book);
    placeDetail();
  }

  const items = []; // [book, li] — 시리즈·검색 필터용

  for (const book of BOOKS) {
    const item = template.content.cloneNode(true);
    const li = item.querySelector("li");
    li.title = book.title;

    const img = item.querySelector("img");
    const spine = item.querySelector("div");
    // 짧은 책은 실제 길이 비율만큼만 (예: 210mm → 257mm의 82%), 오른쪽에 붙음
    const lengthRatio = Math.min(book.h / SPINE_LENGTH_MM, 1);
    if (lengthRatio < 1) spine.style.width = `${lengthRatio * 100}%`;
    // 책등 높이 --spine-height = 데스크톱에서의 높이 (모바일에서도 이 높이로 고정, index.html h-(--spine-height))
    //   불러오기 전엔 두께 t로 어림(1mm = 2px), 불러온 뒤엔 이미지 비율로 정확히 (데스크톱 폭 × 세로 ÷ 가로)
    const desktopWidth = lengthRatio * SPINE_LENGTH_MM * 2;
    spine.style.setProperty("--spine-height", `${book.t * 2}px`);
    img.addEventListener("load", () => {
      spine.style.setProperty("--spine-height", `${(desktopWidth * img.naturalHeight) / img.naturalWidth}px`);
    });
    img.loading = "lazy"; // 화면에 보일 때 불러오기 (src보다 먼저 지정)
    img.src = bookFile(book, "책등-가로.jpg");
    img.alt = book.title;

    // 흰 책등 박스 위 글씨: 제목 (기본은 title)
    item.querySelector(".spine-title").textContent = book.spineText ?? book.title;
    // 저자: "지음" 앞까지만 이름 칸에 넣음 ("지음"은 index.html 템플릿에 따로 있어 굵기가 다름)
    //   예: "이홍재 지음, 김성륜 감수" → 이름 "이홍재" + "지음"
    const authorEnd = book.author.indexOf("지음");
    const names = (authorEnd === -1 ? book.author : book.author.slice(0, authorEnd)).split(",").map((name) => name.trim());
    const authorName = item.querySelector(".spine-author-name");
    if (names.length >= MULTILINE_AUTHORS) {
      // 저자가 많으면 두 줄로: 반씩 나누고 홀수면 앞줄이 한 명 더 (4명 → 2/2, 5명 → 3/2, 7명 → 4/3)
      const half = Math.ceil(names.length / 2);
      const lines = [names.slice(0, half).join(", "), names.slice(half).join(", ")];
      authorName.textContent = lines.join(",\n"); // 줄 끝 쉼표 + 줄바꿈 ("지음"은 마지막 줄 오른쪽에 붙음)
      item.querySelector(".spine-author").classList.add("multi-line");
    } else {
      authorName.textContent = names.join(", ");
    }
    if (authorEnd === -1) item.querySelector(".spine-author-role").remove();

    // 클릭하면 그 책을 고르고 상세 보이기, 모바일에서 고른 책을 다시 누르면 닫기
    li.addEventListener("click", () => {
      if (selected?.li === li && !desktop.matches) select(null);
      else select(book, li);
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
    // 모바일: 고른 책이 목록에서 빠지면 그 아래 상세도 닫기
    if (selected?.li.hidden && !desktop.matches) select(null);
  }

  // 화면 폭이 1240px을 넘나들면 상세를 맞는 자리로 옮김
  desktop.addEventListener("change", () => {
    applyFilter();
    placeDetail();
  });

  // 검색: 입력할 때마다 바로 거름 (제목·저자)
  search.addEventListener("input", applyFilter);

  // 시리즈 로고를 누르면 그 시리즈 책만 보이게
  for (const button of document.querySelectorAll("[data-series]")) {
    button.addEventListener("click", () => {
      // 선택된 시리즈 표시(aria-current → 오른쪽 >>>), 전체(이지스퍼블리싱)도 표시 = 첫 화면은 이지스퍼블리싱 옆 >>>
      document.querySelector('[data-series][aria-current="true"]')?.removeAttribute("aria-current");
      currentSeries = button.dataset.series; // "all"이면 전체
      button.setAttribute("aria-current", "true");
      if (currentSeries === "all") {
        // 전체 = 첫 화면: 선택된 책·검색어·상세도 풀기
        search.value = "";
        select(null);
      }
      applyFilter();
    });
  }

  // 링크도서관 로고 = 이지스퍼블리싱(전체) 로고와 같은 동작
  document.getElementById("home").addEventListener("click", () => {
    document.querySelector('[data-series="all"]').click();
  });
});
