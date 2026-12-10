// 책 데이터 (출판유통통합전산망 목록 순서 = 출간일 최신순)
// - title = 책 제목이자 이미지 폴더 이름 (book/<title>/)
//   폴더 안: 앞.jpg(앞표지), 뒤.jpg(뒤표지), 책등.jpg(세로 원본), 책등-가로.jpg(목록용, 반시계 90° 회전)
// - w·h = 판형 가로·세로(mm), YES24 품목정보 기준 (2026-12-07 확인)
// - t = 두께(mm), 책등 이미지 비율로 계산 (이미지 세로 ÷ 가로 × 세로 h, 반올림)
//   (지금은 화면에 안 씀, 목록 책등 두께는 이미지 비율로 바로 정해짐)
// - front = 앞표지 파일 이름이 앞.jpg가 아닐 때만 지정 (지금은 화면에 안 씀)
// - spineText = 흰 책등 박스 위 글씨를 제목과 다르게 쓸 때만 지정 (기본은 title, 호버·선택 시엔 숨김)
// - series = 속한 시리즈 (index.html 로고 버튼의 data-series 값: doenda, doit, teacher), 여러 개 가능
// - image = 상세 맨 아래 책 입체 이미지 (이지스퍼블리싱 홈페이지 자료실 이미지)
// - links = 상세의 접고 펴는 항목들, 이지스퍼블리싱 자료실 기준
//   title = 항목 제목, body = 펼치면 보이는 내용 (HTML: 줄바꿈 <br>, 링크 <a href="…">)
//   링크는 script.js가 새 탭으로 열리게 함 (target 안 써도 됨)
const BOOKS = [
  {
    title: "된다! AI 만능 엑셀", author: "최재석 지음", w: 188, h: 257, t: 14, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/925/20261123110123491005S.png",
    links: [
      {
        title: "실습 파일",
        body: `
        실습 파일을 내려받거나 실습 결과물을 확인할 수 있습니다. <a href="https://drive.google.com/drive/u/0/folders/1loFTvPFFm8CJzKa1PK1_GuNTvt2Wnrgm?lfhs=2">(클릭)</a><br>
        ** 파일을 사용하는 데 불편함이 있으시다면 다음 메일로 연락 주세요 :)<br>
        esuuu729@easyspub.co.kr
        `,
      },
      {
        title: "예제 프롬프트 링크",
        body: `
        실습에 사용된 프롬프트를 복사해서 사용하고 싶다면<br>
        다음 시트에서 각 링크에 접속하세요. <a href="https://docs.google.com/spreadsheets/d/1AZh_6GuPFJv8R-g8TvDlsOEgVgG9x0f1/edit?gid=1883097617#gid=1883097617">(클릭)</a>
        `,
      },
      {
        title: "정오표",
        body: `
        내용 오류로 불편을 끼쳐드려 죄송합니다.<br>
        《된다! AI 만능 엑셀》의 정오표에서 내용을 확인해 주세요. <a href="https://docs.google.com/spreadsheets/d/1j_DNpq3UM9PnPENY4JCTOIQ8lXRg0_m92edQeU5KOPc/edit">(클릭)</a><br>
        혹 발견하셔서 다음 메일로 알려 주시면 더 좋은 책을 만드는 데 활용하겠습니다!<br>
        esuuu729@easyspub.co.kr
        `,
      },
    ],
  },
  {
    title: "된다! 피그마+AI 디자인 10분 레시피", author: "하이서, 김대일, 김시원, 최유빈 지음", w: 188, h: 257, t: 20, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/918/20261110081939320235S.png",
    links: [
      {
        title: "피그마 실습 파일",
        body: `
        다음 링크에서 해당하는 장을 클릭하면 피그마 실습 파일을 확인할 수 있습니다. 원하는 소스를 선택하고 자신의 피그마 파일에 붙여 넣으세요.<br><br>
        1장: <a href="https://bit.ly/figma_recipe_01">bit.ly/figma_recipe_01</a><br>
        2장: <a href="https://bit.ly/figma_recipe_02">bit.ly/figma_recipe_02</a><br>
        3장: <a href="https://bit.ly/figma_recipe_03">bit.ly/figma_recipe_03</a><br>
        4장: <a href="https://bit.ly/figma_recipe_04">bit.ly/figma_recipe_04</a><br>
        5장: <a href="https://bit.ly/figma_recipe_05">bit.ly/figma_recipe_05</a><br>
        보너스: <a href="https://bit.ly/figma_recipe_plus">bit.ly/figma_recipe_plus</a><br><br>
        <a href="https://docs.google.com/spreadsheets/d/1d8gbv12Z7FdiAzoqrh_QfqZD3aHEs3AskZry5gUATKY/edit?gid=0#gid=0">[장 별 실습 링크 정리 페이지]</a>
        `,
      },
      {
        title: "특별 부록 PDF",
        body: `
        분량 제한으로 책에 다 넣지 못한 내용은 &lt;보너스&gt; PDF로 준비했습니다. 10가지 실무 예제부터 피그마 MCP 등을 다룬, 이 책에만 있는 [피튜의 스페셜 노트]까지 확인해 보세요.<br><br>
        링크: <a href="https://bit.ly/figma_recipe_pdf">bit.ly/figma_recipe_pdf</a>
        `,
      },
    ],
  },
  {
    title: "된다! AI 법률 상담", author: "권희성 지음", w: 188, h: 257, t: 15, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/908/20261014155705509778S.png",
    links: [
      {
        title: "정오표",
        body: `
        <a href="https://docs.google.com/spreadsheets/d/13OUsm6bJl8UdooK15DdbdmvMd5s4uEucJxQh5qEUoLA/edit?gid=0#gid=0">[정오표 바로가기]</a><br><br>
        책에서 오탈자를 발견하면 먼저 정오표를 살펴봐 주세요.<br>
        정오표에 오탈자가 없다면 메일로 제보 부탁드립니다.<br><br>
        담당자 이메일: imsb@easyspub.co.kr<br><br>
        독자 여러분과 함께 더 좋은 책을 만들어 나가는 이지스퍼블리싱이 되겠습니다.<br>
        감사합니다 :)
        `,
      },
    ],
  },
  {
    title: "된다! 교사를 위한 AI 에듀테크 활용 백과", author: "권의선, 김권수, 배상우, 윤정민, 임석신, 임종택, 황수빈 지음", w: 188, h: 257, t: 17, series: ["doenda", "teacher"],
    image: "https://www.easyspub.co.kr/upload/BOOK/910/20261016092849056469S.png",
    links: [
      {
        title: "실습 파일",
        body: `
        노션 템플릿, 프롬프트 모음 등 책에서 다루는 실습 자료를 확인하세요.<br>
        <a href="http://joo.is/된다활용백과">[실습 파일 확인하기]</a>
        `,
      },
      {
        title: "초판 보너스! 특별 부록 PDF",
        body: `
        한글 문서 작업이 빨라지는 치트키를 확인하세요.<br>
        <a href="https://drive.google.com/file/d/1-o9fcdLox-u0-eVTI6mg8K8KZ5wVB1jo/view?usp=drive_link">[부록 PDF 확인하기]</a>
        `,
      },
      {
        title: "교사 오픈카톡방",
        body: `
        AI와 에듀테크 관련 소식과 화면 업데이트 소식을 만나 보세요.<br>
        <a href="https://open.kakao.com/o/pacxfPOi">[오픈카톡방 입장하기]</a>
        `,
      },
      {
        title: "업데이트 안내판",
        body: `
        <a href="http://joo.is/된다활용백과업데이트">[업데이트 안내판 확인하기]</a>
        `,
      },
    ],
  },
  {
    title: "된다! 하루 만에 끝내는 클로드 활용법", author: "노창범 지음", w: 188, h: 257, t: 15, front: "앞.png", series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/907/20260928163659926469S.png",
    links: [
      {
        title: "실습파일 & 정오표",
        body: `
        <b>ㆍ실습 파일 제공</b><br>
        실습을 다룰 때 필요한 파일을 내려받을 수 있습니다.<br><br>
        <b><a href="https://drive.google.com/drive/folders/1rC7ynNT1AYcK6fRzk2lvkFcY2vsuq-Af?usp=sharing">실습파일 드라이브 링크</a></b><br><br>
        <b>ㆍ프롬프트 모음집 제공</b><br><br>
        실습에 사용된 프롬프트를 확인하고 복사할 수 있습니다.<br><br>
        <b><a href="https://docs.google.com/document/d/17wrdDf3DZZ67Dp1spusKusChoqua4Ri-/edit?usp=sharing&amp;ouid=117409849879414712562&amp;rtpof=true&amp;sd=true">프롬프트 모음집 링크</a></b><br><br>
        <b>ㆍ정오표</b><br>
        내용 오류로 불편을 끼쳐드려 죄송합니다.<br>
        《된다! 하루 만에 끝내는 클로드 활용법》의 정오표에서 내용을 확인해 주세요.<br><br>
        <b><a href="https://docs.google.com/spreadsheets/d/1p6--0D6y7sr_AKPhI860ylwGvMnqqK3v/edit?usp=drive_link&amp;ouid=117409849879414712562&amp;rtpof=true&amp;sd=true">정오표 드라이브 링크</a></b><br><br>
        혹 발견하셔서 담당자의 메일로 알려 주시면 더 좋은 책을 만드는 데 활용하겠습니다!<br><br>
        담당자 메일: eunuu@easyspub.co.kr
        `,
      },
    ],
  },
  {
    title: "된다! 하루 만에 만드는 AI 영상 & 음악", author: "윤석관 지음", w: 188, h: 257, t: 13, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/906/20260918120145025556S.png",
    links: [
      {
        title: "예제 파일 및 정오표",
        body: `
        <b>ㆍ예제 파일 제공</b><br>
        실습 파일을 내려받거나 실습 결과물을 확인할 수 있습니다. <a href="https://drive.google.com/drive/folders/17dnyzd_Y4b7Z4jdLHs7kWSjxzDkpCsfA"><b>(클릭)</b></a><br>
        ** 파일을 사용하는 데 불편함이 있으시다면 다음 메일로 연락 주세요 :)<br>
        esuuu729@easyspub.co.kr<br><br>
        <b>ㆍ예제 프롬프트 링크</b><br>
        실습에 사용된 프롬프트를 복사해서 사용하고 싶다면<br>
        다음 시트에서 각 링크에 접속하세요. <a href="https://docs.google.com/spreadsheets/d/1OJxi74_74M3Ws_wwkjiru3iLSmzeYhaLXd-g5Q2GnaI/edit?usp=drive_web&amp;ouid=110075479361058268950"><b>(클릭)</b></a><br><br>
        <b>ㆍ정오표</b><br>
        내용 오류로 불편을 끼쳐드려 죄송합니다.<br>
        《된다! 하루 만에 만드는 AI 영상 &amp; 음악》의 정오표에서 내용을 확인해 주세요. <a href="https://docs.google.com/spreadsheets/d/1MFv2b_BCcGnYPGZc_NwQlViaFaMMIfwANFKbCOGz4pY/edit?gid=0#gid=0"><b>(클릭)</b></a><br>
        혹 발견하셔서 위의 메일로 알려 주시면 더 좋은 책을 만드는 데 활용하겠습니다!
        `,
      },
    ],
  },
  {
    title: "Do it! 바이브 코딩 + 클로드 코드", author: "고경희 지음", w: 188, h: 257, t: 18, series: ["doit"],
    image: "https://www.easyspub.co.kr/upload/BOOK/905/20260917112644681936S.png",
    links: [
      {
        title: "실습 파일 및 정오표",
        body: `
        <b>실습 파일</b><br>
        이 책을 실습하는 데 필요한 실습 파일을 내려받아 학습에 활용해 보세요.<br>
        ▶ 저자 깃허브 [<a href="https://github.com/funnycom/doit-claude-code">클릭</a>]<br>
        ▶ 자사 자료실 [<a href="https://drive.google.com/file/d/141-Z-uFQmmEQuROaon109yyW-37l4-FY/view?usp=drive_link">클릭</a>]<br><br>
        ------------------------------------------------------------<br>
        <b>정오표</b><br>
        책을 읽으시면서 오탈자나 수정이 필요한 내용을 발견하셨다면,<br>
        다음 먼저 정오표를 확인해 주세요.<br><br>
        ▶ 정오표 [<a href="https://docs.google.com/spreadsheets/d/1K8sHx9bopRwl1gqHHFWXB3fJaZYC30j_UlfIxVvCqPk/edit?gid=0#gid=0">클릭</a>]
        `,
      },
    ],
  },
  {
    title: "된다! 7일 실무 엑셀", author: "한정희 지음", w: 188, h: 257, t: 23, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/900/20260826170238978012S.png",
    links: [
      {
        title: "실습파일 및 정오표",
        body: `
        <b>ㆍ실습 파일 제공</b><br>
        실습을 다룰 때 필요한 파일을 내려받을 수 있습니다.<br>
        본 시트는 원본입니다. 상단<b> [파일] → [사본 만들기]</b>를 눌러 개인 드라이브로 복사하신 후 실습을 진행해 주세요!<br><br>
        <b><a href="https://drive.google.com/drive/folders/1OuK7gLDVva16CcgHagPt0LPRiReVGPVJ?usp=sharing">실습파일 드라이브 링크</a></b><br><br>
        <b>ㆍ정오표</b><br>
        내용 오류로 불편을 끼쳐드려 죄송합니다.<br>
        《된다! 7일 실무 엑셀 - 전면 개정판》의 정오표에서 내용을 확인해 주세요.<br><br>
        <b><a href="https://docs.google.com/spreadsheets/d/1Ql2seRX5c0urA2dujrRaDQzE8OqyHQYC/edit?usp=sharing&amp;ouid=117409849879414712562&amp;rtpof=true&amp;sd=true">정오표 드라이브 링크</a></b><br><br>
        혹 발견하셔서 담당자의 메일로 알려 주시면 더 좋은 책을 만드는 데 활용하겠습니다!<br><br>
        담당자 메일: eunuu@easyspub.co.kr
        `,
      },
    ],
  },
  {
    title: "된다! 하루 만에 끝내는 제미나이 활용법", author: "권서림 지음", w: 188, h: 257, t: 15, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/896/20260813173713359806S.png",
    links: [
      {
        title: "예제 파일 및 정오표",
        body: `
        <b>ㆍ예제 파일 제공</b><br>
        실습을 다룰 때 필요한 파일을 내려받을 수 있습니다.<a href="https://drive.google.com/drive/folders/1RupsL2mUPF2Zl4E81bnBbR1ER8JMxbn1"><b>(클릭)</b></a><br>
        ** 파일을 사용하는 데 불편함이 있으시다면 다음 메일로 연락 주세요 :)<br>
        esuuu729@easyspub.co.kr<br><br>
        <b>ㆍ예제 프롬프트 링크</b><br><br>
        실습에 사용된 프롬프트 전문을 확인하고 싶거나 프롬프트를 복사해서 사용하고 싶다면<br>
        다음 시트에서 각 링크에 접속하세요. <b><a href="https://docs.google.com/spreadsheets/d/1amdx1_AlFSMq_goG25YV32-F3d0qXMpo0xkv1rKwJNA/edit?gid=0#gid=0">(클릭)</a></b><br><br>
        <b>ㆍ정오표</b><br>
        내용 오류로 불편을 끼쳐드려 죄송합니다.<br>
        《된다! 하루 만에 끝내는 제미나이 활용법》의 정오표에서 내용을 확인해 주세요. <b><a href="https://docs.google.com/spreadsheets/d/1A8McGiLfO2rglgo8dHistv5p7MxKQ4ZrEjmFUdVC5zE/edit?gid=0#gid=0">(클릭)</a></b><br>
        혹 발견하셔서 위의 메일로 알려 주시면 더 좋은 책을 만드는 데 활용하겠습니다!
        `,
      },
    ],
  },
  {
    title: "된다! 하루 만에 끝내는 나노 바나나 AI 이미지 만들기", author: "김세은 지음", w: 188, h: 257, t: 11, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/895/20260806095711959256S.png",
    links: [
      {
        title: "실습 파일 안내",
        body: `
        [예제 파일]<br>
        실습에 필요한 예제 파일 다운로드(<a href="https://drive.google.com/drive/folders/17P0Fo6srAoABHU-Klo9qSMcgFxl-K3Da?usp=drive_link">링크</a>)<br><br>
        *책에서 사용한 프롬프트는<br>
        <b>실물 책 11쪽(목차, 진도표 뒷페이지)</b>에 링크로 안내되어 있습니다.
        `,
      },
    ],
  },
  {
    title: "Do it! 쉽게 배우는 머신러닝 + 딥러닝", author: "이홍재 지음, 김성륜 감수", w: 188, h: 257, t: 19, series: ["doit"],
    image: "https://www.easyspub.co.kr/upload/BOOK/901/20260819172705451178S.png",
    links: [
      {
        title: "실습 파일 및 정오표",
        body: `
        <b>실습 파일</b><br>
        이 책을 실습하는 데 필요한 노트북 파일, 실습 데이터, 되새김 문제 정답 파일을<br>
        자사 자료실 또는 저자 깃허브에서 내려받아 학습에 활용해 보세요.<br><br>
        <a href="https://www.easyspub.co.kr/103_Menu/DataList#view">▶ 자사 자료실 </a>[<a href="https://drive.google.com/drive/u/0/folders/1FM6uoVG1M1tRtYARdzBjdj9nwUjjViRT">클릭</a>]<br>
        ▶ 저자 깃허브 [<a href="https://github.com/hongjai-rhee/public">클릭</a>]<br><br>
        ※ 용량 문제로 cifar10_data.npz 파일은 자사 자료실에서만 내려받을 수 있습니다.<br>
        ------------------------------------------------------------<br>
        <b>정오표</b><br>
        책을 읽으시면서 오탈자나 수정이 필요한 내용을 발견하셨다면,<br>
        다음 먼저 정오표를 확인해 주세요.<br><br>
        ▶ 정오표 [<a href="https://docs.google.com/spreadsheets/d/1vgBGSq69qNvZrfilzbAlGsBMhrg4-7a3uMJWgZvTkuU/edit?gid=0#gid=0">클릭</a>]
        `,
      },
    ],
  },
  {
    title: "된다! 교사를 위한 에듀테크 바이브 코딩 수업 활용법", author: "최우현 지음", w: 188, h: 257, t: 15, series: ["doenda", "teacher"],
    image: "https://www.easyspub.co.kr/upload/BOOK/891/20260728145229577251S.png",
    links: [
      {
        title: "실습 파일 및 정오표",
        body: `
        [실습 파일 및 완성 프로그램 &amp; 실습 프롬프트 모음]<br><br>
        책에서 사용하는 실습 파일, 완성 프로그램, 실습 프롬프트 및 업데이트 사항은 아래 문서에서 확인하실 수 있습니다.<br><br>
        <a href="https://docs.google.com/document/d/16uBXR6xFi6LVKvbNK92K7ChLoLGTgEA7fxcyw6QmMkM/edit?tab=t.0">[실습 파일 문서]</a><br><br>
        ------<br>
        [정오표]<br><br>
        <a href="https://docs.google.com/spreadsheets/d/1ziUp_UfoXwMB3AVVpppFRlLDoP-TdJP3r576plbkBR8/edit?gid=0#gid=0">[정오표 바로가기]</a><br><br>
        책에서 오탈자를 발견하면 먼저 정오표를 살펴봐 주세요.<br>
        정오표에 오탈자가 없다면 메일로 제보 부탁드립니다.<br><br>
        담당자 이메일: imsb@easyspub.co.kr<br><br>
        독자 여러분과 함께 더 좋은 책을 만들어 나가는 이지스퍼블리싱이 되겠습니다.<br>
        감사합니다 :)
        `,
      },
    ],
  },
  {
    title: "Do it! 바이브 코딩 + 커서 AI", author: "허주희 지음", w: 188, h: 257, t: 18, series: ["doit"],
    image: "https://www.easyspub.co.kr/upload/BOOK/890/20260722104751968521S.png",
    links: [
      {
        title: "실습 파일 및 정오표",
        body: `
        <b>실습 파일</b><br>
        책에 수록된 프롬프트와 결과 코드를 제공합니다.<br>
        홈페이지 자료실 또는 저자 깃허브에서 코드를 내려받아 학습에 활용해 보세요.<br><br>
        <a href="https://www.easyspub.co.kr/103_Menu/DataList#view">▶ 자료실 링크 </a><a href="https://drive.google.com/drive/u/0/folders/1KhpLz2rg7eel4M6nt2TFrp38s5IIyQuX?lfhs=2">[클릭]</a><br>
        ▶ 저자 깃허브 링크 <a href="https://github.com/diatomicC/doit_vibe_coding_lab">[클릭]</a><br><br>
        ------------------------------------------------------------<br>
        <b>정오표</b><br>
        책을 읽다가 오탈자를 발견했거나 확인하고 싶으면<br>
        다음 정오표를 참고해 주세요.<br><br>
        ▶ 정오표 <a href="https://docs.google.com/spreadsheets/d/1mxhg2cKzjURCXQuZ2AEqYxGs4n_ohlZlvTlji_2inbA/edit?usp=drive_web&amp;ouid=103753163938602688534">[클릭]</a>
        `,
      },
    ],
  },
  {
    title: "Do it! AI 시대에 살아남는 프런트엔드 면접의 기술", author: "정희 지음", w: 170, h: 240, t: 25, series: ["doit"],
    image: "https://www.easyspub.co.kr/upload/BOOK/886/20260629093521570147S.png",
    links: [
      {
        title: "정오표 안내",
        body: `
        <b>** 정오표 **</b><br>
        책을 읽다가 오탈자를 발견했거나 확인하고 싶으면<br>
        다음 정오표를 참고해 주세요.<br><br>
        ▶ 정오표 <a href="https://docs.google.com/spreadsheets/d/1P31e4HezEEeoR3_zkDacrRHmfq9mq9qGcmPy0sUc-gM/edit?gid=0#gid=0">[클릭]</a>
        `,
      },
    ],
  },
  {
    title: "Do it! 오토캐드 2027 + AI", author: "박한울 지음", w: 188, h: 257, t: 25, series: ["doit"],
    image: "https://www.easyspub.co.kr/upload/BOOK/881/20260604091312731668S.png",
    links: [
      {
        title: "학습 자료 // 정오표",
        body: `
        <b>[예제 파일]</b><br>
        실습에 필요한 예제 파일 다운로드 (<a href="https://drive.google.com/drive/folders/1YDkWHBlXMEVxV1BRfqW-ILqgLAhL9dMF?usp=drive_link">링크</a>)<br><br>
        <b>[오토캐드 2027 신기능 소개]</b><br>
        오토캐드 2027의 신기능을 담은 특별판 PDF 다운로드 (<a href="https://drive.google.com/file/d/1dng-wfjbQPiG0ed9WdgRNBElYN4csLlg/view?usp=drive_link">링크</a>)
        `,
      },
    ],
  },
  {
    title: "Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문", author: "박매일 지음", w: 188, h: 257, t: 20, series: ["doit"],
    image: "https://www.easyspub.co.kr/upload/BOOK/883/20260611085436298656S.png",
    links: [
      {
        title: "학습 자료 및 정오표",
        body: `
        <b>실습 파일</b><br>
        책에 수록된 실습 예제 코드를 제공합니다.<br>
        홈페이지 자료실 또는 저자 깃허브에서 코드를 내려받아 학습에 활용해 보세요.<br><br>
        ▶ 자료실 링크 [<a href="https://drive.google.com/drive/folders/1DqQAp5pgEPr6vpd31f1W0A_l1x65KaIC">클릭</a>]<br>
        ▶ 저자 깃허브 링크 [<a href="https://github.com/parkmaeil/DoItSpringAI">클릭</a>]<br>
        ------------------------------------------------------------<br><br>
        <b>정오표</b><br>
        책을 읽다가 오탈자를 발견했거나 확인하고 싶으면<br>
        다음 정오표를 참고해 주세요.<br><br>
        ▶ 정오표 [<a href="https://docs.google.com/spreadsheets/d/1GgyEPoVDTwGIipMxwv17P-9MulLsb-sRgczdH0VfhrA/edit?usp=drive_web&amp;ouid=103753163938602688534">클릭</a>]<br>
        ------------------------------------------------------------<br><br>
        <b>특별 부록</b><br>
        지금까지 공부한 내용을 최종 프로젝트로 완성할 수 있도록<br>
        &lt;최종 프로젝트 — 코딩 튜터 AI 에이전트 만들기&gt; PDF를 제공합니다.<br>
        본문 내용을 한 단계 확장해 나만의 AI 서비스를 만들어 보세요!<br><br>
        ▶ 최종 프로젝트 PDF [<a href="https://drive.google.com/drive/folders/1MhHBq78y35mzalN2TsrVwidUjFdrnkrc">클릭</a>]
        `,
      },
    ],
  },
  {
    title: "된다! 스레드 활용법", author: "거북이걸음 지음", w: 188, h: 257, t: 15, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/874/20260512105850810275S.png",
    links: [
      {
        title: "정오표",
        body: `
        <a href="https://docs.google.com/spreadsheets/d/1lm-ykkZzWNReRlk6LOu_Anp6Uo2MjTgQRDsYK6t1cMI/edit?gid=0#gid=0">(정오표 바로가기)</a><br><br>
        책에서 오탈자를 발견하면 먼저 정오표를 살펴봐 주세요.<br>
        정오표에 오탈자가 없다면 메일로 제보 부탁드립니다.<br><br>
        담당자 이메일: imsb@easyspub.co.kr<br><br>
        독자 여러분과 함께 더 좋은 책을 만들어 나가는 이지스퍼블리싱이 되겠습니다.<br>
        감사합니다 :)
        `,
      },
    ],
  },
  {
    title: "Do it! 유니티 6로 게임 제작 & 출시하기", author: "고정운 지음", w: 188, h: 257, t: 22, series: ["doit"],
    image: "https://www.easyspub.co.kr/upload/BOOK/879/20260522101648200082S.png",
    links: [
      {
        title: "실습 파일 및 정오표",
        body: `
        <b>** 실습 파일 **</b><br>
        이 책을 실습하는 데 필요한 실습 파일을 제공합니다.<br>
        자료실에서 내려받아 학습에 활용해 보세요.<br><br>
        ▶ 자료실 <a href="https://drive.google.com/drive/folders/1G9K7sVric9ikIh7jCtu_wwCEeV73OfYo">[클릭]</a><br>
        ------------------------------------------------------------<br>
        <b>** 정오표 **</b><br><br>
        책을 읽다가 오탈자를 발견했거나 확인하고 싶으면<br>
        다음 정오표를 참고해 주세요.<br><br>
        ▶ 정오표 <a href="https://docs.google.com/spreadsheets/d/1i120lezwmiKL6sLK6uHn-SRFyS2sw45SVHwdoclAhTg/edit?gid=0#gid=0">[클릭]</a>
        `,
      },
    ],
  },
  {
    title: "된다! 하루 만에 준비하는 캔바 AI 수업 활용법", author: "정인걸, 김경수 지음", w: 188, h: 257, t: 13, series: ["doenda", "teacher"],
    image: "https://www.easyspub.co.kr/upload/BOOK/872/20260427133720156872S.png",
    links: [
      {
        title: "수업 지도안, 활동지 다운로드 안내",
        body: `
        책에 수록된 수업 지도안, 활동지 파일은 아래를 클릭해 다운로드하세요.<br><br>
        <a href="https://drive.google.com/drive/folders/1rIm18Im-z9DwcfyhMtoCmAdiqu2JaLWw">[수업 지도안, 활동지 내려받기(클릭)]</a>
        `,
      },
    ],
  },
  {
    title: "Do it! 바이브 코딩 + 안티그래비티", author: "조준수 지음", w: 188, h: 257, t: 13, series: ["doit"],
    image: "https://www.easyspub.co.kr/upload/BOOK/878/20260519102136759742S.png",
    links: [
      {
        title: "실습 파일 및 정오표",
        body: `
        <b>실습 파일</b><br>
        책에 수록된 프롬프트와 결과 코드를 제공합니다.<br>
        홈페이지 자료실 또는 저자 깃허브에서 코드를 내려받아 학습에 활용해 보세요.<br><br>
        <a href="https://www.easyspub.co.kr/103_Menu/DataList#view">▶ 자료실 링크 </a><a href="https://drive.google.com/file/d/1-xGiI5hvi41xOh3X7WbDbenGLhdZo5mW/view?usp=drive_link">[클릭]</a><br>
        ▶ 저자 깃허브 링크 <a href="https://github.com/rollcake86/doit_antigravity_book">[클릭]</a><br>
        ------------------------------------------------------------<br>
        <b>정오표</b><br>
        책을 읽다가 오탈자를 발견했거나 확인하고 싶으면<br>
        다음 정오표를 참고해 주세요.<br><br>
        ▶ 정오표 <a href="https://docs.google.com/spreadsheets/d/18JpemA55hiu9WyWU4rPGK4p7QxjjGJaNXlngqnnXMnY/edit?gid=0#gid=0">[클릭]</a>
        `,
      },
    ],
  },
  {
    title: "된다! 캡컷 영상 편집", author: "지민이 지음", w: 188, h: 257, t: 16, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/873/20260423091405443898S.png",
    links: [
      {
        title: "예제 파일 및 정오표",
        body: `
        <b>ㆍ예제 파일 내려받기</b><br>
        책의 실습을 따라 할 때 필요한 예제 파일을 제공합니다. <a href="https://drive.google.com/file/d/1TaU2eqPMedikkWWYE49zu3_KQme7VQHh/view?usp=sharing"><b>(클릭)</b></a><br>
        링크에 접속하신 뒤 화면 가운데 보이는 파란색 버튼 <b>[다운로드]</b>를 클릭하면 파일을 내려받을 수 있습니다.<br>
        폴더별로 내려받으려면 다음 링크로 접속하세요! <a href="https://drive.google.com/drive/u/0/folders/1AVMsOjgB1arGFQThpIgkyx65E0nrWdzy"><b>(폴더별로 내려받기 클릭)</b></a><br><br>
        ** 파일을 사용하는 데 불편함이 있으시다면 다음 메일로 연락 주세요 :)<br>
        esuuu729@easyspub.co.kr<br><br>
        <b>ㆍ정오표</b><br>
        내용 오류로 불편을 끼쳐드려 죄송합니다.<br>
        《된다!캡컷 영상 편집》의 정오표에서 내용을 확인해 주세요. <b><a href="https://docs.google.com/spreadsheets/d/1IbIWe9CO9wyplCyP2Qp4gtksN57-NvctFL8yHGS9LGg/edit">(클릭)</a></b><br>
        혹 새롭게 발견하셔서 위의 메일로 알려 주시면 더 좋은 책을 만드는 데 활용하겠습니다!
        `,
      },
    ],
  },
  {
    title: "된다! AI 디자인 2026", author: "김희재 지음", w: 188, h: 257, t: 16, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/871/20260413160038224045S.png",
    links: [
      {
        title: "실습 파일 + 프롬프트 템플릿",
        body: `
        <a href="https://drive.google.com/drive/folders/1zzYNL8MFMCno0KZ3psssOEoUJXVkeKgb"><b>[다운로드(클릭!)]</b></a><br><br>
        책에서 사용한 실습 파일과<br>
        실무에서 바로 써먹는 프롬프트 템플릿 10종을 확인할 수 있습니다.
        `,
      },
    ],
  },
  {
    title: "된다! 포토샵 디자인", author: "강아윤 지음", w: 188, h: 257, t: 22, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/866/20260323120255290625S.png",
    links: [
      {
        title: "예제 파일 및 정오표",
        body: `
        <b>ㆍ예제 파일 내려받기</b><br>
        책의 실습을 따라 할 때 필요한 예제 파일을 제공합니다. <a href="https://drive.google.com/file/d/1g3DwlEYs42cin_ZkNPcfKbkMuhXvKbvt/view?usp=sharing"><b>(클릭)</b></a><br>
        링크에 접속하신 뒤 화면 가운데 보이는 파란색 버튼 <b>[다운로드]</b>를 클릭하면 파일을 내려받을 수 있습니다.<br>
        ** 파일을 사용하는 데 불편함이 있으시다면 다음 메일로 연락 주세요 :)<br>
        esuuu729@easyspub.co.kr<br><br>
        <b>ㆍ정오표</b><br>
        내용 오류로 불편을 끼쳐드려 죄송합니다.<br>
        《된다!포토샵 디자인》의 정오표에서 내용을 확인해 주세요. <b><a href="https://docs.google.com/spreadsheets/d/1OzX-TrRbQ7to5FbjmPwlpBACeA685lR6zFZ7Vo7Grbw/edit?gid=0#gid=0">(클릭)</a></b><br>
        혹 새롭게 발견하셔서 위의 메일로 알려 주시면 더 좋은 책을 만드는 데 활용하겠습니다!
        `,
      },
    ],
  },
  {
    title: "된다! 제미나이, 클로드, 챗GPT AI 챗봇 만들기", author: "이재윤, 정해준 지음", w: 188, h: 257, t: 12, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/859/20260312143427682769S.png",
    links: [
      {
        title: "예제 파일 및 정오표",
        body: `
        업데이트 소식<br><br>
        화면이나 기능이 책과 많이 달라졌다면 저자의 노션 페이지에서 업데이트 사항을 확인할 수 있습니다.<br>
        특히 1쇄를 구입하신 분들은 꼭 확인하시길 추천드리며<br>
        이후에도 업데이트 소식을 이곳에서 만나 보세요. <b><a href="https://www.notion.so/AI-321ad94f7d4280a6a70bf9933f11f7bb?source=copy_link">(링크)</a></b><br><br>
        예제 파일<br>
        직접 기록할 수 있는 챗봇 기획 서식을 docx, pdf 파일로 제공합니다.<br>
        ▶ 챗봇 기획 서식 <b><a href="https://drive.google.com/drive/folders/1-zK9DwNaNtja7NGKrrIvop5SOLFEMIdH">(링크)</a></b><br><br>
        프롬프트<br>
        실습에 사용된 프롬프트를 복사해서 사용하시려면 링크로 접속하세요!<br>
        ▶ 프롬프트<b> <a href="https://docs.google.com/spreadsheets/d/1CzyBtGvRLR1fU91uBvFaEItzTdS-TJHMwozEtiRwd4E/edit?usp=drive_link">(링크)</a></b><br><br>
        정오표<br>
        오탈자/오류 등의 정보는 다음의 정오표에서 확인해 주세요.<br>
        정오표 확인 <b><a href="https://docs.google.com/spreadsheets/d/1ekomkQvri183iF01cuerbd3Lp4LrS4j0/edit?usp=drive_link&amp;ouid=101072709600587486359&amp;rtpof=true&amp;sd=true">(링크)</a></b>
        `,
      },
    ],
  },
  {
    title: "Do it! 깡샘의 안드로이드 앱 프로그래밍 with 코틀린", author: "강성윤 지음", w: 188, h: 257, t: 29, series: ["doit"],
    image: "https://www.easyspub.co.kr/upload/BOOK/868/20260402121934661549S.png",
    links: [
      {
        title: "학습 자료 및 정오표",
        body: `
        <b>소스 파일</b><br>
        책에 수록된 실습 코드를 제공합니다.<br>
        홈페이지 자료실 또는 저자 블로그를 통해 내려받아 학습에 활용해 보세요.<br><br>
        <a href="https://www.easyspub.co.kr/103_Menu/DataList#view">▶ 자료실 [</a><a href="https://drive.google.com/drive/u/0/folders/1J3uxxKD4qDXDdhVAgr-8JKd54rDBebhs">클릭</a>]<br>
        ▶ 저자 블로그 1. 실습용 코드 [<a href="https://kkangsnote.tistory.com/263">클릭</a>] 2. 완성 코드 [<a href="https://kkangsnote.tistory.com/262">클릭</a>]<br>
        ------------------------------------------------------------<br>
        <b>정오표</b><br>
        책을 읽다가 오탈자를 발견하거나 확인하고 싶으면<br>
        다음 정오표를 확인해 주세요.<br><br>
        ▶ 정오표 [<a href="https://docs.google.com/spreadsheets/d/10JcRPAMhEzqn2URG6VvJ1sAFM6gkuPvGPGNtqakzRqU/edit?gid=0#gid=0">클릭</a>]
        `,
      },
    ],
  },
  {
    title: "된다! 링크드인 활용법", author: "변재일 지음", w: 188, h: 257, t: 14, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/861/20260317111420549899S.png",
    links: [
      {
        title: "정오표",
        body: `
        <b>[정오표]</b><br><br>
        <a href="https://docs.google.com/spreadsheets/d/1Ndr3v9GhlKi4kMBsueu6WcIDObKwyJpq8PZYav7i7G8/edit?gid=0#gid=0">(정오표 바로가기)</a><br><br>
        책에서 오탈자를 발견하면 먼저 정오표를 살펴봐 주세요.<br>
        정오표에 오탈자가 없다면 메일로 제보 부탁드립니다.<br><br>
        담당자 이메일: imsb@easyspub.co.kr<br><br>
        독자 여러분과 함께 더 좋은 책을 만들어 나가는 이지스퍼블리싱이 되겠습니다.<br>
        감사합니다 :)
        `,
      },
    ],
  },
  {
    title: "된다! AI 상위 노출", author: "이중대 지음", w: 152, h: 210, t: 10, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/857/20260303113012836429S.png",
    links: [
      {
        title: "정오표",
        body: `
        <b>[정오표]</b><br><br>
        <a href="https://docs.google.com/spreadsheets/d/1US7-_jnSrih7mh6FZ4ISZzGF4GGrz8yn2Yxym5wUHF4/edit?gid=0#gid=0">(정오표 바로가기)</a><br><br>
        책에서 오탈자를 발견하면 먼저 정오표를 살펴봐 주세요.<br>
        정오표에 오탈자가 없다면 메일로 제보 부탁드립니다.<br><br>
        담당자 이메일: imsb@easyspub.co.kr<br><br>
        독자 여러분과 함께 더 좋은 책을 만들어 나가는 이지스퍼블리싱이 되겠습니다.<br>
        감사합니다 :)
        `,
      },
    ],
  },
  {
    title: "된다! 조회수 터지는 인스타그램 릴스 만들기", author: "최지영 지음", w: 188, h: 257, t: 13, series: ["doenda"],
    image: "https://www.easyspub.co.kr/upload/BOOK/856/20260226141229994328S.png",
    links: [
      {
        title: "예제 파일 및 정오표",
        body: `
        <b>ㆍ학습 자료 제공</b><br>
        직접 기록해 나갈 수 있는 학습 자료를 docx, pdf 파일로 제공합니다. <a href="https://drive.google.com/drive/folders/1HfJd0wrTZzh0EnweCLmmvfiPA9bNjJ2e"><b>(클릭)</b></a><br>
        docx 파일을 사용하려면 [파일 → 사본 만들기]를 눌러 개인 드라이브에서 사용하시거나<br>
        [파일 → 다운로드]를 눌러 PC에 저장하신 뒤 사용하세요.<br>
        pdf 파일을 내려받아 사용하시는 것을 권장합니다.<br>
        ** 파일을 사용하는 데 불편함이 있으시다면 다음 메일로 연락 주세요 :)<br>
        esuuu729@easyspub.co.kr<br><br>
        <b>ㆍ프롬프트 제공</b><br><br>
        실습에 사용된 프롬프트를 복사해서 사용하시려면 링크에 접속해서 복사해서 사용하세요! <b><a href="https://drive.google.com/drive/folders/1_h7-I_dypBruVIp9fMzH8xjALUH5G-UE">(클릭)</a></b><br><br>
        <b>ㆍ블로 영상 편집 방법 제공</b><br><br>
        책 속에서 영상 편집 앱으로 추천한 블로의 사용 방법을 간단히 담았습니다.<br>
        링크에 접속하시면 블로 사용법을 살펴보실 수 있습니다. <b><a href="https://drive.google.com/file/d/1mpe18c9fOGusG3N1Wkgy4zVSwnBjtmGH/view?usp=sharing">(클릭)</a></b><br><br>
        <b>ㆍ정오표</b><br>
        내용 오류로 불편을 끼쳐드려 죄송합니다.<br>
        《된다!조회수 터지는 인스타그램 릴스 만들기》의 정오표에서 내용을 확인해 주세요. <b><a href="https://docs.google.com/spreadsheets/d/1LEggOZozoSCp3rqx8ca97OSwmPPWqi7iEbgCyW2HNyw/edit?gid=0#gid=0">(클릭)</a></b><br>
        혹 새롭게 발견하셔서 위의 메일로 알려 주시면 더 좋은 책을 만드는 데 활용하겠습니다!
        `,
      },
    ],
  },
];
