// 겨울 테마: 눈 내리는 효과 (이 파일 하나로 끝, 다른 파일은 건드리지 않음)
//   검색창 밑줄에 닿은 눈은 쌓이고, 검색창에 마우스를 올리면(또는 누르면) 스르륵 흘러내림
//   끄기: index.html 맨 아래 <script src="snow.js"></script> 한 줄 삭제 (완전히 없애려면 이 파일도 삭제)
//   화면 맨 위에 투명한 canvas를 덮어 그림, 클릭·스크롤은 그대로 통과
//   기기에서 '동작 줄이기'(Windows: 애니메이션 효과 끔)를 켠 사람에게는 내리지 않음
(() => {
  // 바꿔 보려면 여기만
  const COLOR = "#a5c8e4";      // 눈 색 (배경이 흰색이라 옅은 하늘색)
  const AREA_PER_FLAKE = 14000; // 눈송이 하나당 화면 넓이(px²), 작을수록 눈이 많음
  const MAX_FLAKES = 150;
  const RADIUS = [1.5, 4];      // 눈송이 반지름(px) 최소~최대
  const SPEED = [25, 70];       // 떨어지는 속도(px/초), 큰 눈송이일수록 빠름
  const SWAY = 15;              // 좌우로 흔들리는 폭(px)

  const PILE_MAX = 8;           // 검색창 밑줄에 쌓이는 최대 높이(px)
  const PILE_GROWTH = 2;        // 쌓이는 빠르기 (1 = 눈송이 크기만큼, 클수록 빨리 쌓임)
  const PILE_ALPHA = 0.45;      // 쌓인 눈의 진하기 (0 투명 ~ 1 진함)

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");

  const lerp = ([min, max], t) => min + (max - min) * t;
  let width, height;
  let flakes = [];

  function newFlake() {
    const size = Math.random(); // 0(작고 느리고 흐림) ~ 1(크고 빠르고 진함)
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: lerp(RADIUS, size),
      speed: lerp(SPEED, size),
      alpha: lerp([0.4, 0.8], size),
      phase: Math.random() * Math.PI * 2,
    };
  }

  // 화면 크기에 맞추기 (이미 내리던 눈은 유지하고 개수만 맞춤)
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = COLOR;
    const count = Math.min(MAX_FLAKES, Math.round((width * height) / AREA_PER_FLAKE));
    flakes = flakes.filter((f) => f.x <= width && f.y <= height + f.r).slice(0, count);
    while (flakes.length < count) flakes.push(newFlake());
  }

  // ── 검색창 밑줄에 쌓이는 눈 ──
  const search = document.getElementById("search");
  const bar = search.closest("label"); // 아래 테두리가 밑줄
  const COLUMN = 2; // 쌓인 눈을 가로 2px 칸으로 나눠 칸마다 높이를 기억
  let pile = [];    // 칸별 높이(px)
  let bits = [];    // 흘러내리는 눈 조각
  let shed = null;  // 흘러내리는 중이면 { x: 시작한 자리, time: 지난 시간(초) }
  let barLeft, barTop; // 밑줄 왼쪽 끝·윗면 (화면 기준, 스크롤하면 바뀌어서 매번 잼)

  function measureBar() {
    const rect = bar.getBoundingClientRect();
    barLeft = rect.left;
    barTop = rect.bottom - parseFloat(getComputedStyle(bar).borderBottomWidth);
    const columns = Math.round(rect.width / COLUMN) + 1;
    if (pile.length !== columns) pile = new Array(columns).fill(0);
  }

  // 검색창을 쓰는 중이거나 검색어가 있으면 쌓지 않음 (글자를 가리지 않게)
  const canPile = () => !shed && !search.value && !bar.matches(":hover, :focus-within");

  // 눈송이가 쌓인 눈에 닿았으면 그 자리를 높이고 true
  function land(x, prevY, y, r) {
    const center = Math.round((x - barLeft) / COLUMN);
    if (center < 0 || center >= pile.length) return false;
    const surface = barTop - pile[center];
    if (prevY > surface || y < surface) return false;
    // 눈송이 넓이만큼을 좌우로 종 모양 곡선으로 나눠 쌓음
    const spread = 12;
    const peak = (Math.PI * r * r * PILE_GROWTH) / (COLUMN * (spread + 1));
    for (let i = -spread; i <= spread; i++) {
      const c = center + i;
      if (c <= 0 || c >= pile.length - 1) continue; // 양 끝 높이는 항상 0
      const edge = Math.min(1, (Math.min(c, pile.length - 1 - c) * COLUMN) / 24);
      const round = Math.sqrt(1 - (1 - edge) ** 2); // 양 끝은 둥글게 낮아짐
      const bumps = 0.85 + 0.15 * Math.sin(c * 0.13); // 다 쌓여도 윗면이 완만하게 울퉁불퉁
      const max = PILE_MAX * bumps * round;
      const add = (peak * (1 + Math.cos((Math.PI * i) / (spread + 1)))) / 2;
      // 최대 높이에 가까울수록 천천히 쌓임 (윗면이 각지게 잘리지 않음)
      pile[c] = Math.min(max, pile[c] + add * Math.max(0, 1 - pile[c] / max));
    }
    return true;
  }

  function drawPile() {
    if (!pile.some((h) => h > 0)) return;
    const x = (i) => barLeft + i * COLUMN;
    const y = (i) => barTop - pile[i];
    const end = pile.length - 1;
    ctx.globalAlpha = PILE_ALPHA;
    ctx.beginPath();
    ctx.moveTo(x(0), barTop);
    // 칸과 칸 사이를 곡선으로 이음
    for (let i = 0; i < end; i++) {
      ctx.quadraticCurveTo(x(i), y(i), (x(i) + x(i + 1)) / 2, (y(i) + y(i + 1)) / 2);
    }
    ctx.lineTo(x(end), barTop);
    ctx.fill();
  }

  // 쌓인 눈 흘려보내기 시작: fromX(마우스 자리)부터 양옆으로 번져 감
  function startShed(fromX) {
    if (!shed && pile.some((h) => h > 0)) shed = { x: fromX, time: 0 };
  }

  // 쌓인 눈을 조금씩 낮추고, 낮아진 만큼 밑줄 아래로 눈 조각을 떨어뜨림
  function shedPile(dt) {
    if (!shed) return;
    shed.time += dt;
    pile.forEach((h, i) => {
      const x = barLeft + i * COLUMN;
      if (h === 0 || Math.abs(x - shed.x) > shed.time * 250) return; // 번지는 속도 250px/초
      const lost = Math.min(h, 9 * dt); // 낮아지는 속도 9px/초
      pile[i] = h - lost;
      if (Math.random() < lost / 5) {
        bits.push({
          x: x + lerp([-2, 2], Math.random()),
          y: barTop + 2,
          r: lerp([0.8, 1.8], Math.random()),
          vy: lerp([10, 25], Math.random()),
          phase: Math.random() * Math.PI * 2,
          life: lerp([1, 1.8], Math.random()), // 남은 시간(초)
        });
      }
    });
    if (!pile.some((h) => h > 0)) shed = null;
  }

  function drawBits(dt) {
    bits = bits.filter((b) => (b.life -= dt) > 0);
    for (const b of bits) {
      b.vy += 25 * dt; // 아주 약한 중력
      b.y += b.vy * dt;
      b.phase += 2 * dt;
      ctx.globalAlpha = Math.min(0.6, b.life * 0.6); // 떨어지면서 서서히 사라짐
      ctx.beginPath();
      ctx.arc(b.x + Math.sin(b.phase) * 3, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let last = 0;
  let frame = 0;
  function draw(now) {
    // 다른 탭에 있다 돌아와도 눈이 한꺼번에 건너뛰지 않게 최대 0.05초
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    // 창 크기뿐 아니라 스크롤바가 생기거나 사라져도 폭이 바뀌므로 매번 확인
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) resize();
    ctx.clearRect(0, 0, width, height);
    measureBar();
    const piling = canPile();
    for (const f of flakes) {
      const prevY = f.y;
      f.y += f.speed * dt;
      f.phase += dt;
      const x = f.x + Math.sin(f.phase) * SWAY;
      if (f.y > height + f.r || (piling && land(x, prevY, f.y, f.r))) {
        // 바닥이나 검색창에 닿으면 맨 위에서 다시
        f.y = -f.r;
        f.x = Math.random() * width;
        continue;
      }
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    shedPile(dt);
    drawPile();
    drawBits(dt);
    frame = requestAnimationFrame(draw);
  }

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  function update() {
    cancelAnimationFrame(frame);
    canvas.style.display = reducedMotion.matches ? "none" : "block";
    if (reducedMotion.matches) return;
    resize();
    last = performance.now();
    frame = requestAnimationFrame(draw);
  }
  bar.addEventListener("pointerenter", (e) => startShed(e.clientX));
  bar.addEventListener("focusin", () => startShed(barLeft + bar.offsetWidth / 2)); // 키보드로 들어올 때
  reducedMotion.addEventListener("change", update);
  update();
})();
