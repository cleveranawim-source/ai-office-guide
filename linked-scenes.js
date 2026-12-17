/* 저절로 이어지는 것들 — 연수 발표용 여덟 장면(여는 그림 · 장면 여섯 · 한눈 표).
 * 따라하기 쪽 페이지 linked.html과 같은 내용·같은 색(노랑 = 선생님이 하는 일, 하늘빛 = 저절로 닿는 곳, 점선 = 오가지 않는 것).
 * 누를 때마다(박자) 빛이 선 하나를 타고 가서 닿는 곳이 켜진다. 선은 장면 안 카드 자리를 재서 긋는다.
 * 사실의 정본: mjms-office docs/features.md 「보건실」·「학생 지각·조퇴·외출」·「알림장」·「전자칠판」, docs/contracts/wee-office-v1.md.
 * 화면 속 이름·번호는 지어낸 예시. 사용: window.LINKED_SCENES(D, { part: 8 }) */
(function () {
  "use strict";
  var css = document.createElement("style");
  css.textContent = `
  .lk-title{position:absolute;left:120px;top:84px;width:1680px;font:900 68px/1.18 var(--display);letter-spacing:-.03em;color:#fff}
  .lk-title em{font-style:normal;color:var(--glow)} .lk-title b{color:var(--new);font-weight:900}
  .lk-sub{position:absolute;left:122px;top:182px;width:1500px;font:500 28px/1.5 var(--body);color:#a9bfd9}
  .lk-sub b{color:#fff;font-weight:700}
  .lk-ic{width:34px;height:34px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
  .lk-wires{position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none}
  .lk-wires .base{fill:none;stroke:#1f3757;stroke-width:2.5;transition:stroke .6s}
  .lk-wires .base.on{stroke:#3d6ea6}
  .lk-wires .pulse{fill:none;stroke:#c5e6ff;stroke-width:6;stroke-linecap:round;stroke-dasharray:8 100;stroke-dashoffset:8;opacity:0;filter:drop-shadow(0 0 9px rgba(143,208,255,.95))}
  .lk-wires .pulse.back{stroke:#ffe3a6;filter:drop-shadow(0 0 9px rgba(245,165,36,.9))}
  .lk-left{position:absolute;left:120px;top:270px;width:600px;height:690px;display:flex;flex-direction:column;justify-content:center;gap:16px}
  .lk-right{position:absolute;left:1040px;top:270px;width:760px;height:690px;display:flex;flex-direction:column;justify-content:center;gap:16px}
  .lk-do{background:#0c1c31;border:2.5px solid var(--new);border-radius:26px;padding:24px 28px}
  .lk-do .lk-who{display:flex;align-items:center;gap:12px;color:var(--new);font:700 24px var(--body)}
  .lk-do .lk-entry{margin-top:14px;background:#040c18;border:1.5px solid #1f3757;border-radius:16px;padding:14px 18px;font:800 31px/1.35 var(--display);color:#fff}
  .lk-do .lk-entry small{display:block;font:500 22px/1.4 var(--body);color:#a3b8d1}
  .lk-do .lk-said{margin-top:14px;font:500 23px/1.45 var(--body);color:#a3b8d1} .lk-do .lk-said b{color:#fff}
  .lk-do.s{padding:16px 22px;border-radius:20px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 16px;align-items:center;opacity:.4;transition:opacity .45s}
  .lk-do.s.on{opacity:1}
  .lk-do.s .lk-ic{color:var(--new);grid-row:span 2} .lk-do.s b{font:800 27px/1.3 var(--display);color:#fff} .lk-do.s small{font:500 20px/1.35 var(--body);color:#a3b8d1}
  .lk-state{margin-top:16px;display:grid;font:700 24px var(--body)}
  .lk-state>*{grid-area:1/1;display:flex;align-items:center;gap:10px;transition:opacity .4s,transform .5s cubic-bezier(.16,1,.3,1)}
  .lk-state .lk-wait{color:#a3b8d1} .lk-state .lk-ok{color:#5fd39a;opacity:0;transform:translateY(8px)}
  .lk-state.on .lk-wait{opacity:0} .lk-state.on .lk-ok{opacity:1;transform:none}
  .lk-d{display:grid;grid-template-columns:52px minmax(0,1fr);gap:2px 18px;background:#0c1c31;border:2px solid #1f3757;border-radius:22px;padding:16px 22px;opacity:.34;transition:opacity .5s,border-color .5s}
  .lk-d.on{opacity:1;border-color:#3d6ea6}
  .lk-d>img{width:52px;height:52px;border-radius:13px;background:#fff;padding:5px;grid-row:span 3}
  .lk-d .lk-to{display:flex;justify-content:space-between;gap:12px;font:700 22px var(--body);color:var(--glow)} .lk-d .lk-to small{font:500 19px var(--body);color:#7d94b0}
  .lk-d b{font:800 28px/1.3 var(--display);color:#fff} .lk-d>span{font:500 23px/1.4 var(--body);color:#cddbec}
  .lk-d .lk-btn{grid-column:2;justify-self:start;margin-top:8px;font:800 22px var(--body);padding:8px 24px;border-radius:12px;background:var(--glow);color:#06121f;transition:background .3s}
  .lk-d .lk-btn .y{display:none} .lk-d .lk-btn.on{background:#5fd39a} .lk-d .lk-btn.on .n{display:none} .lk-d .lk-btn.on .y{display:inline}
  .lk-d.paper{background:#f6f9fc;border-color:#f6f9fc;grid-template-columns:minmax(0,1fr) auto;align-items:center}
  .lk-d.paper .lk-to{color:#295c9e} .lk-d.paper .lk-to small{color:#55677f} .lk-d.paper b{color:#0e1c30} .lk-d.paper>span{color:#55677f}
  .lk-d.paper>div{display:grid;gap:2px} .lk-d.paper>div>span{font:500 23px/1.4 var(--body);color:#55677f}
  .lk-d.paper .qr{width:104px;height:104px} .lk-d.paper .lk-btn{grid-column:auto;margin:0;background:#163d73;color:#fff;font-size:26px;padding:16px 26px;border-radius:14px} .lk-d.paper .lk-btn.on{background:#1f8a5a}
  .lk-phone{align-self:center;width:470px;background:#f6f9fc;color:#0e1c30;border-radius:38px;border:9px solid #1b2c44;padding:22px 20px 16px}
  .lk-phone .lk-bar{display:flex;justify-content:space-between;align-items:baseline;padding:0 6px 10px;border-bottom:1.5px solid #dbe3ec}
  .lk-phone .lk-bar b{font:800 27px var(--display)} .lk-phone .lk-bar small{font:500 18px var(--body);color:#55677f}
  .lk-phone li{list-style:none;display:grid;gap:1px;padding:12px 8px;border-bottom:1.5px solid #e6ecf3;border-radius:12px;opacity:.28;transition:opacity .5s}
  .lk-phone ul{margin:0;padding:0} .lk-phone li.on{opacity:1} .lk-phone li:last-child{border-bottom:0}
  .lk-phone li small{font:700 18px var(--body);color:#295c9e} .lk-phone li span{font:700 24px/1.35 var(--body)} .lk-phone li i{font:500 18px var(--body);font-style:normal;color:#55677f}
  .lk-phone.lk-shots{width:310px;padding:0;overflow:hidden;display:grid;border-radius:34px;background:#f2f5f9}
  .lk-shots img{grid-area:1/1;width:100%;height:auto;display:block;opacity:0;transition:opacity .45s} .lk-shots img.on{opacity:1}
  .lk-url{align-self:center;font:700 24px var(--body);color:var(--glow)}
  .lk-tv{display:grid;grid-template-columns:330px minmax(0,1fr);gap:22px;align-items:center;opacity:.34;transition:opacity .5s}
  .lk-tv.on{opacity:1}
  .lk-tv .lk-scr{width:330px;height:186px;border-radius:12px;border:6px solid #1b2c44;background:#0c1f3d;overflow:hidden;position:relative}
  .lk-tv .lk-scr img{width:100%;height:100%;object-fit:cover;display:block}
  .lk-tv .lk-clock{position:absolute;inset:0;display:grid;place-content:center;text-align:center;padding-top:46px;color:#fff;font:800 50px/1 var(--display)} .lk-tv .lk-clock small{display:block;font:700 15px var(--body);margin-bottom:4px}
  .lk-tv .lk-memo{position:absolute;top:8px;right:8px;width:158px;background:#ffe14a;color:#1d1a05;padding:6px 9px;transform:rotate(-.6deg);font:800 14px/1.35 var(--body)} .lk-tv .lk-memo small{display:block;font:500 11px var(--body);color:#5b5210}
  .lk-tv h4{margin:0;font:800 28px/1.3 var(--display);color:#fff} .lk-tv p{margin:4px 0 0;font:500 22px/1.4 var(--body);color:#a3b8d1}
  .lk-stays{position:absolute;left:120px;top:968px;width:1420px;display:flex;align-items:center;gap:14px;padding:14px 22px;border:2px dashed #33506f;border-radius:20px;font:500 23px var(--body);color:#a3b8d1;background:rgba(6,18,31,.9)}
  .lk-stays .lk-ic{width:28px;height:28px;color:#7d94b0} .lk-stays b{color:#fff;font-weight:800;margin-right:4px}
  .lk-stays span{border:1.5px solid #1f3757;border-radius:999px;padding:4px 16px;color:#fff;background:#040c18;font-weight:700}
  .lk-stays em{font-style:normal;margin-left:auto}
  .lk-sky{position:absolute;left:1010px;top:150px;width:800px;height:744px;overflow:visible}
  .lk-sky .link{stroke:#2c5486;stroke-width:1.5;fill:none}
  .lk-sky .run{stroke:#c5e6ff;stroke-width:3;stroke-linecap:round;fill:none;stroke-dasharray:9 100;stroke-dashoffset:9;filter:drop-shadow(0 0 5px rgba(143,208,255,.9));animation:lk-orbit 4.6s linear infinite}
  .lk-sky .r2{animation-delay:-.9s}.lk-sky .r3{animation-delay:-1.9s}.lk-sky .r4{animation-delay:-2.8s}.lk-sky .r5{animation-delay:-3.7s}.lk-sky .r6{animation-delay:-4.6s}
  @keyframes lk-orbit{0%{stroke-dashoffset:9}45%,100%{stroke-dashoffset:-101}}
  .lk-sky .halo{fill:rgba(143,208,255,.12)} .lk-sky .core{fill:#10243e;stroke:var(--glow);stroke-width:1.5} .lk-sky use,.lk-sky .gl{color:#c5e6ff}
  .lk-sky text{fill:#fff;font:800 15px var(--display);text-anchor:middle;paint-order:stroke;stroke:#06121f;stroke-width:6px;stroke-linejoin:round} .lk-sky text.sub{fill:#a3b8d1;font:500 11.5px var(--body)}
  .lk-sky .lk-hub rect{fill:#fff} .lk-sky .lk-hub circle{fill:none;stroke:rgba(143,208,255,.35)} .lk-sky .lk-hub text{font:900 17px var(--display);paint-order:stroke;stroke:#06121f;stroke-width:6px;stroke-linejoin:round}
  .lk-big{position:absolute;left:120px;top:250px;width:900px;font:900 124px/1.1 var(--display);letter-spacing:-.035em;color:#fff}
  .lk-big em{font-style:normal;color:var(--glow)} .lk-big b{color:var(--new);font-weight:900}
  .lk-lede{position:absolute;left:124px;top:560px;width:820px;font:500 32px/1.55 var(--body);color:#cfe0f3} .lk-lede b{color:#fff}
  .lk-leg{position:absolute;left:124px;top:780px;display:flex;gap:34px;font:600 25px var(--body);color:#a3b8d1}
  .lk-leg span{display:inline-flex;align-items:center;gap:12px} .lk-leg i{width:18px;height:18px;border-radius:50%}
  .lk-leg .a i{background:var(--new)} .lk-leg .g i{background:var(--glow)} .lk-leg .l i{border:2px dashed #7d94b0;border-radius:5px}
  .lk-table{position:absolute;left:120px;top:246px;width:1680px;display:grid;gap:14px}
  .lk-row{display:grid;grid-template-columns:330px minmax(0,1fr) minmax(0,.8fr);gap:26px;align-items:center;background:#0c1c31;border:2px solid #1f3757;border-radius:22px;padding:18px 28px}
  .lk-row h4{margin:0;display:flex;align-items:center;gap:14px;font:800 31px var(--display);color:#fff} .lk-row h4 .lk-ic{color:var(--glow)}
  .lk-row p{margin:0;font:500 23px/1.4 var(--body);color:#cddbec} .lk-row p.no{color:#a3b8d1}
  .lk-row p::before{display:block;font:700 17px var(--body);margin-bottom:2px} .lk-row p.go::before{content:"오가는 것";color:var(--glow)} .lk-row p.no::before{content:"오가지 않는 것";color:#7d94b0}
  `;
  document.head.appendChild(css);

  var PATHS = {
    health: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
    talk: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z"/><path d="M8.5 9h7M8.5 12h4.5"/>',
    gate: '<path d="M3 20.5h18M5.5 20.5V5.5A1.5 1.5 0 0 1 7 4h7.5v16.5M14.5 7.5l4 1.5v11.5"/><path d="M11 12.5v.01"/>',
    news: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M9.5 7.5h5M9.5 11h5M9.5 14.5h3M11 18.5h2"/>',
    board: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8.5 20.5h7M12 17v3.5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2"/>',
    pen: '<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M14.5 6l3 3"/>',
    clip: '<rect x="5" y="4.5" width="14" height="16.5" rx="2.5"/><path d="M9 4.5V3h6v1.5M8.5 13l2.5 2.5 4.5-5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    box: '<path d="M3.5 8.5l8.5-4.5 8.5 4.5v8L12 21l-8.5-4.5z"/><path d="M3.5 8.5L12 13l8.5-4.5M12 13v8"/>',
    swap: '<path d="M4 8.5h14l-3.5-3.5M20 15.5H6l3.5 3.5"/>',
    letter: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7.5l8.5 6 8.5-6"/>'
  };
  function ic(n) { return '<svg class="lk-ic" viewBox="0 0 24 24">' + PATHS[n] + "</svg>"; }
  var SYM = '<img src="img/symbol-128.png" alt="">';
  function push(id, to, when, title, body, extra) {
    return '<div class="lk-d" id="' + id + '">' + SYM + '<p class="lk-to"><span>' + to + "</span><small>" + when + "</small></p><b>" + title + "</b><span>" + body + "</span>" + (extra || "") + "</div>";
  }
  function src(id, icon, who, entry, sub, tail) {
    return '<div class="lk-do" id="' + id + '"><p class="lk-who" style="margin:0">' + ic(icon) + who + '</p><p class="lk-entry">' + entry + "<small>" + sub + "</small></p>" + (tail || "") + "</div>";
  }
  function small(id, icon, title, sub) { return '<div class="lk-do s" id="' + id + '">' + ic(icon) + "<b>" + title + "</b><small>" + sub + "</small></div>"; }
  function state(id, wait, ok) { return '<div class="lk-state" id="' + id + '"><p class="lk-wait">' + wait + '</p><p class="lk-ok">' + ic("check") + ok + "</p></div>"; }
  function stays(list, note) { return '<p class="lk-stays" style="margin:0">' + ic("lock") + "<b>오가지 않는 것</b>" + list.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "<em>" + note + "</em></p>"; }
  function qr() {
    var s = 7, out = "";
    function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    function eye(x, y) { return '<path fill="#0e1c30" d="M' + x + " " + y + 'h7v7h-7z"/><path fill="#f6f9fc" d="M' + (x + 1) + " " + (y + 1) + 'h5v5h-5z"/><path fill="#0e1c30" d="M' + (x + 2) + " " + (y + 2) + 'h3v3h-3z"/>'; }
    for (var y = 0; y < 21; y++) for (var x = 0; x < 21; x++) {
      var corner = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      if (!corner && rnd() > .52) out += '<path fill="#0e1c30" d="M' + x + " " + y + 'h1v1h-1z"/>';
    }
    return '<svg class="qr" viewBox="0 0 21 21">' + out + eye(0, 0) + eye(14, 0) + eye(0, 14) + "</svg>";
  }

  // 장면 여섯: left·right는 카드 HTML, steps는 박자마다 흐를 선(from → to, back이면 노란 빛으로 되돌아옴)과 켤 것
  var FLOWS = [
    {
      id: "lkNurse", label: "이어짐 · 보건일지", min: 0.8,
      title: "<b>보건일지</b>에 적으면, <em>담임과 교과 선생님이 압니다</em>",
      sub: "누구에게 알릴지는 AI 교무실이 <b>그 시각 시간표</b>로 찾습니다. 수업 교체가 있었다면 실제로 들어간 선생님께.",
      left: src("lk-n-src", "health", "보건실 · 보건일지", "2-3-12 입실", "10:12 · 2교시 수업 중", '<p class="lk-said">보건 선생님이 하는 일은 <b>방문 기록 하나</b>입니다.</p>' + state("lk-n-st", "침상안정 · 선생님 확인 전", "침상안정 · 선생님이 확인함")),
      right: push("lk-n-1", "담임 선생님", "휴대폰 · PC", "[보건실 입실] 2-3-12", "10:12 · 2교시 수업 중에 보건실에 들어왔어요.") +
        push("lk-n-2", "그 교시 교과 선생님", "수업 중 · 시작 5분 전", "[보건실 퇴실] 2-3-12 보건실에서 나갔어요", "10:31 · 2교시") +
        push("lk-n-3", "누워서 쉬게 되면", "담임 · 그 시간 선생님", "[침상안정 확인] 2-3-12", "10:20부터 보건실에서 쉬고 있어요.", '<span class="lk-btn" id="lk-n-b"><span class="n">확인</span><span class="y">확인함</span></span>') +
        push("lk-n-4", "하루가 끝나면", "담임 · 오후 4시 뒤", "[보건실 오늘] 2-3 3번 다녀갔어요", "우리 반이 오늘 몇 번 찾았는지 한 줄로."),
      steps: [
        { from: "lk-n-src", to: "lk-n-1", on: ["lk-n-1"] }, { from: "lk-n-src", to: "lk-n-2", on: ["lk-n-2"] }, { from: "lk-n-src", to: "lk-n-3", on: ["lk-n-3"] },
        { from: "lk-n-3", to: "lk-n-src", back: true, press: "lk-n-b", on: ["lk-n-st"] }, { from: "lk-n-src", to: "lk-n-4", on: ["lk-n-4"] }
      ],
      stays: stays(["학생 이름", "증상", "처치 내용"], "알림에는 학년-반-번호뿐"),
      notes: "여기서부터는 <b>저절로 이어지는 것들</b>입니다. 첫째는 보건일지. 보건 선생님은 보건일지에 평소처럼 방문을 적을 뿐이고, 누구에게 알릴지는 AI 교무실이 그 시각 시간표를 보고 찾습니다. 한 번 누를 때마다 빛이 하나씩 갑니다 — ① 담임 ② 그 교시 교과 선생님(수업 중이거나 시작 5분 전일 때, 수업 교체가 있었다면 실제로 들어간 선생님) ③ 침상안정이면 [확인] 단추가 달린 알림 ④ 선생님이 [확인]을 누르면 보건일지로 「확인함」이 돌아갑니다(노란 빛) ⑤ 하루가 끝나면 담임께 그날 다녀간 횟수. 마지막 줄을 꼭 짚어 주세요: <b>이름·증상·처치는 보건일지 밖으로 나가지 않고</b> 알림에는 학년-반-번호뿐입니다."
    },
    {
      id: "lkWee", label: "이어짐 · 위노트", min: 0.8,
      title: "<b>위노트</b>로 상담을 잡으면, <em>동의 요청이 먼저 갑니다</em>",
      sub: "학생을 부르기 전에 그 시간 <b>교과 선생님께 동의 요청</b>, <b>담임 선생님께는 안내</b>. 동의하면 상담을 진행합니다.",
      left: src("lk-w-src", "talk", "상담실 · 위노트", "3월 8일(월) 3교시 · 20307", "날짜 · 교시 · 학번만 고릅니다", state("lk-w-st", "동의를 기다리는 중", "박수학 선생님 동의 · 상담 진행")),
      right: push("lk-w-1", "그 교시 교과 선생님", "먼저 · 동의 요청", "상담 동의 요청", "3월 8일(월) 3교시 20307 학생 상담에 동의해 주세요", '<span class="lk-btn" id="lk-w-b"><span class="n">동의</span><span class="y">동의함</span></span>') +
        push("lk-w-2", "담임 선생님", "안내", "상담 안내", "3월 8일(월) 3교시 20307 학생이 상담실에서 상담을 받습니다"),
      steps: [
        { from: "lk-w-src", to: "lk-w-1", shift: -12, on: ["lk-w-1"] }, { from: "lk-w-src", to: "lk-w-2", on: ["lk-w-2"] },
        { from: "lk-w-1", to: "lk-w-src", shift: 12, back: true, press: "lk-w-b", on: ["lk-w-st"] }
      ],
      stays: stays(["학생 이름", "상담 내용", "사유", "위기 정보"], "알림에는 날짜·교시·학번뿐"),
      notes: "둘째는 상담실의 <b>위노트</b>. 상담 선생님이 날짜·교시·학번을 고르면, <b>학생을 부르기 전에</b> ① 그 시간 교과 선생님께 「상담 동의 요청」이 먼저 가고 ② 담임 선생님께는 「상담 안내」가 갑니다. ③ 교과 선생님이 [동의]를 누르면 상담 선생님께 바로 돌아가고(노란 빛), 그 뒤에 상담을 진행합니다. 단추는 [동의] 하나뿐입니다. 그 사이 수업 교체가 생기면 그날 아침 새로 맡은 선생님께 다시 갑니다. <b>학생 이름·상담 내용·사유는 상담실 PC에만</b> 남고 알림에는 날짜·교시·학번뿐입니다."
    },
    {
      id: "lkPass", label: "이어짐 · 지각·조퇴·외출", min: 0.8,
      title: "<b>조퇴 한 줄</b>이면, <em>교실·가정·수위실이 함께 압니다</em>",
      sub: "종이 조퇴증을 쓰고, 교과 선생님께 말하고, 수위실에 전화하던 일이 <b>담임의 한 줄</b>로 끝납니다.",
      left: src("lk-p-src", "pen", "담임 선생님 · 지각·조퇴·외출", "2-3 7번 김하늘 · 조퇴", "오늘 13:20에 나감", '<p class="lk-said">적는 것은 <b>반·번호·종류·시각·사유</b>.</p>' + state("lk-p-st", "아직 교문을 나가지 않음", "13:21 나감 · 수위실에서 찍음")),
      right: push("lk-p-1", "남은 시간 교과 선생님", "그날 실제 시간표로", "2-3 7번 김하늘 조퇴", "5교시부터 수업에 없어요") +
        '<div class="lk-d paper" id="lk-p-2"><div><p class="lk-to"><span>학생과 보호자 · 확인증</span></p><b>명지중학교 조퇴 확인</b><span>2학년 3반 7번 김*늘 · 오늘 13:20 나감 · 담임 확인</span></div>' + qr() + "</div>" +
        '<div class="lk-d paper" id="lk-p-3"><div><p class="lk-to"><span>수위실 · 오늘 명단</span></p><b>13:20 조퇴</b><span>2-3 7번 김*늘</span></div><span class="lk-btn" id="lk-p-b"><span class="n">나감</span><span class="y">13:21 나감</span></span></div>',
      steps: [
        { from: "lk-p-src", to: "lk-p-1", on: ["lk-p-1"] }, { from: "lk-p-src", to: "lk-p-2", on: ["lk-p-2"] }, { from: "lk-p-src", to: "lk-p-3", on: ["lk-p-3"] },
        { from: "lk-p-3", to: "lk-p-src", shift: 12, back: true, press: "lk-p-b", on: ["lk-p-st"] }
      ],
      stays: stays(["사유"], "담임 화면에만 · 수위실·확인증의 이름은 가려짐"),
      notes: "셋째는 <b>지각·조퇴·외출</b>. 담임이 한 줄 적으면 ① 남은 시간 교과 선생님께 「5교시부터 수업에 없어요」 ② 학생·보호자에게는 확인증(주소나 QR — 종이 조퇴증 대신 자기 휴대폰으로 보여 줍니다) ③ 수위실에는 로그인 없는 오늘 명단. ④ 수위실에서 큰 [나감] 단추를 누르면 나간 시각이 담임 화면에도 찍힙니다(노란 빛). <b>사유는 담임 화면에만</b> 보이고, 수위실·확인증의 이름은 가려집니다. 공식 출결은 지금처럼 나이스에 적습니다."
    },
    {
      id: "lkNews", label: "이어짐 · 알림장", min: 0.7,
      title: "하던 일을 하면, <em>학부모 <b>알림장</b>이 채워집니다</em>",
      sub: "알림장을 따로 쓰는 분은 없습니다. 하던 일 가운데 <b>공개해도 되는 것만</b> 로그인 없는 알림장으로 나갑니다.",
      left: small("lk-s-1", "letter", "가정통신문 「올리기」", "홈페이지 글을 읽어 온 초안을 담당 선생님이 확인") + small("lk-s-2", "cal", "학사일정에 「알림장에 공개」 체크", "체크한 일정만 나갑니다") +
        small("lk-s-3", "box", "분실물 함에 넣기", "사진 한 장과 주운 곳") + small("lk-s-4", "swap", "수업 교체 확정", "두 선생님이 수락을 마치면"),
      right: '<div class="lk-phone lk-shots" id="lk-s-ph"><img data-shot="today" class="on" src="img/news/today.jpg" alt=""><img data-shot="letter" src="img/news/letter.jpg" alt=""><img data-shot="cal" src="img/news/cal.jpg" alt=""><img data-shot="lost" src="img/news/lost.jpg" alt=""><img data-shot="tt" src="img/news/tt.jpg" alt=""></div><p class="lk-url" style="margin:0">mjms-news.vercel.app · 실제 화면</p>',
      steps: [
        { from: "lk-s-1", to: "lk-s-ph", on: ["lk-s-1"], shot: "letter" }, { from: "lk-s-2", to: "lk-s-ph", on: ["lk-s-2"], shot: "cal" },
        { from: "lk-s-3", to: "lk-s-ph", on: ["lk-s-3"], shot: "lost" }, { from: "lk-s-4", to: "lk-s-ph", on: ["lk-s-4"], shot: "tt" }
      ],
      stays: stays(["올리기 전 초안", "선생님 이름", "교체 사유", "분실물 특징 칸"], "특징 칸은 주인 확인용이라 교직원만"),
      notes: "넷째는 학부모·학생이 보는 <b>알림장</b>(mjms-news.vercel.app, 로그인 없음). 알림장을 따로 쓰는 분은 없습니다. ① 가정통신문 초안 카드에서 「올리기」 ② 학사일정에 「알림장에 공개」 체크 ③ 분실물 함에 넣기 ④ 수업 교체 확정 — 선생님들이 하던 일이 그대로 알림장 한 칸씩이 됩니다. 급식은 나이스에서 저절로 옵니다. 오른쪽 휴대폰은 <b>실제 알림장 화면</b>이고, 누를 때마다 그 일이 나가는 탭(가정통신문·일정·분실물·시간표)으로 바뀝니다. <b>초안·선생님 이름·교체 사유·분실물 특징 칸은 나가지 않습니다</b>."
    },
    {
      id: "lkBoard", label: "이어짐 · 전자칠판", min: 0.7,
      title: "정해 두면, <em>교실 <b>전자칠판</b>이 스스로 바뀝니다</em>",
      sub: "칠판에 직접 보내는 안내도 있지만, 대부분은 <b>다른 일을 하면 따라옵니다</b>.",
      left: small("lk-b-1", "swap", "수업 교체 확정", "신청하고 수락한 것이 전부") + '<div style="height:98px"></div>' + small("lk-b-2", "cal", "고사 시간표 · 담임 카드 저장", "결시·별도 고사실은 담임이 휴대폰에서") + '<div style="height:98px"></div>' + small("lk-b-3", "box", "분실물 함에 넣기", "알림장에 나간 그 사진 그대로"),
      right: '<div class="lk-tv" id="lk-b-d1"><div class="lk-scr"><p class="lk-clock"><span><small>2학년 3반</small>8:45</span></p><p class="lk-memo"><small>오늘 바뀐 수업</small>3교시 과학→국어<br>(2학년 3반 교실)</p></div><div><h4>아침 8시 45분, 그 반 칠판</h4><p>귀퉁이 쪽지 · 과목과 교실만</p></div></div>' +
        '<div class="lk-tv" id="lk-b-d2"><div class="lk-scr"><img src="img/board/exam.jpg" alt=""></div><div><h4>고사 시간, 그 교실 칠판</h4><p>「고사 화면」 · 저장하면 2초 안쪽</p></div></div>' +
        '<div class="lk-tv" id="lk-b-d3"><div class="lk-scr"><img src="img/board/lunch.jpg" alt=""></div><div><h4>점심시간, 모든 교실 칠판</h4><p>분실물 띠 · 사진과 보관 장소</p></div></div>',
      steps: [
        { from: "lk-b-1", to: "lk-b-d1", on: ["lk-b-1", "lk-b-d1"] }, { from: "lk-b-2", to: "lk-b-d2", on: ["lk-b-2", "lk-b-d2"] }, { from: "lk-b-3", to: "lk-b-d3", on: ["lk-b-3", "lk-b-d3"] }
      ],
      stays: stays(["선생님 이름", "교체 사유"], "학생이 보는 화면이라 쪽지에는 과목과 교실만"),
      notes: "다섯째는 교실 <b>전자칠판</b>. ① 수업 교체가 확정되면 아침 8시 45분 그 반 칠판 귀퉁이에 「오늘 바뀐 수업」 쪽지 ② 고사 시간표와 담임 카드를 저장하면 고사 시간에 「고사 화면」 ③ 분실물 함에 넣으면 점심시간 모든 교실 칠판에 분실물 띠. 교실에 가서 켜거나 붙일 것이 없습니다. 비 오는 날 체육 장소를 고르면 그 반 칠판 쪽지와 담임 넵이 함께 가는 것도 같은 식입니다. 학생이 보는 화면이라 <b>선생님 이름·교체 사유는 싣지 않습니다</b>."
    },
    {
      id: "lkRecord", label: "이어짐 · 생기부 점검", min: 0.8,
      title: "<b>수정 요청</b>을 적으면, <em>알림도 점검표도 따라옵니다</em>",
      sub: "메뉴 「생기부 점검」의 <b>「적기」에 한 번</b>. 고칠 선생님께 알림이 가고, 내 2·3차 점검표에 저절로 들어갑니다.",
      left: src("lk-r-src", "clip", "점검하는 선생님 · 「적기」", "2차 · 3학년 2반 15번 · 교과세특(국어)", "학생은 학년·반·번호로만 적습니다", state("lk-r-st", "고침을 기다리는 중", "「생기부 고침 1건」 도착 · 다시 보고 [확인]")),
      right: push("lk-r-1", "고칠 선생님", "넵 알림 · 건수만", "생기부 수정 요청 1건", "고쳐 주실 생기부 수정 요청이 1건 있어요.", '<span class="lk-btn" id="lk-r-b"><span class="n">고침</span><span class="y">고침 누름</span></span>') +
        '<div class="lk-d paper" id="lk-r-2"><div><p class="lk-to" style="margin:0"><span>내 2차 점검표</span><small>볼 때마다 지금 것으로</small></p><b>15번 교과세특(국어): 문장 끝 마침표 빠짐</b><span>내 2차 수정 요청 1건 · 자동으로 들어가요 · 한글 파일로</span></div></div>',
      steps: [
        { from: "lk-r-src", to: "lk-r-1", shift: -12, on: ["lk-r-1"] }, { from: "lk-r-src", to: "lk-r-2", on: ["lk-r-2"] },
        { from: "lk-r-1", to: "lk-r-src", shift: 12, back: true, press: "lk-r-b", on: ["lk-r-st"] }
      ],
      stays: stays(["학생 이름", "요청 글", "적은 분 이름"], "알림에는 건수만"),
      notes: "여섯째는 <b>생기부 점검</b>. 점검하다 고칠 곳을 보면 「적기」에 한 번 적습니다. ① 고칠 선생님께 넵으로 「생기부 수정 요청 1건」이 가고 메뉴 옆에 빨간 숫자가 뜹니다 ② 내가 낼 2·3차 점검표에는 그 요청이 저절로 들어가, 학교 양식 한글 파일로 받아 내면 됩니다 ③ 고칠 선생님이 NEIS에서 고치고 [고침]을 누르면 적은 분께 「생기부 고침 1건」이 돌아오고(노란 빛), 다시 보고 [확인]을 누르면 끝납니다. <b>알림에는 건수만</b> 실리고, 요청 글은 적은 분과 고칠 분만 메뉴 안에서 봅니다. 학생 이름은 어디에도 저장하지 않습니다 — 학년·반·번호로만."
    }
  ];

  var SKY = '<svg class="lk-sky abs" viewBox="0 0 400 372">' +
    '<path class="link" d="M200 182 L72 74"/><path class="link" d="M200 182 L330 66"/><path class="link" d="M200 182 L344 244"/><path class="link" d="M200 182 L200 312"/><path class="link" d="M200 182 L56 240"/><path class="link" d="M200 182 L200 40"/>' +
    '<path class="run r1" pathLength="100" d="M72 74 L200 182"/><path class="run r2" pathLength="100" d="M330 66 L200 182"/><path class="run r3" pathLength="100" d="M200 182 L344 244"/><path class="run r4" pathLength="100" d="M200 182 L200 312"/><path class="run r5" pathLength="100" d="M200 182 L56 240"/><path class="run r6" pathLength="100" d="M200 40 L200 182"/>' +
    '<g class="lk-hub"><circle cx="200" cy="182" r="52"/><rect x="170" y="152" width="60" height="60" rx="16"/><image href="img/symbol-128.png" x="179" y="161" width="42" height="42"/><text x="200" y="232">AI 교무실</text></g>' +
    [["health", 72, 74, "보건일지", "보건실"], ["talk", 330, 66, "위노트", "상담실"], ["gate", 344, 244, "수위실", "지각·조퇴·외출"], ["news", 200, 312, "알림장", "학부모·학생"], ["board", 56, 240, "전자칠판", "교실"], ["clip", 200, 40, "생기부 점검", "수정 요청 · 점검표"]].map(function (s) {
      return '<g class="star"><circle class="halo" cx="' + s[1] + '" cy="' + s[2] + '" r="28"/><circle class="core" cx="' + s[1] + '" cy="' + s[2] + '" r="19"/><svg class="gl" x="' + (s[1] - 11) + '" y="' + (s[2] - 11) + '" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + PATHS[s[0]] + '</svg><text x="' + s[1] + '" y="' + (s[2] + 42) + '">' + s[3] + '</text><text class="sub" x="' + s[1] + '" y="' + (s[2] + 58) + '">' + s[4] + "</text></g>";
    }).join("") + "</svg>";

  var ROWS = [
    ["health", "보건일지", "학년-반-번호, 들어온·나간 시각, 침상안정 여부", "학생 이름, 증상, 처치 내용"],
    ["talk", "위노트", "날짜, 교시, 학번, 교과 선생님의 동의 여부", "학생 이름, 상담 내용, 사유, 위기 정보"],
    ["gate", "수위실 · 확인증", "학년-반-번호, 가린 이름, 종류, 나가고 돌아온 시각", "사유, 온전한 이름"],
    ["news", "알림장", "올린 가정통신문, 공개 체크한 일정, 급식, 분실물, 바뀐 과목", "초안, 선생님 이름, 교체 사유, 분실물 특징 칸"],
    ["board", "전자칠판", "바뀐 교시의 과목과 교실, 고사 시간표, 분실물 사진", "선생님 이름, 교체 사유"],
    ["clip", "생기부 점검", "알림에는 건수, 점검표에는 내가 적은 요청(학년·반·번호)", "학생 이름, 알림 속 요청 글과 적은 분 이름"]
  ];

  window.LINKED_SCENES = function (D, o) {
    var E = D.E, NS = "http://www.w3.org/2000/svg";

    D.add({
      id: "lkIntro", part: o.part, label: "저절로 이어지는 것들", kind: "dark", min: 0.7, isNew: true, trans: "zoom",
      notes: "AI 교무실의 가장 큰 강점은 기능 하나하나가 아니라 <b>서로 이어져 있다</b>는 점입니다. 보건실의 보건일지, 상담실의 위노트, 수위실, 학부모 알림장, 교실 전자칠판, 그리고 생기부 점검이 AI 교무실 하나로 이어져 있어서, 선생님은 평소 하던 일 한 가지만 하면 됩니다. 알아야 할 분께 <b>필요한 만큼만</b> 전해집니다. 다음 여섯 장면에서 노랑은 선생님이 하는 일, 하늘빛은 저절로 닿는 곳, 점선은 오가지 않는 것입니다. 같은 내용을 따라하기 안내의 「저절로 이어지는 것들」에서 직접 눌러 볼 수 있습니다.",
      html: '<h2 class="lk-big"><b>한 번</b> 적으면,<br><em>나머지는 저절로</em></h2>' +
        '<p class="lk-lede" style="margin:0">보건실·상담실·수위실·교실 칠판·학부모 알림장이 <b>AI 교무실 하나로 이어져</b> 있습니다. 알아야 할 분께, <b>필요한 만큼만</b>.</p>' +
        '<p class="lk-leg" style="margin:0"><span class="a"><i></i>선생님이 하는 일</span><span class="g"><i></i>저절로 닿는 곳</span><span class="l"><i></i>오가지 않는 것</span></p>' + SKY,
      build: function (el, A) {
        return [
          function (A) {
            A.kinetic(".lk-big", { delay: 150, each: 40 });
            A.go(".lk-sky", [{ opacity: 0, transform: "scale(.86)" }, { opacity: 1, transform: "none" }], { d: 1200, delay: 350, e: E.out });
            A.stagger(".lk-sky .star", [{ opacity: 0 }, { opacity: 1 }], { d: 600, delay: 900, each: 140 });
            A.rise(".lk-lede", { delay: 900 });
            A.go(".lk-leg", [{ opacity: 0 }, { opacity: 0 }], { d: 1 });
          },
          function (A) { A.go(".lk-leg", [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { d: 600, e: E.out }); A.sfx("pop", { v: 0.08 }); }
        ];
      }
    });

    FLOWS.forEach(function (f, fi) {
      D.add({
        id: f.id, part: o.part, label: f.label, kind: "dark", min: f.min, isNew: true, trans: fi ? "push" : "whip", notes: f.notes,
        html: '<h2 class="lk-title">' + f.title + '</h2><p class="lk-sub" style="margin:0">' + f.sub + "</p>" +
          '<svg class="lk-wires" viewBox="0 0 1920 1080"></svg><div class="lk-left">' + f.left + '</div><div class="lk-right">' + f.right + "</div>" + f.stays,
        build: function (el, A) {
          var svg = A.$(".lk-wires");
          function at(node) { // 무대(1920×1080) 좌표로 잰 자리 — 장면이 줄어 있거나 넘어가는 중이어도 같은 값
            var R = el.getBoundingClientRect(), r = node.getBoundingClientRect(), k = R.width / 1920 || 1;
            return { l: (r.left - R.left) / k, r: (r.right - R.left) / k, cy: ((r.top + r.bottom) / 2 - R.top) / k };
          }
          var wires = f.steps.map(function (s) {
            var base = document.createElementNS(NS, "path"), pulse = document.createElementNS(NS, "path");
            base.setAttribute("class", "base"); pulse.setAttribute("class", "pulse" + (s.back ? " back" : "")); pulse.setAttribute("pathLength", "100");
            svg.appendChild(base); svg.appendChild(pulse);
            return { s: s, base: base, pulse: pulse };
          });
          function draw() {
            wires.forEach(function (w) {
              var a = at(el.querySelector("#" + w.s.from)), b = at(el.querySelector("#" + w.s.to)), sh = w.s.shift || 0;
              var fwd = a.l < b.l, L = fwd ? a : b, Rt = fwd ? b : a, x1 = L.r, y1 = L.cy + sh, x2 = Rt.l, y2 = Rt.cy + sh, mx = (x1 + x2) / 2;
              var d = fwd ? "M" + x1 + " " + y1 + " C" + mx + " " + y1 + " " + mx + " " + y2 + " " + x2 + " " + y2 : "M" + x2 + " " + y2 + " C" + mx + " " + y2 + " " + mx + " " + y1 + " " + x1 + " " + y1;
              w.base.setAttribute("d", d); w.pulse.setAttribute("d", d);
            });
          }
          draw();
          var beats = [function (A) {
            draw();
            A.kinetic(".lk-title", { delay: 100, each: 20 });
            A.rise(".lk-sub", { delay: 350 });
            A.stagger(".lk-left > *", [{ transform: "translateX(-40px)" }, { transform: "none" }], { d: 800, delay: 400, each: 80, e: E.out });
            A.stagger(".lk-right > *", [{ transform: "translateX(40px)" }, { transform: "none" }], { d: 800, delay: 500, each: 80, e: E.out });
            A.go(".lk-wires", [{ opacity: 0 }, { opacity: 1 }], { d: 700, delay: 900 });
            A.go(".lk-stays", [{ opacity: 0 }, { opacity: 0 }], { d: 1 });
            A.later(draw, 1500);
          }];
          wires.forEach(function (w) {
            beats.push(function (A) {
              draw();
              var hit = function () {
                w.s.on.forEach(function (id) { el.querySelector("#" + id).classList.add("on"); }); w.base.classList.add("on");
                if (w.s.shot) A.$$(".lk-shots img").forEach(function (im) { im.classList.toggle("on", im.getAttribute("data-shot") === w.s.shot); });
              };
              var send = function () {
                A.go(w.pulse, [{ strokeDashoffset: 8, opacity: 1 }, { strokeDashoffset: -100, opacity: 1, offset: .94 }, { strokeDashoffset: -100, opacity: 0 }], { d: 900, e: "cubic-bezier(.45,.05,.25,1)" });
                A.sfx(w.s.back ? "pop" : "swish", { v: 0.07 });
                A.later(hit, 760);
              };
              if (w.s.press) {
                var b = el.querySelector("#" + w.s.press);
                b.classList.add("on");
                A.go(b, [{ transform: "scale(.88)" }, { transform: "none" }], { d: 420, e: E.back });
                A.later(send, 380);
              } else {
                var from = el.querySelector("#" + w.s.from);
                A.go(from, [{ boxShadow: "0 0 0 0 rgba(245,165,36,.7)" }, { boxShadow: "0 0 0 22px rgba(245,165,36,0)" }], { d: 700, e: E.out });
                send();
              }
            });
          });
          beats.push(function (A) {
            A.go(".lk-stays", [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { d: 650, e: E.out });
            A.sfx("pop", { v: 0.08 });
          });
          return beats;
        }
      });
    });

    D.add({
      id: "lkSum", part: o.part, label: "이어지되, 넘어가지 않습니다", kind: "dark", min: 0.6, isNew: true, trans: "zoom",
      notes: "정리입니다. 이어 놓을수록 조심할 것은 <b>어디까지 보내느냐</b>입니다. 여섯 길 모두 받는 분이 움직이는 데 필요한 것만 지나가고, 나머지는 적은 자리에 남습니다. 보건일지와 위노트는 보건실·상담실 PC에서 쓰는 별도 프로그램이고, AI 교무실과는 미리 정해 둔 항목만 주고받습니다 — 정하지 않은 항목이 실려 오면 받지 않습니다. 같은 내용을 안내 첫 화면의 <b>「한 번 적으면, 나머지는 저절로」</b>에서 직접 눌러 볼 수 있습니다.",
      html: '<h2 class="lk-title">이어지되, <em>넘어가지 않습니다</em></h2><p class="lk-sub" style="margin:0">받는 분이 움직이는 데 필요한 것만 지나가고, 나머지는 적은 자리에 남습니다.</p>' +
        '<div class="lk-table">' + ROWS.map(function (r) { return '<div class="lk-row"><h4>' + ic(r[0]) + r[1] + '</h4><p class="go">' + r[2] + '</p><p class="no">' + r[3] + "</p></div>"; }).join("") + "</div>",
      build: function (el, A) {
        return [
          function (A) {
            A.kinetic(".lk-title", { delay: 100, each: 24 });
            A.rise(".lk-sub", { delay: 350 });
            A.rise(".lk-row", { delay: 500, each: 110, y: 26, snd: "pluck", v: 0.05 });
          },
          function (A) { A.lt({ tag: "직접 눌러 보기", title: "안내 첫 화면 「한 번 적으면, 나머지는 저절로」", sub: "따라하기 안내 머리의 「저절로 이어지는 것들」 단추에서도 열려요", tone: "dark" }); }
        ];
      }
    });
  };
})();
