/* 저절로 이어지는 것들 — 소개 발표용 여덟 장면(여는 그림 · 장면 여섯 · 한눈 표). 2026-12-28 요청 「슬라이드 안에 넣을 수 있어?」
 * 내부 연수 발표의 linked-scenes.js를 이 사이트용으로 옮긴 것 — 눌러 보는 페이지 linked.html과 같은 내용·같은 색
 * (노랑 = 선생님이 하는 일, 하늘빛 = 저절로 닿는 곳, 점선 = 오가지 않는 것).
 * 내부 것과 다른 곳: 「직접 눌러 보기」 안내는 이 사이트의 linked.html로, 알림장 그림에는 「명지중학교의 실제 알림장」이라고 밝힘
 * (img/news/*.jpg — 시간표의 종교 칸만 지운 것, README), 영어는 intro-scenes.en.js의 [한국어, English] 짝, 둘러보기(tour.html)용 글 카드 하나.
 * 누를 때마다(박자) 빛이 선 하나를 타고 가서 닿는 곳이 켜진다. 선은 장면 안 카드 자리를 재서 긋는다.
 * 사실의 정본: mjms-office docs/features.md 「보건실」·「학생 지각·조퇴·외출」·「알림장」·「전자칠판」, docs/contracts/wee-office-v1.md.
 * 화면 속 이름·번호는 지어낸 예시. 사용: window.LINKED_SCENES(D, { part: 5 })
 * intro-scenes.js를 읽는 네 페이지(intro·tour·visit·host)가 모두 이 파일을 먼저 읽는다 — 빠지면 장면 번호가 여덟 칸 어긋난다. */
(function () {
  "use strict";
  var L = window.L || function (ko) { return ko; };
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
  html[lang="en"] .lk-row p.go::before{content:"What goes"} html[lang="en"] .lk-row p.no::before{content:"What never does"}
  html[lang="en"] .lk-title{font-size:62px} html[lang="en"] .lk-lede{font-size:30px} html[lang="en"] .lk-leg{gap:28px;font-size:24px}
  html[lang="en"] .lk-stays{width:1396px;gap:10px;font-size:21px} html[lang="en"] .lk-stays span{padding:3px 12px}
  html[lang="en"] .lk-table{gap:12px} html[lang="en"] .lk-row{padding:13px 28px} html[lang="en"] .lk-row p{font-size:21px}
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
  // 글은 모두 L(`한국어`, `English`) — 한국어를 고치면 바로 옆 영어도 고친다(intro-scenes.en.js의 짝을 쓰지 않는다).
  // 낱말은 linked.en.js와 맞춘다(Nurse's log · Wee Note · Gate · Parent bulletin · Classroom board · Record check).
  function ic(n) { return '<svg class="lk-ic" viewBox="0 0 24 24">' + PATHS[n] + "</svg>"; }
  var SYM = '<img src="img/symbol-128.png" alt="">';
  function push(id, to, when, title, body, extra) {
    return '<div class="lk-d" id="' + id + '">' + SYM + '<p class="lk-to"><span>' + to + "</span><small>" + when + "</small></p><b>" + title + "</b><span>" + body + "</span>" + (extra || "") + "</div>";
  }
  function src(id, icon, who, entry, sub, tail) {
    return '<div class="lk-do" id="' + id + '"><p class="lk-who" style="margin:0">' + ic(icon) + who + '</p><p class="lk-entry">' + entry + "<small>" + sub + "</small></p>" + (tail || "") + "</div>";
  }
  function said(t) { return '<p class="lk-said">' + t + "</p>"; }
  function btn(id, n, y) { return '<span class="lk-btn" id="' + id + '"><span class="n">' + n + '</span><span class="y">' + y + "</span></span>"; }
  function small(id, icon, title, sub) { return '<div class="lk-do s" id="' + id + '">' + ic(icon) + "<b>" + title + "</b><small>" + sub + "</small></div>"; }
  function state(id, wait, ok) { return '<div class="lk-state" id="' + id + '"><p class="lk-wait">' + wait + '</p><p class="lk-ok">' + ic("check") + ok + "</p></div>"; }
  function stays(list, note) { return '<p class="lk-stays" style="margin:0">' + ic("lock") + "<b>" + L(`오가지 않는 것`, `Never crosses over`) + "</b>" + list.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "<em>" + note + "</em></p>"; }
  function paper(id, to, when, title, body, tail) {
    return '<div class="lk-d paper" id="' + id + '"><div><p class="lk-to" style="margin:0"><span>' + to + "</span>" + (when ? "<small>" + when + "</small>" : "") + "</p><b>" + title + "</b><span>" + body + "</span></div>" + (tail || "") + "</div>";
  }
  function tv(id, scr, title, sub) { return '<div class="lk-tv" id="' + id + '"><div class="lk-scr">' + scr + "</div><div><h4>" + title + "</h4><p>" + sub + "</p></div></div>"; }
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
      id: "lkNurse", label: L(`이어짐 · 보건일지`, `Connected · Nurse's log`), min: 0.8,
      title: L(`<b>보건일지</b>에 적으면, <em>담임과 교과 선생님이 압니다</em>`, `Write in the <b>nurse's log</b>, <em>and the teachers know</em>`),
      sub: L(`누구에게 알릴지는 AI 교무실이 <b>그 시각 시간표</b>로 찾습니다. 수업 교체가 있었다면 실제로 들어간 선생님께.`, `AI Teachers' Office works out who to tell from <b>the timetable at that moment</b> — after a class swap, the teacher actually in the room.`),
      left: src("lk-n-src", "health", L(`보건실 · 보건일지`, `Nurse's office · nurse's log`), L(`2-3-12 입실`, `2-3-12 checked in`), L(`10:12 · 2교시 수업 중`, `10:12 · during period 2`),
        said(L(`보건 선생님이 하는 일은 <b>방문 기록 하나</b>입니다.`, `All the nurse does is <b>record one visit</b>.`)) + state("lk-n-st", L(`침상안정 · 선생님 확인 전`, `Bed rest · not yet confirmed`), L(`침상안정 · 선생님이 확인함`, `Bed rest · confirmed by the teacher`))),
      right: push("lk-n-1", L(`담임 선생님`, `Homeroom teacher`), L(`휴대폰 · PC`, `phone · PC`), L(`[보건실 입실] 2-3-12`, `[Nurse's office · in] 2-3-12`), L(`10:12 · 2교시 수업 중에 보건실에 들어왔어요.`, `10:12 · came to the nurse's office during period 2.`)) +
        push("lk-n-2", L(`그 교시 교과 선생님`, `That period's subject teacher`), L(`수업 중 · 시작 5분 전`, `in class · from 5 min before`), L(`[보건실 퇴실] 2-3-12 보건실에서 나갔어요`, `[Nurse's office · out] 2-3-12 has left`), L(`10:31 · 2교시`, `10:31 · period 2`)) +
        push("lk-n-3", L(`누워서 쉬게 되면`, `If the student lies down to rest`), L(`담임 · 그 시간 선생님`, `homeroom · that period's teacher`), L(`[침상안정 확인] 2-3-12`, `[Bed rest · please confirm] 2-3-12`), L(`10:20부터 보건실에서 쉬고 있어요.`, `Resting in the nurse's office since 10:20.`), btn("lk-n-b", L(`확인`, `Confirm`), L(`확인함`, `Confirmed`))) +
        push("lk-n-4", L(`하루가 끝나면`, `At the end of the day`), L(`담임 · 오후 4시 뒤`, `homeroom · after 4 p.m.`), L(`[보건실 오늘] 2-3 3번 다녀갔어요`, `[Nurse's office today] 2-3: 3 visits`), L(`우리 반이 오늘 몇 번 찾았는지 한 줄로.`, `One line: how many visits from our class today.`)),
      steps: [
        { from: "lk-n-src", to: "lk-n-1", on: ["lk-n-1"] }, { from: "lk-n-src", to: "lk-n-2", on: ["lk-n-2"] }, { from: "lk-n-src", to: "lk-n-3", on: ["lk-n-3"] },
        { from: "lk-n-3", to: "lk-n-src", back: true, press: "lk-n-b", on: ["lk-n-st"] }, { from: "lk-n-src", to: "lk-n-4", on: ["lk-n-4"] }
      ],
      stays: stays([L(`학생 이름`, `Student's name`), L(`증상`, `Symptoms`), L(`처치 내용`, `Treatment`)], L(`알림에는 학년-반-번호뿐 · 접수 키오스크 알림은 반·성별만`, `alert: grade-class-number only · kiosk alerts: class and gender`)),
      notes: L(`여기서부터는 <b>저절로 이어지는 것들</b>입니다. 첫째는 보건일지. 앞 장면의 입실 알림은 접수 키오스크를 읽어 반·성별만 알리는데, 보건일지와 이으면(지금 시범 중) 학년-반-번호로, 퇴실과 침상안정 확인까지 알립니다. 보건 선생님은 보건일지에 평소처럼 방문을 적을 뿐이고, 누구에게 알릴지는 AI 교무실이 그 시각 시간표를 보고 찾습니다. 한 번 누를 때마다 빛이 하나씩 갑니다 — ① 담임 ② 그 교시 교과 선생님(수업 중이거나 시작 5분 전일 때, 수업 교체가 있었다면 실제로 들어간 선생님) ③ 침상안정이면 [확인] 단추가 달린 알림 ④ 선생님이 [확인]을 누르면 보건일지로 「확인함」이 돌아갑니다(노란 빛) ⑤ 하루가 끝나면 담임께 그날 다녀간 횟수. 마지막 줄을 꼭 짚어 주세요: <b>이름·증상·처치는 보건일지 밖으로 나가지 않고</b> 알림에는 학년-반-번호뿐입니다.`,
        `From here on: <b>things that connect by themselves</b>. First, the nurse's log. The visit alerts on the earlier slide are read from the check-in kiosk and carry only class and gender; connected to the nurse's log (being piloted now), they carry grade-class-number and also cover leaving and bed-rest confirmation. The school nurse simply records a visit in the nurse's log as usual, and AI Teachers' Office works out who to tell from the timetable at that moment. Each press sends one light — ① the homeroom teacher ② that period's subject teacher (when a lesson is on or starts within 5 minutes; after a class swap, the teacher actually in the room) ③ for bed rest, an alert with a [Confirm] button ④ when the teacher taps [Confirm], “confirmed” goes back to the nurse's log (the yellow light) ⑤ at the end of the day, the homeroom teacher gets the number of visits that day. Be sure to point at the last line: <b>names, symptoms and treatment never leave the nurse's log</b> — the alert carries only grade-class-number.`)
    },
    {
      id: "lkWee", label: L(`이어짐 · 위노트`, `Connected · Wee Note`), min: 0.8,
      title: L(`<b>위노트</b>로 상담을 잡으면, <em>동의 요청이 먼저 갑니다</em>`, `Book in <b>Wee Note</b>, <em>and a consent request goes first</em>`),
      sub: L(`학생을 부르기 전에 그 시간 <b>교과 선생님께 동의 요청</b>, <b>담임 선생님께는 안내</b>. 동의하면 상담을 진행합니다.`, `Before the student is called: <b>a consent request to that period's subject teacher</b>, <b>a notice to the homeroom teacher</b>. Once agreed, the session goes ahead.`),
      left: src("lk-w-src", "talk", L(`상담실 · 위노트`, `Counseling room · Wee Note`), L(`3월 8일(월) 3교시 · 20307`, `Mon Mar 8, period 3 · 20307`), L(`날짜 · 교시 · 학번만 고릅니다`, `only the date, period and student number`),
        state("lk-w-st", L(`동의를 기다리는 중`, `Waiting for consent`), L(`박수학 선생님 동의 · 상담 진행`, `Teacher Park (maths) agreed · session on`))),
      right: push("lk-w-1", L(`그 교시 교과 선생님`, `That period's subject teacher`), L(`먼저 · 동의 요청`, `first · consent request`), L(`상담 동의 요청`, `Counseling consent request`), L(`3월 8일(월) 3교시 20307 학생 상담에 동의해 주세요`, `Please agree to counseling for student 20307 — Mon Mar 8, period 3`), btn("lk-w-b", L(`동의`, `Agree`), L(`동의함`, `Agreed`))) +
        push("lk-w-2", L(`담임 선생님`, `Homeroom teacher`), L(`안내`, `notice`), L(`상담 안내`, `Counseling notice`), L(`3월 8일(월) 3교시 20307 학생이 상담실에서 상담을 받습니다`, `Student 20307 will be in the counseling room — Mon Mar 8, period 3`)),
      steps: [
        { from: "lk-w-src", to: "lk-w-1", shift: -12, on: ["lk-w-1"] }, { from: "lk-w-src", to: "lk-w-2", on: ["lk-w-2"] },
        { from: "lk-w-1", to: "lk-w-src", shift: 12, back: true, press: "lk-w-b", on: ["lk-w-st"] }
      ],
      stays: stays([L(`학생 이름`, `Name`), L(`상담 내용`, `What was discussed`), L(`사유`, `Reason`), L(`위기 정보`, `Crisis info`)], L(`알림에는 날짜·교시·학번뿐`, `the alert has only date, period, number`)),
      notes: L(`둘째는 상담실의 <b>위노트</b>. 상담 선생님이 날짜·교시·학번을 고르면, <b>학생을 부르기 전에</b> ① 그 시간 교과 선생님께 「상담 동의 요청」이 먼저 가고 ② 담임 선생님께는 「상담 안내」가 갑니다. ③ 교과 선생님이 [동의]를 누르면 상담 선생님께 바로 돌아가고(노란 빛), 그 뒤에 상담을 진행합니다. 단추는 [동의] 하나뿐입니다. 그 사이 수업 교체가 생기면 그날 아침 새로 맡은 선생님께 다시 갑니다. <b>학생 이름·상담 내용·사유는 상담실 PC에만</b> 남고 알림에는 날짜·교시·학번뿐입니다.`,
        `Second, the counseling room's <b>Wee Note</b>. When the counselor picks a date, period and student number, <b>before the student is called</b> ① a “Counseling consent request” goes first to that period's subject teacher and ② a “Counseling notice” goes to the homeroom teacher. ③ When the subject teacher taps [Agree], it goes straight back to the counselor (the yellow light), and only then does the session go ahead. There is just one button: [Agree]. If a class swap happens in the meantime, the request goes again, that morning, to the teacher now taking the period. <b>The student's name, what was discussed and the reason stay on the counseling-room PC</b> — the alert carries only the date, period and student number.`)
    },
    {
      id: "lkPass", label: L(`이어짐 · 지각·조퇴·외출`, `Connected · Late · early leave · outing`), min: 0.8,
      title: L(`<b>조퇴 한 줄</b>이면, <em>교실·가정·수위실이 함께 압니다</em>`, `<b>One early-leave line</b>, <em>and class, family and gate know</em>`),
      sub: L(`종이 조퇴증을 쓰고, 교과 선생님께 말하고, 수위실에 전화하던 일이 <b>담임의 한 줄</b>로 끝납니다.`, `Writing a paper slip, telling the subject teachers and phoning the gate are all done by <b>one line from the homeroom teacher</b>.`),
      left: src("lk-p-src", "pen", L(`담임 선생님 · 지각·조퇴·외출`, `Homeroom teacher · early leave`), L(`2-3 7번 김하늘 · 조퇴`, `2-3 no. 7 Kim Haneul · early leave`), L(`오늘 13:20에 나감`, `leaving today at 13:20`),
        said(L(`적는 것은 <b>반·번호·종류·시각·사유</b>.`, `You enter <b>class, number, type, time and reason</b>.`)) + state("lk-p-st", L(`아직 교문을 나가지 않음`, `Hasn't left through the gate yet`), L(`13:21 나감 · 수위실에서 찍음`, `Left 13:21 · stamped at the gate`))),
      right: push("lk-p-1", L(`남은 시간 교과 선생님`, `Subject teachers, rest of the day`), L(`그날 실제 시간표로`, `from that day's real timetable`), L(`2-3 7번 김하늘 조퇴`, `2-3 no. 7 Kim Haneul — early leave`), L(`5교시부터 수업에 없어요`, `Not in class from period 5`)) +
        paper("lk-p-2", L(`학생과 보호자 · 확인증`, `Student and parents · pass`), "", L(`명지중학교 조퇴 확인`, `Myongji Middle School — early-leave pass`), L(`2학년 3반 7번 김*늘 · 오늘 13:20 나감 · 담임 확인`, `Grade 2, class 3, no. 7 Kim H*neul · leaving today 13:20 · homeroom confirmed`), qr()) +
        paper("lk-p-3", L(`수위실 · 오늘 명단`, `Gate · today's list`), "", L(`13:20 조퇴`, `13:20 early leave`), L(`2-3 7번 김*늘`, `2-3 no. 7 Kim H*neul`), btn("lk-p-b", L(`나감`, `Left`), L(`13:21 나감`, `Left 13:21`))),
      steps: [
        { from: "lk-p-src", to: "lk-p-1", on: ["lk-p-1"] }, { from: "lk-p-src", to: "lk-p-2", on: ["lk-p-2"] }, { from: "lk-p-src", to: "lk-p-3", on: ["lk-p-3"] },
        { from: "lk-p-3", to: "lk-p-src", shift: 12, back: true, press: "lk-p-b", on: ["lk-p-st"] }
      ],
      stays: stays([L(`사유`, `Reason`)], L(`담임 화면에만 · 수위실·확인증의 이름은 가려짐`, `only on the homeroom screen · names are masked at the gate and on the pass`)),
      notes: L(`셋째는 <b>지각·조퇴·외출</b>. 담임이 한 줄 적으면 ① 남은 시간 교과 선생님께 「5교시부터 수업에 없어요」 ② 학생·보호자에게는 확인증(주소나 QR — 종이 조퇴증 대신 자기 휴대폰으로 보여 줍니다) ③ 수위실에는 로그인 없는 오늘 명단. ④ 수위실에서 큰 [나감] 단추를 누르면 나간 시각이 담임 화면에도 찍힙니다(노란 빛). <b>사유는 담임 화면에만</b> 보이고, 수위실·확인증의 이름은 가려집니다. 공식 출결은 지금처럼 나이스에 적습니다.`,
        `Third, <b>late arrival, early leave and outings</b>. When the homeroom teacher writes one line, ① the subject teachers for the rest of the day get “Not in class from period 5” ② the student and parents get a pass (a link or QR — shown on the student's own phone instead of a paper slip) ③ the gate gets today's list, with no login. ④ When the gate taps the big [Left] button, the time is stamped on the homeroom teacher's screen too (the yellow light). <b>The reason is shown only on the homeroom teacher's screen</b>, and names are masked at the gate and on the pass. Official attendance is still recorded in NEIS, as before.`)
    },
    {
      id: "lkNews", label: L(`이어짐 · 알림장`, `Connected · Parent bulletin`), min: 0.7,
      title: L(`하던 일을 하면, <em>학부모 <b>알림장</b>이 채워집니다</em>`, `Do your usual work, <em>and the <b>parent bulletin</b> fills itself</em>`),
      sub: L(`알림장을 따로 쓰는 분은 없습니다. 하던 일 가운데 <b>공개해도 되는 것만</b> 로그인 없는 알림장으로 나갑니다.`, `Nobody writes it separately — of what teachers already do, <b>only what may be public</b> goes out, with no login needed.`),
      left: small("lk-s-1", "letter", L(`가정통신문 「올리기」`, `“Publish” a letter home`), L(`홈페이지 글을 읽어 온 초안을 담당 선생님이 확인`, `A draft read from the school website, checked by the teacher in charge`)) +
        small("lk-s-2", "cal", L(`학사일정에 「알림장에 공개」 체크`, `Tick “show on the bulletin” on an event`), L(`체크한 일정만 나갑니다`, `Only ticked events go out`)) +
        small("lk-s-3", "box", L(`분실물 함에 넣기`, `Put an item in the lost-and-found box`), L(`사진 한 장과 주운 곳`, `One photo and where it was found`)) +
        small("lk-s-4", "swap", L(`수업 교체 확정`, `Class swap confirmed`), L(`두 선생님이 수락을 마치면`, `Once both teachers have accepted`)),
      // 휴대폰 속 화면 다섯 장은 명지중학교의 실제 공개 알림장(img/news — 시간표의 종교 칸만 지운 것, README)
      right: '<div class="lk-phone lk-shots" id="lk-s-ph"><img data-shot="today" class="on" src="img/news/today.jpg" alt=""><img data-shot="letter" src="img/news/letter.jpg" alt=""><img data-shot="cal" src="img/news/cal.jpg" alt=""><img data-shot="lost" src="img/news/lost.jpg" alt=""><img data-shot="tt" src="img/news/tt.jpg" alt=""></div>' +
        '<p class="lk-url" style="margin:0">' + L(`mjms-news.vercel.app · 명지중학교의 실제 알림장`, `mjms-news.vercel.app · Myongji Middle School's real bulletin`) + "</p>",
      steps: [
        { from: "lk-s-1", to: "lk-s-ph", on: ["lk-s-1"], shot: "letter" }, { from: "lk-s-2", to: "lk-s-ph", on: ["lk-s-2"], shot: "cal" },
        { from: "lk-s-3", to: "lk-s-ph", on: ["lk-s-3"], shot: "lost" }, { from: "lk-s-4", to: "lk-s-ph", on: ["lk-s-4"], shot: "tt" }
      ],
      stays: stays([L(`올리기 전 초안`, `Drafts`), L(`선생님 이름`, `Teachers' names`), L(`교체 사유`, `Swap reason`), L(`분실물 특징 칸`, `“Identifying marks” field`)], L(`특징 칸은 주인 확인용이라 교직원만`, `the marks field is staff-only`)),
      notes: L(`넷째는 학부모·학생이 보는 <b>알림장</b>(mjms-news.vercel.app, 로그인 없음). 알림장을 따로 쓰는 분은 없습니다. ① 가정통신문 초안 카드에서 「올리기」 ② 학사일정에 「알림장에 공개」 체크 ③ 분실물 함에 넣기 ④ 수업 교체 확정 — 선생님들이 하던 일이 그대로 알림장 한 칸씩이 됩니다. 급식은 나이스에서 저절로 옵니다. 오른쪽 휴대폰은 <b>명지중학교의 실제 알림장 화면</b>(누구나 로그인 없이 여는 공개 페이지)이고, 누를 때마다 그 일이 나가는 탭(가정통신문·일정·분실물·시간표)으로 바뀝니다. <b>초안·선생님 이름·교체 사유·분실물 특징 칸은 나가지 않습니다</b>.`,
        `Fourth, the <b>bulletin</b> that parents and students read (mjms-news.vercel.app, no login). Nobody writes the bulletin separately. ① “Publish” on a letter-home draft card ② ticking “show on the bulletin” on a calendar event ③ putting an item in the lost-and-found box ④ a confirmed class swap — the things teachers were already doing each become one section of the bulletin. Lunch menus arrive by themselves from NEIS. The phone on the right shows <b>Myongji Middle School's real bulletin</b> (a public page anyone can open without logging in; it is in Korean), and with each press it switches to the tab that task feeds (letters, calendar, lost items, timetable). <b>Drafts, teachers' names, the reason for a swap and the “identifying marks” field never go out</b>.`)
    },
    {
      id: "lkBoard", label: L(`이어짐 · 전자칠판`, `Connected · Classroom board`), min: 0.7,
      title: L(`정해 두면, <em>교실 <b>전자칠판</b>이 스스로 바뀝니다</em>`, `Set it once, <em>and the <b>classroom board</b> changes by itself</em>`),
      sub: L(`칠판에 직접 보내는 안내도 있지만, 대부분은 <b>다른 일을 하면 따라옵니다</b>.`, `Some notices are sent to a board directly, but most <b>follow from other work</b>.`),
      left: small("lk-b-1", "swap", L(`수업 교체 확정`, `Class swap confirmed`), L(`신청하고 수락한 것이 전부`, `Request and accept — that's all`)) + '<div style="height:98px"></div>' +
        small("lk-b-2", "cal", L(`고사 시간표 · 담임 카드 저장`, `Save the exam timetable · homeroom card`), L(`결시·별도 고사실은 담임이 휴대폰에서`, `Absentees and separate rooms: the homeroom teacher, on a phone`)) + '<div style="height:98px"></div>' +
        small("lk-b-3", "box", L(`분실물 함에 넣기`, `Put an item in the lost-and-found box`), L(`알림장에 나간 그 사진 그대로`, `The same photo that went to the bulletin`)),
      right: tv("lk-b-d1", '<p class="lk-clock"><span><small>' + L(`2학년 3반`, `Class 2-3`) + '</small>8:45</span></p><p class="lk-memo"><small>' + L(`오늘 바뀐 수업`, `Changed today`) + "</small>" + L(`3교시 과학→국어<br>(2학년 3반 교실)`, `P3 Science→Korean<br>(class 2-3 room)`) + "</p>",
          L(`아침 8시 45분, 그 반 칠판`, `8:45 a.m., that class's board`), L(`귀퉁이 쪽지 · 과목과 교실만`, `a note in the corner · subject and room only`)) +
        tv("lk-b-d2", '<img src="img/board/exam.jpg" alt="">', L(`고사 시간, 그 교실 칠판`, `Exam time, that room's board`), L(`「고사 화면」 · 저장하면 2초 안쪽`, `“exam screen” · within 2 seconds of saving`)) +
        tv("lk-b-d3", '<img src="img/board/lunch.jpg" alt="">', L(`점심시간, 모든 교실 칠판`, `Lunchtime, every classroom board`), L(`분실물 띠 · 사진과 보관 장소`, `lost-and-found strip · photos and where they are kept`)),
      steps: [
        { from: "lk-b-1", to: "lk-b-d1", on: ["lk-b-1", "lk-b-d1"] }, { from: "lk-b-2", to: "lk-b-d2", on: ["lk-b-2", "lk-b-d2"] }, { from: "lk-b-3", to: "lk-b-d3", on: ["lk-b-3", "lk-b-d3"] }
      ],
      stays: stays([L(`선생님 이름`, `Teachers' names`), L(`교체 사유`, `Swap reason`)], L(`학생이 보는 화면이라 쪽지에는 과목과 교실만`, `students see this screen — the note has only subject and room`)),
      notes: L(`다섯째는 교실 <b>전자칠판</b>. ① 수업 교체가 확정되면 아침 8시 45분 그 반 칠판 귀퉁이에 「오늘 바뀐 수업」 쪽지 ② 고사 시간표와 담임 카드를 저장하면 고사 시간에 「고사 화면」 ③ 분실물 함에 넣으면 점심시간 모든 교실 칠판에 분실물 띠. 교실에 가서 켜거나 붙일 것이 없습니다. 비 오는 날 체육 장소를 고르면 그 반 칠판 쪽지와 담임 넵이 함께 가는 것도 같은 식입니다. 학생이 보는 화면이라 <b>선생님 이름·교체 사유는 싣지 않습니다</b>.`,
        `Fifth, the classroom <b>board</b>. ① When a class swap is confirmed, a “Changed today” note appears in the corner of that class's board at 8:45 a.m. ② Save the exam timetable and the homeroom card, and the “exam screen” comes up at exam time ③ put an item in the lost-and-found box, and a lost-and-found strip runs on every classroom board at lunchtime. Nobody has to go to the classroom to switch something on or pin something up. On a rainy day, when the PE teacher picks where the lesson will be, a note on that class's board and a Nep to the homeroom teacher go out together in the same way. Students see this screen, so <b>teachers' names and the reason for a swap are not shown</b>.`)
    },
    {
      id: "lkRecord", label: L(`이어짐 · 생기부 점검`, `Connected · Record check`), min: 0.8,
      title: L(`<b>수정 요청</b>을 적으면, <em>알림도 점검표도 따라옵니다</em>`, `Write <b>one request</b>, <em>and the alert and check sheet follow</em>`),
      sub: L(`메뉴 「생기부 점검」의 <b>「적기」에 한 번</b>. 고칠 선생님께 알림이 가고, 내 2·3차 점검표에 저절로 들어갑니다.`, `Write it <b>once, under “Write”</b> in the Record check menu. An alert goes to the teacher who fixes it, and it drops into my round 2 and 3 check sheets.`),
      left: src("lk-r-src", "clip", L(`점검하는 선생님 · 「적기」`, `The checking teacher · “Write”`), L(`2차 · 3학년 2반 15번 · 교과세특(국어)`, `Round 2 · 3-2 no. 15 · subject notes (Korean)`), L(`학생은 학년·반·번호로만 적습니다`, `students are entered by grade, class and number only`),
        state("lk-r-st", L(`고침을 기다리는 중`, `Waiting for the fix`), L(`「생기부 고침 1건」 도착 · 다시 보고 [확인]`, `“Record fixed: 1” arrived · tap [Confirm]`))),
      right: push("lk-r-1", L(`고칠 선생님`, `The teacher who fixes it`), L(`넵 알림 · 건수만`, `Nep alert · a count only`), L(`생기부 수정 요청 1건`, `Record correction requests: 1`), L(`고쳐 주실 생기부 수정 요청이 1건 있어요.`, `You have 1 record correction request to fix.`), btn("lk-r-b", L(`고침`, `Fixed`), L(`고침 누름`, `Marked fixed`))) +
        paper("lk-r-2", L(`내 2차 점검표`, `My round 2 check sheet`), L(`볼 때마다 지금 것으로`, `always the current list`), L(`15번 교과세특(국어): 문장 끝 마침표 빠짐`, `No. 15 subject notes (Korean): full stop missing`), L(`내 2차 수정 요청 1건 · 자동으로 들어가요 · 한글 파일로`, `My round 2 requests: 1 · filled in automatically · as a Hangul (HWP) file`)),
      steps: [
        { from: "lk-r-src", to: "lk-r-1", shift: -12, on: ["lk-r-1"] }, { from: "lk-r-src", to: "lk-r-2", on: ["lk-r-2"] },
        { from: "lk-r-1", to: "lk-r-src", shift: 12, back: true, press: "lk-r-b", on: ["lk-r-st"] }
      ],
      stays: stays([L(`학생 이름`, `Student names`), L(`요청 글`, `The request text`), L(`적은 분 이름`, `Who wrote it`)], L(`알림에는 건수만`, `the alert has only a count`)),
      notes: L(`여섯째는 <b>생기부 점검</b>. 점검하다 고칠 곳을 보면 「적기」에 한 번 적습니다. ① 고칠 선생님께 넵으로 「생기부 수정 요청 1건」이 가고 메뉴 옆에 빨간 숫자가 뜹니다 ② 내가 낼 2·3차 점검표에는 그 요청이 저절로 들어가, 학교 양식 한글 파일로 받아 내면 됩니다 ③ 고칠 선생님이 NEIS에서 고치고 [고침]을 누르면 적은 분께 「생기부 고침 1건」이 돌아오고(노란 빛), 다시 보고 [확인]을 누르면 끝납니다. <b>알림에는 건수만</b> 실리고, 요청 글은 적은 분과 고칠 분만 메뉴 안에서 봅니다. 학생 이름은 어디에도 저장하지 않습니다 — 학년·반·번호로만.`,
        `Sixth, the <b>student-record check</b>. When you spot something to fix while checking, you write it once under “Write”. ① A Nep goes to the teacher who has to fix it — “Record correction requests: 1” — and a red number appears next to the menu ② the request drops by itself into the round 2 and 3 check sheets I have to hand in, so I just download the Hangul file on the school's own form ③ when that teacher corrects it in NEIS and taps [Fixed], “Record fixed: 1” comes back to the writer (the yellow light), who looks again and taps [Confirm] to finish. <b>The alert carries only a count</b>; the request text is seen only by the writer and the fixing teacher, inside the menu. Student names are not stored anywhere — only grade, class and number.`)
    }
  ];

  var STARS = [["health", 72, 74, L(`보건일지`, `Nurse's log`), L(`보건실`, `Nurse's office`)], ["talk", 330, 66, L(`위노트`, `Wee Note`), L(`상담실`, `Counseling room`)], ["gate", 344, 244, L(`수위실`, `Gate`), L(`지각·조퇴·외출`, `Late · early leave · outing`)],
    ["news", 200, 312, L(`알림장`, `Parent bulletin`), L(`학부모·학생`, `Parents · students`)], ["board", 56, 240, L(`전자칠판`, `Classroom board`), L(`교실`, `Classrooms`)], ["clip", 200, 40, L(`생기부 점검`, `Record check`), L(`수정 요청 · 점검표`, `Requests · check sheets`)]];
  var SKY = '<svg class="lk-sky abs" viewBox="0 0 400 372">' +
    '<path class="link" d="M200 182 L72 74"/><path class="link" d="M200 182 L330 66"/><path class="link" d="M200 182 L344 244"/><path class="link" d="M200 182 L200 312"/><path class="link" d="M200 182 L56 240"/><path class="link" d="M200 182 L200 40"/>' +
    '<path class="run r1" pathLength="100" d="M72 74 L200 182"/><path class="run r2" pathLength="100" d="M330 66 L200 182"/><path class="run r3" pathLength="100" d="M200 182 L344 244"/><path class="run r4" pathLength="100" d="M200 182 L200 312"/><path class="run r5" pathLength="100" d="M200 182 L56 240"/><path class="run r6" pathLength="100" d="M200 40 L200 182"/>' +
    '<g class="lk-hub"><circle cx="200" cy="182" r="52"/><rect x="170" y="152" width="60" height="60" rx="16"/><image href="img/symbol-128.png" x="179" y="161" width="42" height="42"/><text x="200" y="232">' + L(`AI 교무실`, `AI Teachers' Office`) + "</text></g>" +
    STARS.map(function (s) {
      return '<g class="star"><circle class="halo" cx="' + s[1] + '" cy="' + s[2] + '" r="28"/><circle class="core" cx="' + s[1] + '" cy="' + s[2] + '" r="19"/><svg class="gl" x="' + (s[1] - 11) + '" y="' + (s[2] - 11) + '" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + PATHS[s[0]] + '</svg><text x="' + s[1] + '" y="' + (s[2] + 42) + '">' + s[3] + '</text><text class="sub" x="' + s[1] + '" y="' + (s[2] + 58) + '">' + s[4] + "</text></g>";
    }).join("") + "</svg>";

  var ROWS = [
    ["health", L(`보건일지`, `Nurse's log`), L(`학년-반-번호, 들어온·나간 시각, 침상안정 여부`, `Grade-class-number, time in and out, whether on bed rest`), L(`학생 이름, 증상, 처치 내용`, `Student's name, symptoms, treatment`)],
    ["talk", L(`위노트`, `Wee Note`), L(`날짜, 교시, 학번, 교과 선생님의 동의 여부`, `Date, period, student number, the subject teacher's consent`), L(`학생 이름, 상담 내용, 사유, 위기 정보`, `Name, what was discussed, reason, crisis info`)],
    ["gate", L(`수위실 · 확인증`, `Gate · pass`), L(`학년-반-번호, 가린 이름, 종류, 나가고 돌아온 시각`, `Grade-class-number, masked name, type, time out and back`), L(`사유, 온전한 이름`, `Reason, full name`)],
    ["news", L(`알림장`, `Parent bulletin`), L(`올린 가정통신문, 공개 체크한 일정, 급식, 분실물, 바뀐 과목`, `Published letters, public events, lunch, lost items, changed subjects`), L(`초안, 선생님 이름, 교체 사유, 분실물 특징 칸`, `Drafts, teachers' names, swap reason, the marks field`)],
    ["board", L(`전자칠판`, `Classroom board`), L(`바뀐 교시의 과목과 교실, 고사 시간표, 분실물 사진`, `Changed subject and room, the exam timetable, lost-item photos`), L(`선생님 이름, 교체 사유`, `Teachers' names, swap reason`)],
    ["clip", L(`생기부 점검`, `Record check`), L(`알림에는 건수, 점검표에는 내가 적은 요청(학년·반·번호)`, `Alert: a count only. Check sheet: my requests (grade, class, number)`), L(`학생 이름, 알림 속 요청 글과 적은 분 이름`, `Names; in the alert, the request text and its writer`)]
  ];

  window.LINKED_SCENES = function (D, o) {
    var E = D.E, NS = "http://www.w3.org/2000/svg";

    D.add({
      id: "lkIntro", part: o.part, label: L(`저절로 이어지는 것들`, `What connects by itself`), kind: "dark", min: 0.7, isNew: true, trans: "zoom",
      // 둘러보기(tour.html)에는 글 카드 하나 — 눌러 보는 쪽은 linked.html
      tour: {
        title: L(`한 번 적으면, 나머지는 저절로`, `Write it once, the rest follows`),
        html: "<p>" + L(`보건일지·위노트·수위실·알림장·전자칠판·생기부 점검이 AI 교무실 하나로 이어져 있습니다. 선생님은 평소 하던 일 한 가지만 하면 되고, 알아야 할 분께 <b>필요한 만큼만</b> 전해집니다.`, `The nurse's log, Wee Note, the gate, the parent bulletin, the classroom boards and the record check are all connected through AI Teachers' Office. A teacher does one ordinary task, as usual, and the people who need to know are told — <b>only as much as they need</b>.`) + "</p>" +
          '<div class="t-grid">' + ROWS.map(function (r) { return '<div class="t-box"><b>' + r[1] + "</b><span>" + L(`오가는 것`, `What goes`) + " — " + r[2] + "</span><span>" + L(`오가지 않는 것`, `What never does`) + " — " + r[3] + "</span></div>"; }).join("") + "</div>" +
          '<p class="t-note"><a href="linked.html">' + L(`장면 여섯을 직접 눌러 보기 →`, `Tap through the six scenes yourself →`) + "</a></p>"
      },
      notes: L(`AI 교무실의 가장 큰 강점은 기능 하나하나가 아니라 <b>서로 이어져 있다</b>는 점입니다. 보건실의 보건일지, 상담실의 위노트, 수위실, 학부모 알림장, 교실 전자칠판, 그리고 생기부 점검이 AI 교무실 하나로 이어져 있어서, 선생님은 평소 하던 일 한 가지만 하면 됩니다(보건일지와 위노트는 보건실·상담실 PC에서 쓰는 별도 프로그램입니다). 알아야 할 분께 <b>필요한 만큼만</b> 전해집니다. 다음 여섯 장면에서 노랑은 선생님이 하는 일, 하늘빛은 저절로 닿는 곳, 점선은 오가지 않는 것입니다. 같은 내용을 이 소개 사이트 첫 화면의 「한 번 적으면, 나머지는 저절로」에서 직접 눌러 볼 수 있습니다.`,
        `The biggest strength of AI Teachers' Office is not any single feature but that <b>the features are connected</b>. The nurse's log in the nurse's office, Wee Note in the counseling room, the gate, the parent bulletin, the classroom boards and the student-record check are all connected through AI Teachers' Office, so a teacher just does one ordinary task, as usual (the nurse's log and Wee Note are separate programs used on the nurse's office and counseling-room PCs). The people who need to know are told — <b>only as much as they need</b>. In the next six scenes, yellow is what a teacher does, sky blue is where it arrives by itself, and a dashed line is what never crosses over. You can tap through the same content yourself under “Write it once, the rest follows” on this intro site's first page.`),
      html: '<h2 class="lk-big">' + L(`<b>한 번</b> 적으면,<br><em>나머지는 저절로</em>`, `Write it <b>once</b>,<br><em>the rest follows</em>`) + "</h2>" +
        '<p class="lk-lede" style="margin:0">' + L(`보건실·상담실·수위실·교실 칠판·학부모 알림장이 <b>AI 교무실 하나로 이어져</b> 있습니다. 알아야 할 분께, <b>필요한 만큼만</b>.`, `The nurse's office, counseling room, gate, classroom boards and parent bulletin are <b>all connected through AI Teachers' Office</b>. Those who need to know are told — <b>only as much as they need</b>.`) + "</p>" +
        '<p class="lk-leg" style="margin:0"><span class="a"><i></i>' + L(`선생님이 하는 일`, `What a teacher does`) + '</span><span class="g"><i></i>' + L(`저절로 닿는 곳`, `Where it arrives by itself`) + '</span><span class="l"><i></i>' + L(`오가지 않는 것`, `Never crosses over`) + "</span></p>" + SKY,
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
      id: "lkSum", part: o.part, label: L(`이어지되, 넘어가지 않습니다`, `Connected, but never crossing over`), kind: "dark", min: 0.6, isNew: true, trans: "zoom",
      notes: L(`정리입니다. 이어 놓을수록 조심할 것은 <b>어디까지 보내느냐</b>입니다. 여섯 길 모두 받는 분이 움직이는 데 필요한 것만 지나가고, 나머지는 적은 자리에 남습니다. 보건일지와 위노트는 보건실·상담실 PC에서 쓰는 별도 프로그램이고, AI 교무실과는 미리 정해 둔 항목만 주고받습니다 — 정하지 않은 항목이 실려 오면 받지 않습니다. 같은 내용을 이 소개 사이트 첫 화면의 <b>「한 번 적으면, 나머지는 저절로」</b>에서 직접 눌러 볼 수 있습니다.`,
        `To sum up: the more you connect, the more it matters <b>how far each thing is sent</b>. On all six paths, only what the receiver needs in order to act passes through; the rest stays where it was written. The nurse's log and Wee Note are separate programs used on the nurse's office and counseling-room PCs, and they exchange only pre-agreed fields with AI Teachers' Office — a field that wasn't agreed is not accepted even if it is sent. You can tap through the same content yourself under <b>“Write it once, the rest follows”</b> on this intro site's first page.`),
      html: '<h2 class="lk-title">' + L(`이어지되, <em>넘어가지 않습니다</em>`, `Connected, <em>but never crossing over</em>`) + '</h2><p class="lk-sub" style="margin:0">' + L(`받는 분이 움직이는 데 필요한 것만 지나가고, 나머지는 적은 자리에 남습니다.`, `Only what the receiver needs in order to act passes through; the rest stays where it was written.`) + "</p>" +
        '<div class="lk-table">' + ROWS.map(function (r) { return '<div class="lk-row"><h4>' + ic(r[0]) + r[1] + '</h4><p class="go">' + r[2] + '</p><p class="no">' + r[3] + "</p></div>"; }).join("") + "</div>",
      build: function (el, A) {
        return [
          function (A) {
            A.kinetic(".lk-title", { delay: 100, each: 24 });
            A.rise(".lk-sub", { delay: 350 });
            A.rise(".lk-row", { delay: 500, each: 110, y: 26, snd: "pluck", v: 0.05 });
          },
          function (A) { A.lt({ tag: L("직접 눌러 보기", "Try it yourself"), title: L("소개 사이트 첫 화면 「한 번 적으면, 나머지는 저절로」", "On the intro site's first page: “Write it once, the rest follows”"), sub: "ai-office-intro.vercel.app/linked.html" + L("", "?lang=en"), tone: "dark" }); }
        ];
      }
    });
  };
})();
