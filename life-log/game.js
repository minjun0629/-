const $ = (s) => document.querySelector(s),
  modal = $("dialog"),
  key = "life-log-v1";
const icon = (n) => icons[n],
  colors = ["#ff7888", "#ffcd65", "#80baff", "#ba99ff", "#5be4b4", "#ffa080"];
const labels = ["건강", "행복", "지능", "매력", "자산"],
  symbols = ["Heart", "Smile", "Brain", "Sparkles"];
const fresh = () => ({
  name: "김민준",
  face: 0,
  age: 19,
  job: "무직",
  years: 0,
  v: [85, 70, 60, 50, 300],
  turns: 2,
  log: [],
  friends: [40, 25, 15],
  partner: -1,
  homes: 0,
  fund: 0,
  travel: 0,
  earned: [],
  seed: Math.floor(Math.random() * 2000),
  history: [],
});
let g = JSON.parse(localStorage.getItem(key) || "null") || fresh(),
  sound = localStorage.sound !== "off",
  timer,
  ctx,
  actions = [];
const money = (n) => n.toLocaleString("ko-KR") + "만 원";
function save() {
  localStorage.setItem(key, JSON.stringify(g));
}
function toast(s) {
  clearTimeout(timer);
  $("#toast").textContent = s;
  timer = setTimeout(() => ($("#toast").textContent = ""), 3000);
}
function btn(n, t, fn, cls = "", off = false) {
  const a = actions.push(fn) - 1;
  return (
    '<button class="' +
    cls +
    '" aria-label="' +
    n +
    '" data-id="' +
    a +
    '" ' +
    (off ? "disabled" : "") +
    ">" +
    t +
    "</button>"
  );
}
function chime() {
  if (!sound || !window.AudioContext) return;
  ctx ??= new AudioContext();
  const o = ctx.createOscillator(),
    v = ctx.createGain();
  o.connect(v).connect(ctx.destination);
  o.frequency.value = 610;
  v.gain.value = 0.045;
  v.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
  o.start();
  o.stop(ctx.currentTime + 0.16);
}
document.onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    actions[b.dataset.id]();
    chime();
  } else if (e.target === modal && !modal.matches(":hover")) modal.close();
};
function show(title, body) {
  modal.innerHTML =
    '<h3 class="row">' +
    title +
    btn("닫기", icon("X"), () => modal.close()) +
    "</h3>" +
    body;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
const entry = (t, s) =>
  '<div class="entry">' + t + "<br><small>" + s + "</small></div>";
const primary = (t, f) => btn(t, t, f, "primary");
function effects(d) {
  return (
    '<span class="effects">' +
    d
      .map((v, i) =>
        v
          ? '<span class="effect" style="--color:' +
            (v < 0 ? "#ff8994" : colors[i]) +
            '">' +
            (i === 4 ? "" : labels[i] + " ") +
            (v > 0 ? "+" : "") +
            (i === 4 ? money(v) : v) +
            "</span>"
          : "",
      )
      .join("") +
    "</span>"
  );
}
function option(n, t, d = [], f = null) {
  return { n, t, d, f };
}
const O = option;
function choice(o, i, fn, locked = false) {
  let poor = (o.d[4] || 0) + g.v[4] < 0;
  return btn(
    o.t,
    '<span class="symbol" style="--color:' +
      ["#97aaff", "#ffc466", "#65dfb4", "#ff97af"][i % 4] +
      '">' +
      icon(o.n) +
      "</span><span>" +
      o.t +
      (poor ? "<br><small>자산 부족</small>" : "") +
      "</span>" +
      effects(o.d) +
      icon("ChevronRight"),
    fn,
    "choice",
    locked || poor,
  );
}
const jobs = {
  대학생: [0, "GraduationCap", "전공 연구에 몰두한다", "교환학생에 도전한다"],
  회사원: [
    1500,
    "BriefcaseBusiness",
    "새 프로젝트를 이끈다",
    "유연 근무를 신청한다",
  ],
  개발자: [2400, "Laptop", "새 앱을 출시한다", "오픈 소스에 기여한다"],
  창업가: [1800, "Rocket", "해외 시장을 개척한다", "팀과 워크숍을 떠난다"],
  예술가: [1100, "Palette", "개인전을 연다", "거리에서 공연한다"],
  의사: [3800, "Stethoscope", "새 치료법을 연구한다", "지역 의료 봉사를 간다"],
  작가: [1300, "PenLine", "장편 소설을 탈고한다", "독자와 만난다"],
  운동선수: [2000, "Trophy", "전국 대회에 출전한다", "유소년 팀을 지도한다"],
  여행가: [300, "Plane", "여행 영상을 제작한다", "현지 축제에 참가한다"],
  아르바이트: [600, "Coffee", "야간 근무를 맡는다", "동료와 메뉴를 개발한다"],
};
function job(name) {
  g.job = name;
  g.years = 0;
}
function career() {
  if (g.age === 19)
    return show(
      "첫 진로 선택",
      "<p>졸업식 화면의 네 가지 선택 중 하나를 고르면 첫 진로가 결정됩니다. 스무 살부터 자유롭게 진로를 바꿀 수 있습니다.</p>" +
        primary("선택지 보기", () => modal.close()),
    );
  const list = [
    ["회사원", 2, 45],
    ["개발자", 2, 75],
    ["창업가", 4, 2000],
    ["예술가", 3, 65],
    ["의사", 2, 95],
    ["작가", 2, 70],
    ["운동선수", 0, 90],
    ["여행가", 4, 100],
    ["아르바이트", 0, 1],
    ["대학생", 4, 200],
    ["은퇴", 4, 0],
  ];
  show(
    "진로 변경",
    "<p>자유 행동 1회를 사용합니다. 이직하면 근속 보너스가 초기화됩니다. 금액은 생활비를 제외한 연간 순수입입니다.</p>" +
      list
        .filter(([n]) => n !== g.job)
        .map(([n, k, min], i) => {
          const ok = g.v[k] >= min && (n !== "의사" || g.degree);
          return choice(
            O(
              jobs[n]?.[1] || "Sun",
              n +
                " · 연 " +
                money(jobs[n]?.[0] || 0) +
                "<br><small>" +
                (k === 4
                  ? min
                    ? money(min) + " 지출"
                    : "조건 없음"
                  : labels[k] + " " + min + " 이상") +
                (n === "의사" ? " · 대졸" : "") +
                "</small>",
              k === 4 ? [0, 0, 0, 0, -min] : [],
              () => job(n),
            ),
            i,
            () =>
              act(
                O(
                  "",
                  "진로 변경 · " + n,
                  k === 4 ? [0, 0, 0, 0, -min] : [],
                  () => job(n),
                ),
              ),
            !ok,
          );
        })
        .join(""),
  );
}
function event() {
  const a = g.age,
    j = jobs[g.job],
    e = (title, desc, ...opts) => ({ title, desc, opts });
  if (a === 19)
    return e(
      "열아홉, 새로운 시작",
      "오늘은 고등학교 졸업식 날이다. 교문을 나서니 익숙한 거리도 조금 다르게 보인다. <br>이제 내 앞에 펼쳐진 수많은 길. 어디로 첫걸음을 내디딜까?",
      O("GraduationCap", "대학교에 진학한다", [0, 0, 10, 0, -200], () =>
        job("대학생"),
      ),
      O("BriefcaseBusiness", "바로 취업한다", [0, -5, 0, 0, 150], () =>
        job("회사원"),
      ),
      O("Plane", "배낭여행을 떠난다", [0, 15, 0, 0, -100], () => {
        job("여행가");
        g.travel++;
      }),
      O("Palette", "하고 싶던 예술에 도전한다", [0, 5, 0, 10], () =>
        job("예술가"),
      ),
    );
  if (g.job === "대학생" && g.years >= 4)
    return e(
      "학사모를 던지며",
      "네 번의 봄이 지났다. 졸업장을 손에 쥔 내게 세 통의 연락이 도착했다.",
      ...["개발자", "회사원", "작가"].map((n, i) =>
        O(jobs[n][1], n + "의 길을 걷는다", [0, 5, i * 2, 3], () => job(n)),
      ),
      O("Rocket", "동기와 창업한다", [0, 8, 3, 0, -300], () => job("창업가")),
    );
  if (a === 79)
    return e(
      "마지막 장을 앞두고",
      "여든을 앞둔 지금, 가장 소중한 것을 남기고 싶다.",
      O("BookOpen", "자서전을 쓴다", [0, 10, 6]),
      O("Heart", "소중한 사람을 초대한다", [0, 15, 0, 6]),
      O("Gift", "장학금을 기부한다", [0, 20, 0, 10, -3000]),
    );
  if (g.v[0] < 26)
    return e(
      "몸이 보내는 신호",
      "아침에 일어나기가 점점 힘들다. 지금은 몸을 돌볼 때다.",
      O("Bed", "충분히 쉰다", [15, 4]),
      O("Stethoscope", "전문 치료를 받는다", [35, 5, 0, 0, -500]),
      O("BriefcaseBusiness", "무리해서 일한다", [-12, -5, 0, 0, 700]),
    );
  if (j && g.job !== "대학생" && a % 12 === 4 && g.years >= 3)
    return e(
      "새로운 제안",
      "쌓아 온 경험을 인정받았다. 더 큰 책임을 질지, 다른 길을 찾아볼지 선택해야 한다.",
      O("Trophy", "책임자가 된다", [-8, 5, 0, 6, 800], () => (g.years += 2)),
      O("Rocket", "독립해 사업을 시작한다", [0, 10, 5, 0, -1000], () =>
        job("창업가"),
      ),
      O("BookOpen", "후배를 가르친다", [0, 7, 4, 6]),
    );
  if (j && a % 12 === 0)
    return e(
      "번아웃의 경계",
      "일정표에 빈칸이 없다. 기대에 부응하려다 정작 나를 잊고 있는 건 아닐까?",
      O("Bed", "휴식에 투자한다", [18, 10, 0, 0, -300]),
      O("Users", "주변에 도움을 청한다", [4, 4, 0, 6]),
      O("Zap", "마지막 힘을 쏟는다", [-10, -6, 0, 0, 900]),
    );
  if (j && (a === 20 || a % 4 === 0))
    return e(
      g.job + "의 하루",
      g.job +
        " 생활 " +
        (g.years + 1) +
        "년 차. 익숙한 일상에 변화를 줄 기회가 찾아왔다.",
      O(j[1], j[2], [-6, 0, 7, 0, j[0] ? 500 : 50]),
      O("Users", j[3], [0, 7, 0, 6]),
      O("BookOpen", "자격증을 준비한다", [0, -3, 12]),
      O("Sun", "잠시 쉬어 간다", [9, 6]),
    );
  const pal = g.partner === -1 ? a % 3 : g.partner,
    who = names[pal];
  if (a % 4 === 2 && a % 12 === 6)
    return e(
      who + "의 고민",
      who +
        "에게 중요한 면접이 있다. 긴장해서 잠도 오지 않는다는 말에 마음이 쓰인다.",
      O("Mic", "모의 면접을 돕는다", [0, 4, 4, 3], () => bond(pal, 15)),
      O("Gift", "새 정장을 선물한다", [0, 8, 0, 5, -100], () => bond(pal, 20)),
      O("Phone", "응원 메시지를 보낸다", [3, 4], () => bond(pal, 6)),
    );
  if (a % 4 === 2 && a % 12 === 10)
    return e(
      "생일을 기억하는 법",
      who + "의 생일이 다가온다. 올해는 조금 특별한 하루를 선물하고 싶다.",
      O("Gift", "깜짝 파티를 연다", [0, 12, 0, 7, -100], () => bond(pal, 20)),
      O("PenLine", "손편지를 쓴다", [0, 4, 5], () => bond(pal, 10)),
      O("Coffee", "직접 케이크를 만든다", [0, 7, 2, 3], () => bond(pal, 12)),
    );
  if (a % 4 === 2)
    return e(
      who + "의 연락",
      who +
        "에게서 “이번 주말에 시간 있어?”라는 메시지가 왔다. " +
        (g.partner === pal
          ? "함께한 시간을 돌아본다."
          : "오랜만에 얼굴을 보고 싶다."),
      O("Coffee", "카페에서 밤새 이야기한다", [0, 8, 0, 2], () =>
        bond(pal, 12),
      ),
      O("Plane", "함께 바다를 보러 간다", [4, 12, 0, 0, -80], () => {
        bond(pal, 20);
        g.travel++;
      }),
      O("Phone", "전화로 안부를 전한다", [3, 2, 3], () => bond(pal, 5)),
      O("Wallet", "약속 대신 부업을 한다", [0, -3, 0, 0, 350], () =>
        bond(pal, -8),
      ),
    );
  const stories = [
    [
      "뜻밖의 빈 점포",
      "동네 책방이 문을 닫았다. 주인이 작은 가게를 이어받아 볼 생각이 있냐고 묻는다.",
      "카페를 창업한다",
      "인테리어를 돕는다",
      "중고 책을 사 온다",
    ],
    [
      "낯선 도시의 초대",
      "친구가 살고 있는 섬에 빈집이 생겼다. 한 달만 살아볼까?",
      "섬에서 한 달을 보낸다",
      "관광 안내 일을 한다",
      "섬의 역사를 조사한다",
    ],
    [
      "무대 위의 조명",
      "지역 축제에서 공연할 사람을 구한다. 책장 옆 기타에 눈이 간다.",
      "기타 수업을 듣는다",
      "무대 설치를 돕는다",
      "독학으로 작곡한다",
    ],
    [
      "오래된 필름",
      "장롱에서 필름 카메라를 찾았다. 뷰파인더 너머로 새로운 세상이 보인다.",
      "사진 여행을 떠난다",
      "행사 사진을 찍는다",
      "필름 현상을 배운다",
    ],
    [
      "마라톤 도전장",
      "동료가 가을 마라톤 신청서를 내밀었다. 결승선을 통과하는 모습을 상상해 본다.",
      "전문 코치와 훈련한다",
      "대회 운영진으로 일한다",
      "운동 생리학을 공부한다",
    ],
    [
      "작은 구조 요청",
      "집 앞에서 길 잃은 강아지를 만났다. 목줄에 흐릿한 이름이 보인다.",
      "동물병원에 데려간다",
      "보호소에서 일한다",
      "동네에 전단을 돌린다",
    ],
    [
      "골목의 오래된 극장",
      "마지막 상영을 앞둔 극장에서 독립 영화 제작자를 모집한다.",
      "단편 영화를 제작한다",
      "촬영 보조로 일한다",
      "시나리오를 써 본다",
    ],
    [
      "옥상의 작은 숲",
      "회색빛 옥상에 이웃들이 텃밭을 만들고 있다. 내게도 한 자리를 비워 두었다.",
      "작은 온실을 만든다",
      "채소를 시장에서 판다",
      "재배법을 연구한다",
    ],
    [
      "새벽의 라디오",
      "즐겨 듣던 라디오에서 사연을 모집한다. 마침 하고 싶은 이야기가 있다.",
      "팟캐스트를 시작한다",
      "방송국에서 부업을 한다",
      "에세이를 쓴다",
    ],
    [
      "별이 쏟아지는 밤",
      "수십 년 만의 유성우 소식이 들린다. 도심에서 벗어나야 잘 보인다고 한다.",
      "산속으로 캠핑을 떠난다",
      "천문대에서 일한다",
      "별자리를 공부한다",
    ],
    [
      "우리 동네의 내일",
      "오래된 공원을 어떻게 바꾸면 좋을지 주민 회의가 열렸다.",
      "놀이터를 후원한다",
      "조경 공사에 참여한다",
      "설계 공모전에 도전한다",
    ],
    [
      "한 그릇의 기억",
      "어릴 적 먹던 국수의 맛이 떠오른다. 오래된 가족 요리 노트를 펼쳤다.",
      "가족 식사 자리를 마련한다",
      "주말 식당을 운영한다",
      "새로운 요리법을 개발한다",
    ],
    [
      "뜻밖의 동창회",
      "졸업 앨범에 끼워 둔 편지 한 장. 오늘은 그 편지를 쓴 친구를 만나는 날이다.",
      "옛 교실을 빌려 모인다",
      "모임 사진을 촬영한다",
      "추억을 글로 남긴다",
    ],
    [
      "아침 시장의 향기",
      "단골 빵집 사장님이 은퇴를 앞두고 마지막으로 제자를 받는다고 한다.",
      "제빵 수업에 등록한다",
      "새벽 배송을 돕는다",
      "천연 발효를 연구한다",
    ],
    [
      "나만의 작은 공간",
      "집에 햇살이 잘 드는 작은 방이 생겼다. 비워 둔 이 공간으로 뭘 할까?",
      "음악 감상실을 꾸민다",
      "촬영 공간으로 빌려준다",
      "서재로 꾸민다",
    ],
    [
      "바다 건너온 편지",
      "오래전 펜팔 친구에게 초대장이 왔다. 낯선 글씨 사이로 반가운 내 이름이 보인다.",
      "오랜 친구를 방문한다",
      "번역 일을 맡는다",
      "외국어를 배운다",
    ],
    [
      "두 번째 스무 살",
      "어릴 때 적어 둔 버킷 리스트를 발견했다. 아직 지우지 못한 줄이 많다.",
      "스카이다이빙을 한다",
      "도전기를 연재한다",
      "새 악기를 배운다",
    ],
    [
      "한강의 봄",
      "강가에서 열리는 자전거 행렬에 합류하고 싶다. 창고 속 자전거를 꺼냈다.",
      "새 자전거를 장만한다",
      "정비 부스에서 일한다",
      "자전거 정비를 배운다",
    ],
    [
      "마을 도서관",
      "아이들에게 들려줄 이야기를 찾고 있다는 공지가 붙었다. 나도 한때 동화 작가를 꿈꿨다.",
      "그림책을 출판한다",
      "방과 후 수업을 맡는다",
      "동화 쓰기를 배운다",
    ],
    [
      "새로운 기술",
      "어릴 적 상상만 했던 로봇이 일상에 들어왔다. 박람회가 내일 열린다.",
      "가정용 로봇을 산다",
      "체험 부스를 운영한다",
      "로봇 설계에 도전한다",
    ],
    [
      "우리 집의 역사",
      "창고 깊은 곳에서 빛바랜 가족사진을 발견했다. 이름을 모르는 얼굴들도 있다.",
      "가족의 고향을 찾는다",
      "옛 물건을 정리해 판다",
      "가족사를 기록한다",
    ],
    [
      "인생의 반환점",
      "오랜만에 긴 휴가가 생겼다. 아침 알람을 끄고 여유롭게 계획을 세워 본다.",
      "기차로 전국을 돈다",
      "단기 계약을 맡는다",
      "대학 공개 강좌를 듣는다",
    ],
    [
      "늦깎이 학생",
      "시민 대학 모집 안내서에 눈이 머문다. 다시 학생이 된다면 어떤 기분일까?",
      "도자기 공방에 등록한다",
      "경력 특강을 맡는다",
      "철학 강의를 듣는다",
    ],
    [
      "도시와 시골 사이",
      "친척이 돌보던 작은 과수원이 비게 됐다. 주말이면 흙냄새가 그립다.",
      "과수원을 가꾼다",
      "수확한 과일을 판다",
      "유기농 농법을 배운다",
    ],
    [
      "작은 멘토링",
      "진로를 고민하는 청년이 조심스럽게 조언을 구한다. 문득 열아홉의 내가 떠오른다.",
      "청년 모임을 후원한다",
      "직무 강의를 연다",
      "상담 방법을 배운다",
    ],
    [
      "오래된 약속",
      "친구들과 언젠가 같이 걷자고 했던 순례길. 더 늦기 전에 준비할까?",
      "순례길을 떠난다",
      "여행 안내를 맡는다",
      "지역의 역사를 읽는다",
    ],
    [
      "텅 빈 달력",
      "일정이 없는 월요일이 낯설다. 앞으로의 시간을 어떻게 채울지 생각한다.",
      "합창단에 가입한다",
      "악보 정리를 맡는다",
      "음악 이론을 배운다",
    ],
    [
      "다음 세대에게",
      "동네 학교에서 미래의 학생들에게 전할 타임캡슐을 만든다.",
      "기념 나무를 심는다",
      "기념품을 제작한다",
      "미래에 보낼 편지를 쓴다",
    ],
    [
      "겨울 바다",
      "겨울이면 떠오르는 작은 항구가 있다. 수십 년 전 그 모습은 남아 있을까?",
      "항구로 여행을 떠난다",
      "수산시장에서 일한다",
      "항구의 변화를 기록한다",
    ],
    [
      "빛바랜 일기장",
      "일기 속 나는 지금의 나를 어떤 모습으로 상상했을까. 종이 냄새에 기억이 되살아난다.",
      "일기를 책으로 엮는다",
      "회고록을 연재한다",
      "지난 기록을 정리한다",
    ],
    [
      "동네의 어른",
      "오래 산 동네에 새로운 이웃이 늘었다. 주민들이 먼저 손을 내밀어 달라고 한다.",
      "마을 잔치를 연다",
      "마을 해설사가 된다",
      "동네 지도를 만든다",
    ],
    [
      "마지막 벚꽃잎",
      "공원 벤치에서 꽃잎을 세어 본다. 올해도 봄은 어김없이 찾아왔다.",
      "꽃길 여행을 떠난다",
      "꽃집에서 일한다",
      "수채화를 배운다",
    ],
  ];
  const index = Math.floor((a - 19) / 2),
    k = index < 12 ? (g.seed + index) % 12 : index,
    [title, desc, x, y, z] = stories[k];
  return e(
    title,
    desc,
    O("Sparkles", x, [k === 4 ? 15 : 0, 12, 0, 4, k ? -120 : -500], () => {
      if (!k) job("창업가");
      if ([1, 3, 9].includes(k)) g.travel++;
    }),
    O("Wallet", y, [-5, 0, 0, 3, 250]),
    O("BookOpen", z, [0, 3, 8]),
    O("Footprints", "가볍게 산책하며 쉰다", [8, 4]),
  );
}
const names = ["지우", "하준", "서연"];
function bond(i, n) {
  g.friends[i] = Math.max(0, Math.min(100, g.friends[i] + n));
}
function people() {
  show(
    "인간관계",
    "<p>함께 시간을 보내면 친밀도가 오릅니다. 친밀도 60부터 연애, 90부터 결혼할 수 있습니다.</p>" +
      names
        .map((n, i) =>
          btn(
            n,
            '<span class="portrait">' +
              avatar(i + 1) +
              "</span>" +
              n +
              " · " +
              (g.partner === i ? (g.married ? "배우자" : "연인") : "친구") +
              " " +
              g.friends[i] +
              icon("ChevronRight"),
            () => meet(i),
            "choice",
          ),
        )
        .join(""),
  );
}
function meet(i) {
  let partner = g.partner === i,
    n = names[i];
  let list = [
    O("Coffee", "함께 식사하기", [0, 6, 0, 2, -10], () => bond(i, 16)),
    O("Phone", "고민 들어주기", [0, 2, 0, 3], () => bond(i, 10)),
  ];
  if (g.partner < 0 && g.friends[i] >= 60)
    list.push(O("Heart", "고백하기", [0, 15], () => (g.partner = i)));
  if (partner && !g.married && g.friends[i] >= 90)
    list.push(
      O("Heart", "결혼하기", [0, 20, 0, 0, -500], () => (g.married = true)),
    );
  if (partner)
    list.push(
      O("Cloud", "이별하기", [0, -15], () => {
        g.partner = -1;
        g.married = false;
        bond(i, -40);
      }),
    );
  menu(n + " · 친밀도 " + g.friends[i], list, n + " · ");
}
function menu(title, list, prefix = "", desc = "") {
  show(
    title,
    desc +
      list
        .map((o, i) => choice(o, i, () => act({ ...o, t: prefix + o.t })))
        .join(""),
  );
}
function finance() {
  const list = [
    O("Wallet", "부업하기", [-4, 0, 0, 0, 100]),
    O(
      "ChartNoAxesCombined",
      "펀드 매수",
      [0, 0, 0, 0, -200],
      () => (g.fund += 200),
    ),
    O("House", "주택 매입", [0, 5, 0, 0, -8000], () => g.homes++),
  ];
  if (g.fund)
    list.push(
      O("Coins", "펀드 전액 매도", [0, 0, 0, 0, g.fund], () => (g.fund = 0)),
    );
  if (g.homes)
    list.push(
      O("House", "주택 한 채 매도", [0, 0, 0, 0, 7600], () => g.homes--),
    );
  menu(
    "재테크",
    list,
    "",
    "<p>펀드 " +
      money(g.fund) +
      " · 주택 " +
      g.homes +
      "채<br>펀드 연간 변동률 −20% ~ +35%<br>주택 한 채당 임대 수입 연 400만 원</p>",
  );
}
const activities = [
  [
    "BookOpen",
    "공부",
    () =>
      menu("공부", [
        O("BookOpen", "도서관에서 독서", [0, 0, 5]),
        O("Laptop", "온라인 강의 수강", [0, 0, 10, 0, -50]),
        O("Mic", "스피치 연습", [0, 0, 2, 6]),
      ]),
  ],
  [
    "Dumbbell",
    "운동",
    () =>
      menu("운동", [
        O("Footprints", "공원에서 달리기", [7, 2]),
        O("Dumbbell", "개인 트레이닝", [13, 0, 0, 3, -50]),
        O("Bike", "자전거 동호회", [5, 0, 0, 5, -10]),
      ]),
  ],
  ["Users", "관계", people],
  ["BriefcaseBusiness", "진로", career],
  ["ChartNoAxesCombined", "재테크", finance],
  [
    "Sun",
    "여가",
    () =>
      menu("여가", [
        O("Bed", "늦잠 자기", [4, 5]),
        O("Plane", "해외여행", [0, 18, 0, 5, -150], () => g.travel++),
        O("Palette", "그림 그리기", [0, 7, 2]),
        O("Shirt", "스타일 바꾸기", [0, 4, 0, 10, -60]),
      ]),
  ],
];
const awards = [
  ["첫걸음", "스무 살 맞이하기", () => g.age >= 20],
  ["학사모", "대학 졸업하기", () => g.degree],
  ["평생의 약속", "결혼하기", () => g.married],
  ["내 집 마련", "주택 구입하기", () => g.homes],
  ["여행 수집가", "여행 5회", () => g.travel >= 5],
  ["만능인", "모든 능력치 90 이상", () => Math.min(...g.v.slice(0, 4)) >= 90],
  ["자산가", "순자산 10억 원 달성", () => worth() >= 100000],
  ["한길 인생", "한 직업으로 10년", () => g.years >= 10],
  ["여든 번째 봄", "80세 맞이하기", () => g.age >= 80],
];
function worth() {
  return g.v[4] + g.homes * 7600 + g.fund;
}
function end() {
  return g.age >= 80 || g.v[0] <= 0;
}
function ending() {
  return !g.v[0]
    ? "짧고 강렬했던 삶"
    : worth() >= 150000
      ? "경제적 자유를 이룬 삶"
      : g.married && g.v[1] >= 80
        ? "사랑으로 채운 삶"
        : g.travel >= 5
          ? "세상을 누빈 여행가"
          : g.years >= 20
            ? "한 분야의 거장"
            : g.v[1] >= 90
              ? "행복을 발견한 사람"
              : "나만의 속도로 걸어온 삶";
}
function act(o, annual = false) {
  if (end() || (!annual && !g.turns) || g.v[4] + (o.d[4] || 0) < 0) return;
  modal.close();
  const before = [...g.v],
    age = g.age;
  g.v = g.v.map((v, i) => v + (o.d[i] || 0));
  o.f?.();
  let detail = "";
  if (annual) {
    g.age++;
    g.turns = 2;
    g.years++;
    let income =
      ((jobs[g.job]?.[0] || 0) * (100 + Math.min(50, (g.years - 1) * 5))) /
        100 +
      400 * g.homes;
    if (g.job === "창업가") income += Math.floor(Math.random() * 4000) - 2500;
    income = Math.max(-g.v[4], Math.round(income));
    g.v[4] += income;
    g.v[0] -= g.age >= 60 ? 5 : g.age >= 40 ? 3 : 1;
    if (g.partner >= 0) g.v[1] += g.married ? 4 : 2;
    if (g.job === "대학생" && g.years === 4) {
      g.degree = true;
      detail += "대학 졸업 · ";
    }
    if (g.fund) {
      let r = Math.floor(Math.random() * 56) - 20;
      g.fund = Math.round(g.fund * (1 + r / 100));
      detail += "펀드 " + r + "% · ";
    }
    detail += "연간 순수입 " + money(income);
  } else g.turns--;
  g.v = g.v.map((v, i) => Math.max(0, Math.min(i === 4 ? Infinity : 100, v)));
  const got = awards
    .filter(([n, , test]) => !g.earned.includes(n) && test())
    .map((a) => a[0]);
  g.earned.push(...got);
  const change = g.v.map((v, i) => v - before[i]);
  g.log.unshift({ age, t: o.t, change, detail });
  render();
  toast(
    (got.length ? "🏆 " + got.join(", ") + " · " : "") +
      (annual
        ? g.age + "세 · " + detail
        : o.t + " 완료 · 남은 행동 " + g.turns + "회"),
  );
  if (annual) window.scrollTo({ top: 0, behavior: "smooth" });
}
function historyView() {
  show(
    "인생 기록",
    g.log
      .map((r) => entry(r.age + "세 · " + r.t, effects(r.change) + r.detail))
      .join("") || "<p>첫 선택을 하면 이곳에 기록됩니다.</p>",
  );
}
function badges() {
  show(
    "업적 " + g.earned.length + " / " + awards.length,
    awards
      .map(([n, d]) => entry((g.earned.includes(n) ? "🏆 " : "🔒 ") + n, d))
      .join(""),
  );
}
function edit(reset = false) {
  show(
    reset ? "새 인생 시작" : "프로필 편집",
    (reset ? "<p>현재 인생과 기록이 초기화됩니다.</p>" : "") +
      '이름<input maxlength="10" value="' +
      g.name +
      '">캐릭터<select>' +
      ["민준", "윤서", "도윤", "수아", "현우", "유진"]
        .map(
          (n, i) =>
            "<option " +
            (i === g.face ? "selected" : "") +
            ">" +
            n +
            " 스타일</option>",
        )
        .join("") +
      "</select>" +
      primary(reset ? "초기화하고 시작" : "저장", () => {
        const n = $("input").value.trim();
        if (!/^[가-힣a-zA-Z0-9 ]{1,10}$/.test(n))
          return (
            $("input").setCustomValidity(
              "한글, 영문, 숫자로 이름을 입력하세요.",
            ),
            $("input").reportValidity()
          );
        if (reset) g = fresh();
        g.name = n;
        g.face = $("select").selectedIndex;
        modal.close();
        render();
      }),
  );
}
document.oninput = (e) => e.target.setCustomValidity?.("");
function settings() {
  show(
    "설정",
    entry(
      "게임 방법",
      "주요 선택을 하면 1년이 흐릅니다. 그 전에 자유 행동을 최대 2회 할 수 있습니다. 남은 횟수는 이월되지 않습니다. 건강이 0이 되거나 80세에 도달하면 인생이 끝납니다.",
    ) +
      entry(
        "자동 저장",
        "매 선택이 이 브라우저에 저장됩니다. 매년 직업 수입이 정산되고 건강은 나이에 따라 1~5 감소합니다. 창업 수입은 변동될 수 있습니다.",
      ) +
      btn(
        "프로필 편집",
        icon("Pencil") + "프로필 편집",
        () => edit(),
        "choice",
      ) +
      btn(
        "저장",
        icon("Save") + "지금 저장",
        () => {
          save();
          modal.close();
          toast("저장했습니다");
        },
        "choice",
      ) +
      btn(
        "새 인생",
        icon("RotateCcw") + "새 인생 시작",
        () => edit(true),
        "choice",
      ),
  );
}
function render() {
  actions = [];
  save();
  $("#nav").innerHTML = [
    [
      "Gamepad2",
      "인생 게임",
      () => {
        modal.close();
        window.scrollTo(0, 0);
      },
    ],
    ["BookOpen", "인생 기록", historyView],
    ["Trophy", "업적", badges],
  ]
    .map(([n, t, f]) => btn(t, icon(n) + "<span>" + t + "</span>", f))
    .join("");
  $("#tools").innerHTML =
    btn("저장", icon("Save"), () => {
      save();
      toast("현재 인생을 저장했습니다");
    }) +
    btn(
      "효과음 " + (sound ? "끄기" : "켜기"),
      icon(sound ? "Volume2" : "VolumeX"),
      () => {
        sound = !sound;
        localStorage.sound = sound ? "on" : "off";
        render();
      },
    ) +
    btn("설정", icon("Settings"), settings);
  $("#profile").innerHTML =
    '<div class="panel"><div class="row identity"><span class="portrait">' +
    avatar(g.face) +
    '</span><div><div class="name">' +
    g.name +
    '</div><div class="sub">' +
    g.age +
    "세  ·  " +
    g.job +
    "</div></div>" +
    btn("프로필 편집", icon("Pencil"), () => edit()) +
    '</div><div class="money row">' +
    icon("Wallet") +
    "보유 자산<b>" +
    money(g.v[4]) +
    "</b></div>" +
    symbols
      .map(
        (n, i) =>
          '<div style="--color:' +
          colors[i] +
          '"><div class="stat row">' +
          icon(n) +
          labels[i] +
          "<b>" +
          g.v[i] +
          '</b></div><div class="bar"><div style="width:' +
          g.v[i] +
          '%"></div></div></div>',
      )
      .join("") +
    '</div><div class="panel"><h3 class="row">' +
    icon("Zap") +
    '자유 행동<span class="count">' +
    g.turns +
    ' / 2</span></h3><div class="grid">' +
    activities
      .map(([n, t, f], i) =>
        btn(
          t,
          '<span style="--color:' +
            colors[[2, 0, 3, 1, 4, 5][i]] +
            '">' +
            icon(n) +
            "</span>" +
            t,
          f,
          "",
          !g.turns || end(),
        ),
      )
      .join("") +
    "</div></div>";
  const ev = event();
  paint($("canvas"), 5 + Math.floor((g.age - 19) / 5));
  $("canvas").style.filter =
    "hue-rotate(" + [0, 20, -15, 40, -30][(g.age - 19) % 5] + "deg)";
  $("#scene").innerHTML =
    '<div class="tag">' +
    icon("MapPin") +
    '대한민국, 서울</div><div class="chapter">' +
    (end() ? "ENDING" : "CHAPTER " + String(g.age - 18).padStart(2, "0")) +
    "</div><h1>" +
    (end() ? ending() : ev.title) +
    "</h1>";
  $("#story").innerHTML = end()
    ? "<p>" +
      g.name +
      "님의 " +
      g.age +
      "세까지의 기록<br>마지막 직업 · " +
      g.job +
      "<br>순자산 · " +
      money(worth()) +
      "<br>달성 업적 · " +
      g.earned.length +
      "개<br>함께한 사람 · " +
      (names[g.partner] || "나 자신") +
      "</p>" +
      primary("인생 기록 돌아보기", historyView) +
      primary("새 인생 시작", () => edit(true))
    : '<p class="intro">' +
      ev.desc +
      "</p>" +
      ev.opts.map((o, i) => choice(o, i, () => act(o, true))).join("");
}
render();
