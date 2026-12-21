<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>학생 명부 | 게임창고</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      min-height: 100vh;
      font-family: "Pretendard", "Noto Sans KR", sans-serif;
      color: #284c68;
      background:
        radial-gradient(circle at 15% 20%, #ffffff 0, transparent 32%),
        linear-gradient(135deg, #e9f8ff, #c9e8fb);
    }

    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
      padding: 24px 5%;
    }

    .brand {
  font-size: 22px;
  font-weight: 900;
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}

    .back-button {
      padding: 11px 19px;
      border-radius: 12px;
      background: white;
      color: #347ba7;
      text-decoration: none;
      font-weight: 800;
      box-shadow: 0 4px 15px #8fc7e344;
    }

    .page {
      max-width: 1250px;
      margin: 25px auto 80px;
      padding: 0 22px;
    }

    .eyebrow {
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 3px;
      color: #6c9ec1;
    }

    h1 {
      margin: 9px 0;
      font-size: clamp(28px, 4vw, 43px);
    }

    .description {
      margin-bottom: 30px;
      color: #7293aa;
      line-height: 1.7;
    }

    /* 서류철 */

    .folder {
      position: relative;
      display: grid;
      grid-template-columns: 0.75fr 1.4fr;
      gap: 15px;
      min-height: 650px;
      padding: 35px;
      border: 13px solid #79b9df;
      border-radius: 17px;
      background: #b9dcf3;
      box-shadow:
        0 22px 45px #5b9bc04d,
        inset 0 0 0 3px #ffffff55;
    }

    .folder::before {
      content: "";
      position: absolute;
      top: 15px;
      bottom: 15px;
      left: 36%;
      width: 20px;
      background: linear-gradient(
        90deg,
        #5f9bc555,
        #ffffff88,
        #5f9bc533
      );
      pointer-events: none;
    }

    .paper {
      position: relative;
      min-width: 0;
      padding: 30px;
      border-radius: 4px;
      background:
        repeating-linear-gradient(
          to bottom,
          transparent 0,
          transparent 34px,
          #dcebf344 35px
        ),
        #fcfeff;
      box-shadow: 3px 5px 12px #3e7b9d33;
    }

    /* 왼쪽 안내 페이지 */

    .school-info {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .file-label {
      align-self: flex-start;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 2px;
      color: #90a9bc;
    }

    .emblem-frame {
  width: 100%;
  aspect-ratio: 731 / 488;
  margin: 30px auto 20px;
  border: none;
  border-radius: 10px;
  overflow: hidden;
  background: transparent;
}

.emblem-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

    .school-name {
      margin: 10px 0;
      font-family: Georgia, serif;
      font-size: 30px;
      letter-spacing: 2px;
      color: #213f5b;
    }

    .club-name {
      margin: 5px 0;
      font-size: 17px;
      font-weight: 800;
    }

    .info-box {
      width: 100%;
      margin-top: 35px;
      padding: 22px 0;
      border-top: 1px solid #d6e6f0;
      text-align: left;
      line-height: 2;
      font-size: 14px;
      color: #6a859a;
    }

    /* 오른쪽 학생 명부 */

    .list-heading {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding-bottom: 17px;
      border-bottom: 2px solid #d9e9f3;
    }

    .list-heading h2 {
      margin: 0;
      font-size: 21px;
    }

    .count {
      font-size: 12px;
      font-weight: 800;
      color: #8eacc0;
    }

    .search-box {
      width: 100%;
      margin: 20px 0 25px;
      padding: 13px 16px;
      border: 1px solid #d2e5f1;
      border-radius: 8px;
      background: #f7fcff;
      outline: none;
      font: inherit;
      color: #34516a;
    }

    .search-box:focus {
      border-color: #73bee9;
      box-shadow: 0 0 0 3px #9bdcff44;
    }

    .student-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px 15px;
    }

    /* 학생 카드 */

    .student-card {
      min-width: 0;
      padding: 10px;
      border: 1px solid #d7e5ef;
      border-radius: 7px;
      background: #ffffff;
      text-align: left;
      cursor: pointer;
      box-shadow: 0 4px 10px #6b9eb422;
      transition: transform .2s, box-shadow .2s;
    }

    .student-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 10px 20px #6b9eb444;
    }

    .photo-frame {
      position: relative;
      display: grid;
      place-items: center;
      width: 100%;
      aspect-ratio: 1 / 1;
      overflow: hidden;
      border-radius: 4px;
      background: linear-gradient(145deg, #e4f5ff, #b9def2);
    }

    .photo-frame img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .placeholder {
      display: grid;
      place-items: center;
      width: 100%;
      height: 100%;
      color: #87b6d1;
    }

    .placeholder svg {
      width: 65%;
      max-width: 100px;
      fill: currentColor;
    }

    .student-name {
      margin-top: 12px;
      font-size: 15px;
      font-weight: 900;
      color: #2d4d67;
    }

    .student-en {
      margin-top: 5px;
      font-size: 10px;
      font-weight: 700;
      color: #93aabb;
      letter-spacing: .5px;
    }

    .student-id {
      margin-top: 12px;
      padding-top: 9px;
      border-top: 1px dashed #dce8f0;
      font-size: 10px;
      color: #91a9b8;
    }

    .empty-message {
      display: none;
      padding: 45px 10px;
      text-align: center;
      color: #8aa5b7;
    }

    /* 인덱스 */

    .index-tabs {
      position: absolute;
      top: 100px;
      right: -42px;
      display: grid;
      gap: 5px;
    }

    .index-tab {
      padding: 14px 10px;
      border-radius: 0 8px 8px 0;
      background: #a8d4ee;
      color: #356a8b;
      font-size: 12px;
      font-weight: 800;
      writing-mode: vertical-rl;
      box-shadow: 3px 4px 7px #6395b344;
    }

    .index-tab.active {
      background: #ffd6ba;
      color: #9c694d;
    }

    .bottom-nav {
      margin-top: 25px;
    }

    .bottom-nav a {
      display: inline-block;
      padding: 13px 19px;
      border-radius: 10px;
      background: white;
      color: #417fa5;
      font-size: 13px;
      font-weight: 800;
      text-decoration: none;
    }

    @media (max-width: 950px) {
      .student-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 700px) {
      header {
        padding: 20px;
      }

      .folder {
        grid-template-columns: 1fr;
        padding: 17px;
        border-width: 8px;
      }

      .folder::before {
        display: none;
      }

      .paper {
        padding: 22px;
      }

      .emblem-frame {
        width: 160px;
        margin: 20px auto;
      }

      .student-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .index-tabs {
        right: -15px;
      }

      .index-tab {
        padding: 10px 5px;
        font-size: 10px;
      }
    }

    @media (max-width: 380px) {
      .student-grid {
        gap: 10px;
      }

      .student-card {
        padding: 7px;
      }

      .student-name {
        font-size: 13px;
      }
    }
  </style>
</head>

<body>

  <header>
    <a href="../index.html" class="brand">📦 게임창고</a>
    <a class="back-button" href="clubs.html?school=abydos" id="clubsBackLink">
      ← 동아리 선택
    </a>
  </header>

  <main class="page">

    <div class="eyebrow">SCHALE STUDENT DATABASE</div>
    <h1>학생 명부</h1>
    <p class="description" id="rosterDescription">
      아비도스 고등학교 · 대책위원회 소속 학생들의 기록입니다.
    </p>

    <div class="folder">

      <!-- 왼쪽 학교 정보 -->
      <section class="paper school-info">

        <div class="file-label" id="fileLabel">STUDENT FILE / ABYDOS</div>

        <div class="emblem-frame">
  <img
    src="../images/bluearchive/schools/abydos-group.png" id="clubGroupImage"
    alt="아비도스 대책위원회 단체 일러스트"
  >
</div>

        <div class="school-name" id="schoolName">ABYDOS</div>
        <div class="club-name" id="clubName">대책위원회</div>

        <div class="info-box" id="clubInfo">
          <strong>소속 학교</strong><br>
          아비도스 고등학교<br><br>

          <strong>소속 동아리</strong><br>
          대책위원회<br><br>

          <strong>등록 학생</strong><br>
          5명
        </div>

      </section>

      <!-- 오른쪽 학생 명부 -->
      <section class="paper">

        <div class="list-heading">
          <h2>STUDENT LIST</h2>
          <span class="count" id="studentCount">05 RECORDS</span>
        </div>

        <input
          type="search"
          id="studentSearch"
          class="search-box"
          placeholder="🔎 학생 이름 검색..."
          aria-label="학생 이름 검색"
        >

        <div class="student-grid" id="studentGrid"></div>

        <div class="empty-message" id="emptyMessage">
          검색 결과가 없습니다.
        </div>

      </section>

      <div class="index-tabs">
        <div class="index-tab">동아리</div>
        <div class="index-tab active">학생</div>
        <div class="index-tab">기록</div>
      </div>

    </div>

    <div class="bottom-nav">
      <a href="clubs.html?school=abydos" id="bottomBackLink">
        ← 대책위원회 목록으로
      </a>
    </div>

  </main>

  <script>
    // 학교/동아리별 학생 명부. 기존 아비도스 URL은 그대로 유지합니다.
    const rosters = {
      abydos: {
        school: "ABYDOS", schoolKo: "아비도스 고등학교", club: "대책위원회",
        image: "../images/bluearchive/schools/abydos-group.png",
        students: [
          { name: "시로코", english: "SHIROKO", slug: "shiroko" },
          { name: "호시노", english: "HOSHINO", slug: "hoshino" },
          { name: "세리카", english: "SERIKA", slug: "serika" },
          { name: "노노미", english: "NONOMI", slug: "nonomi" },
          { name: "아야네", english: "AYANE", slug: "ayane" }
        ]
      },
      gehenna: {
        school: "GEHENNA", schoolKo: "게헨나 학원", club: "만마전",
        image: "../images/bluearchive/schools/gehenna-pandemonium.png",
        students: [
          { name: "마코토", english: "MAKOTO", slug: "makoto" },
          { name: "이로하", english: "IROHA", slug: "iroha" },
          { name: "이부키", english: "IBUKI", slug: "ibuki" },
          { name: "사츠키", english: "SATSUKI", slug: "satsuki" },
          { name: "치아키", english: "CHIAKI", slug: "chiaki" }
        ]
      }
    };
    const params = new URLSearchParams(location.search);
    const requestedSchool = (params.get("school") || "abydos").toLowerCase();
    const schoolKey = ["gehenna", "srt", "valkyrie", "trinity"].includes(requestedSchool) ? requestedSchool : "abydos";
    const hotSpring = schoolKey === "gehenna" && params.get("club") === "hot-spring";
    const roster = schoolKey === "trinity" && params.get("club") === "justice" ? {school:"TRINITY", schoolKo:"트리니티 종합학원", club:"정의실현부", image:"../images/bluearchive/schools/trinity-justice.png", students:[{name:"하스미",english:"HASUMI",slug:"hasumi"}]} : schoolKey === "trinity" ? {school:"TRINITY", schoolKo:"트리니티 종합학원", club:"티파티", image:"../images/bluearchive/schools/trinity-teaparty.png", students:[{name:"세이아",english:"SEIA",slug:"seia"}]} : schoolKey === "valkyrie" ? {school:"VALKYRIE", schoolKo:"발키리 경찰학교", club:"생활안전국", image:"../images/bluearchive/schools/valkyrie-public-safety.png", students:[{name:"후부키",english:"FUBUKI",slug:"fubuki"}]} : schoolKey === "srt" ? { school: "SRT", schoolKo: "SRT 특수학원", club: "RABBIT 소대", image: "../images/bluearchive/schools/srt-rabbit.png", students: [{name:"모에", english:"MOE", slug:"moe"}] } : hotSpring ? {
      school: "GEHENNA", schoolKo: "게헨나 학원", club: "온천개발부",
      image: "../images/bluearchive/schools/gehenna-hot-spring.png",
      students: [{name:"카스미", english:"KASUMI", slug:"kasumi"}, {name:"메구", english:"MEGU", slug:"megu"}]
    } : rosters[schoolKey];
    const students = roster.students;
    document.getElementById("fileLabel").textContent = `STUDENT FILE / ${roster.school}`;
    document.getElementById("schoolName").textContent = roster.school;
    document.getElementById("clubName").textContent = roster.club;
    document.getElementById("rosterDescription").textContent = `${roster.schoolKo} · ${roster.club} 소속 학생들의 기록입니다.`;
    const groupImage = document.getElementById("clubGroupImage");
    groupImage.src = roster.image;
    groupImage.alt = `${roster.club} 단체 일러스트`;
    document.getElementById("clubInfo").innerHTML = `
      <strong>소속 학교</strong><br>${roster.schoolKo}<br><br>
      <strong>소속 동아리</strong><br>${roster.club}<br><br>
      <strong>등록 학생</strong><br>${students.length}명`;
    document.getElementById("clubsBackLink").href = `clubs.html?school=${schoolKey}`;
    const bottomBackLink = document.getElementById("bottomBackLink");
    bottomBackLink.href = `clubs.html?school=${schoolKey}`;
    bottomBackLink.textContent = `← ${roster.club} 목록으로`;

    const studentGrid = document.getElementById("studentGrid");
    const studentSearch = document.getElementById("studentSearch");
    const studentCount = document.getElementById("studentCount");
    const emptyMessage = document.getElementById("emptyMessage");

    const placeholderSVG = `
      <div class="placeholder">
        <svg viewBox="0 0 100 120" aria-hidden="true">
          <circle cx="50" cy="34" r="23"/>
          <path d="M8 116 C8 78, 27 69, 50 69 C73 69, 92 78, 92 116 Z"/>
        </svg>
      </div>
    `;

    function renderStudents(keyword = "") {
      studentGrid.innerHTML = "";

      const filtered = students.filter(student =>
        student.name.includes(keyword) ||
        student.english.toLowerCase().includes(keyword.toLowerCase())
      );

      filtered.forEach((student, index) => {
        const card = document.createElement("button");
        card.className = "student-card";

        const imagePath = student.slug === "hoshino" && schoolKey === "abydos"
          ? "../images/bluearchive/profiles/hoshino.png"
          : `../images/bluearchive/students/${schoolKey}/${student.slug}.png`;

        card.innerHTML = `
       <div class="photo-frame">
  <img
    src="${imagePath}"
    alt="${student.name} SD 일러스트"
    onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
  >

  <div class="placeholder" style="display:none;">
    <svg viewBox="0 0 100 120" aria-hidden="true">
      <circle cx="50" cy="34" r="23"/>
      <path d="M8 116 C8 78, 27 69, 50 69 C73 69, 92 78, 92 116 Z"/>
    </svg>
  </div>
</div>

          <div class="student-name">${student.name}</div>
          <div class="student-en">${student.english}</div>

          <div class="student-id">
            ${roster.school} / ${String(index + 1).padStart(3, "0")}
          </div>
        `;

        
card.addEventListener("click", () => {
  if (student.slug === "hoshino" || student.slug === "makoto" || student.slug === "iroha" || student.slug === "ibuki" || student.slug === "satsuki" || student.slug === "chiaki" || student.slug === "kasumi" || student.slug === "megu" || student.slug === "moe" || student.slug === "fubuki" || student.slug === "seia" || student.slug === "hasumi") {
    window.location.href = `student-book.html?student=${student.slug}`;
  } else {
    alert(`${student.name}의 학생기록부는 준비 중이야!`);
  }
});


        studentGrid.appendChild(card);
      });

      studentCount.textContent =
        `${String(filtered.length).padStart(2, "0")} RECORDS`;

      emptyMessage.style.display =
        filtered.length === 0 ? "block" : "none";
    }

    studentSearch.addEventListener("input", e => {
      renderStudents(e.target.value.trim());
    });

    renderStudents();
  </script>

</body>
</html>
