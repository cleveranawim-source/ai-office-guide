/* 선배식 명단 짧은 발표(약 6분) — 선배식 담당 선생님용. meal.html
 * 짧은 연수(mini-scenes.js)와 같은 엔진(deck.js)·같은 부품. 앱 화면은 img/meal-*.jpg(예시 데이터), 자리는 img/rects.js의 R(화면, 키).
 * 같은 내용의 따라하기 카드는 scenes.js의 earlyMeal — 앱이 바뀌면 둘을 함께 고친다.
 */
(function () {
  "use strict";
  var D = window.DECK, E = D.E;
  var R = window.R || function () { return null; };

  D.parts([
    { n: 0, name: "시작", color: "#8fd0ff" },
    { n: 1, name: "올리기", color: "#7fc8a9" },
    { n: 2, name: "고치기", color: "#e59a7a" },
    { n: 3, name: "마무리", color: "#8fd0ff" }
  ]);

  var css = document.createElement("style");
  css.textContent = `
  .cv-brand{left:140px;top:116px;display:flex;gap:22px;align-items:center}
  .cv-brand img{width:88px;height:88px;border-radius:24px;background:#fff;padding:12px}
  .cv-brand small{display:block;font:600 18px var(--mono);letter-spacing:.26em;color:var(--glow)}
  .cv-brand b{font:800 36px var(--display);letter-spacing:-.01em}
  .cv-kicker{left:140px;top:300px;font:700 30px var(--body);color:var(--glow);letter-spacing:.05em}
  .by-line{left:140px;bottom:56px;display:flex;align-items:center;gap:12px;font:500 24px var(--body);color:rgba(207,224,243,.72);letter-spacing:.02em}
  .by-line img{height:80px;width:auto;margin-right:6px;filter:drop-shadow(0 8px 18px rgba(0,0,0,.35))}
  .by-line b{color:#fff;font-weight:700}
  .by-line.under{left:auto;bottom:auto;right:124px;justify-content:flex-end;top:860px;text-align:right}
  .cv-title{left:130px;top:352px;font:900 132px/1.08 var(--display);letter-spacing:-.045em;color:#fff}
  .cv-title em{color:var(--glow)}
  .cv-lead{left:140px;top:800px;font:500 32px/1.55 var(--body);color:#cfe0f3}
  .cv-lead b{color:#fff}
  .cv-qr{right:150px;top:250px;width:430px;padding:34px 34px 30px;border-radius:32px;background:#fff;color:var(--ink);text-align:center;box-shadow:0 40px 90px rgba(0,0,0,.45)}
  .cv-qr img{width:100%;display:block}
  .cv-qr p{font:600 25px var(--mono);margin-top:14px}
  .cv-qr small{font:500 20px var(--body);color:var(--muted)}
  .steps.tight{gap:8px}
  .steps.tight li{font-size:25px;padding:10px 18px 10px 12px}
  .steps.tight li::before{width:44px;height:44px;font-size:21px}
  .steps.xtight{gap:5px}
  .steps.xtight li{font-size:23px;line-height:1.36;padding:7px 16px 7px 10px}
  .steps.xtight li::before{width:40px;height:40px;font-size:19px}
  .cl-title{left:132px;top:130px;font:900 120px/1.08 var(--display);letter-spacing:-.04em}
  .cl-title em{color:var(--glow)}
  .cl-do{left:140px;top:430px;width:1040px;display:grid;gap:10px}
  .cl-do div{display:grid;grid-template-columns:56px 1fr;gap:22px;align-items:center;padding:10px 24px;border-radius:22px;background:rgba(6,18,31,.72);border:1px solid rgba(143,208,255,.22);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
  .cl-do i{width:56px;height:56px;border-radius:18px;background:var(--glow);color:var(--night);display:grid;place-items:center;font:700 30px var(--mono);font-style:normal}
  .cl-do b{display:block;font:800 30px/1.25 var(--display);color:#fff;letter-spacing:-.02em}
  .cl-do span{display:block;font:500 22px/1.4 var(--body);color:#bcd2ea;margin-top:4px}
  .cl-ask{right:120px;top:560px;width:560px;text-align:right;padding:34px 40px;border-radius:28px;background:rgba(6,18,31,.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(143,208,255,.25)}
  .cl-ask strong{color:var(--glow)}
  .cl-ask b{display:block;font:900 72px/1.1 var(--display);letter-spacing:-.03em}
  .cl-ask span{display:block;margin-top:18px;font:500 28px/1.5 var(--body);color:#cfe0f3}

  .fl{top:330px;width:500px;min-height:370px;padding:38px 36px}
  .fl .no{display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:var(--brand);color:#fff;font:700 28px var(--mono);margin-bottom:24px}
  .fl h3{font:800 42px/1.25 var(--display);letter-spacing:-.02em;margin-bottom:16px}
  .fl p{font:500 27px/1.55 var(--body);color:var(--muted)}
  .fl p b{color:var(--ink)}
  .fl.you{border-color:var(--brand);box-shadow:0 0 0 3px rgba(41,92,158,.15),0 18px 46px rgba(41,92,158,.16)}
  .fl-ar{top:490px;width:54px;text-align:center;font:800 44px var(--body);color:var(--brand)}
  .fl-foot{left:120px;top:770px;font:600 30px/1.5 var(--body);color:var(--brand-deep)}

  .xl{left:120px;top:320px;width:940px;border-radius:18px;overflow:hidden;background:#fff;border:1px solid #b9c6d6;box-shadow:0 30px 70px rgba(14,28,48,.16)}
  .xl .bar{padding:14px 24px;background:#1d7044;color:#fff;font:700 24px var(--body)}
  .xl table{width:100%;border-collapse:collapse;table-layout:fixed;font:500 28px var(--body);color:var(--ink)}
  .xl td,.xl th{border:1px solid #d5dde8;padding:12px 18px;text-align:left;font-weight:500;transition:background .4s,box-shadow .4s}
  .xl th{background:#eef2f7;color:#8796ab;font:500 20px var(--mono);text-align:center;padding:6px}
  .xl .rn{width:64px;background:#eef2f7;color:#8796ab;font:500 20px var(--mono);text-align:center;padding:6px}
  .xl .hd td:not(.rn){font-weight:800}
  .xl.f1 .hd td:not(.rn){background:#fff1cf}
  .xl.f2 .club{background:#e3edf8}
  .xl.f3 .chk{background:#fde9e2}
  .xl .tabs{display:flex;gap:6px;padding:10px 18px;background:#eef2f7;font:600 20px var(--body);color:var(--muted)}
  .xl .tabs span{padding:5px 18px;border-radius:8px}
  .xl .tabs .on{background:#fff;color:#1d7044}
  .xn{left:1110px;top:320px;width:690px;display:grid;gap:16px}
  .xn li{padding:22px 28px;border-radius:20px;background:var(--surface);border:1.5px solid var(--line);transition:border-color .4s,box-shadow .4s,opacity .4s}
  .xn li.on{border-color:var(--brand);box-shadow:0 14px 34px rgba(14,28,48,.12)}
  .xn h4{font:800 31px/1.3 var(--display);letter-spacing:-.02em;color:var(--ink)}
  .xn p{font:500 25px/1.5 var(--body);color:var(--muted);margin-top:6px}
  .xn p b{color:var(--ink)}
  .cv-lead{top:850px}
  .meal-end .cl-do{top:420px;width:1020px}
  .meal-end .by-line.under{top:880px}
  `;
  document.head.appendChild(css);

  // ── 부품 ──
  function scr(inner) { return '<div class="scr">' + inner + "</div>"; }
  function shot(name) { return scr('<img class="shot" src="img/' + name + '.jpg" alt="">'); }
  function cam(screens) { return '<div class="cam"><div class="rig"><div class="phone"><div class="screen">' + screens.join("") + '<div class="fx"></div></div></div></div></div>'; }
  function strip(s) { return String(s).replace(/<[^>]+>/g, ""); }
  function rectOf(el, scrEl) {
    var x = 0, y = 0, n = el;
    while (n && n !== scrEl) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return [x, y, el.offsetWidth, el.offsetHeight];
  }
  function darkBg(art, flip) {
    return '<div class="art-wrap' + (flip ? " flip" : "") + '"><img src="img/art/' + art + '.jpg" alt=""></div><div class="shade"></div><div class="grain"></div><div class="vignette"></div>';
  }

  // ── 실습·둘러보기: 왼쪽 단계, 오른쪽 휴대폰(넘길 때마다 누를 곳으로 들어감) ──
  function practice(o) {
    D.add({
      id: o.id, part: o.part, label: o.label, kind: "light practice", min: o.min, practiceMin: o.practiceMin, isNew: o.isNew, notes: o.notes, trans: o.trans || "push",
      html: '<div class="chiprow">' + o.chips.map(function (c) { return '<span class="chip ' + (c.c || "") + '">' + c.t + "</span>"; }).join("") + "</div>" +
        '<h2 class="title">' + o.title + "</h2>" +
        '<ol class="steps">' + o.steps.map(function (s) { return "<li" + (s.warn ? ' class="warn"' : "") + "><span>" + s.t + "</span></li>"; }).join("") + "</ol>" +
        (o.note ? '<div class="side-note ' + (o.note.tone || "") + '">' + o.note.html + "</div>" : "") +
        cam(o.screens),
      build: function (el, A) {
        var P = null, lis = A.$$(".steps li"), wlt = null;
        function place() {
          var n = A.$(".side-note"), s = A.$(".steps");
          // 단계가 많아 아래 띠(928px~)에 닿으면 한 번 더 촘촘하게
          if (!n) { if (s.offsetTop + s.offsetHeight > 900) s.classList.add("tight"); if (s.offsetTop + s.offsetHeight > 912) s.classList.add("xtight"); return; }
          if (s.offsetTop + s.offsetHeight > 700) s.classList.add("tight");
          var top = s.offsetTop + s.offsetHeight + 22;
          n.style.top = Math.min(top, 912 - n.offsetHeight) + "px";
        }
        var beats = [function (A) {
          place();
          A.wipe(".chiprow > *", { each: 110 });
          A.kinetic(".title", { delay: 120, each: 22 });
          A.rise(".steps li", { delay: 420, each: 70, y: 26, snd: "pluck", v: 0.05 });
          if (A.$(".side-note")) A.rise(".side-note", { delay: 520 + lis.length * 70, y: 20 });
          P = A.phone(".cam", o.phone);
          P.enter({ delay: 160 });
          A.lt(Object.assign({ tag: o.num ? "실습 " + o.num : "둘러보기", title: o.ltTitle || strip(o.title), sub: o.sub || (o.practiceMin ? "휴대폰으로 함께 따라 해 보세요" : "화면을 보며 함께 확인해요"), timer: o.practiceMin, delay: 1000 }, o.lt || {}));
        }];
        o.steps.forEach(function (st, i) {
          beats.push(function (A) {
            lis.forEach(function (li, k) { li.classList.toggle("on", k === i); li.classList.toggle("done", k < i); });
            A.go(lis[i], [{ transform: "translateX(-16px)" }, { transform: "none" }], { d: 520, e: E.out });
            if (st.s != null) P.show(st.s);
            var r = st.r;
            if (typeof r === "string") { var tgt = P.el(st.s != null ? st.s : 0).querySelector(r); r = tgt ? rectOf(tgt, P.el(st.s != null ? st.s : 0)) : null; }
            if (r) P.focus(r, { z: st.z, tone: st.warn ? "warn" : (st.newf ? "new" : ""), label: st.label, fy: st.fy, d: st.s != null ? 900 : 820 });
            else P.wide();
            if (wlt) { A.ltOut(wlt); wlt = null; }
            if (st.warn) wlt = A.lt({ tone: "warn up", tag: "오늘은 누르지 않아요", title: st.warn, delay: 350 });
          });
        });
        beats.push(function (A) {
          lis.forEach(function (li) { li.classList.remove("on"); li.classList.add("done"); });
          P.wide();
          if (wlt) { A.ltOut(wlt); wlt = null; }
        });
        return beats;
      }
    });
  }

  // ════════════════════════════════════════════════════════════
  // 시작
  // ════════════════════════════════════════════════════════════
  D.add({
    id: "cover", part: 0, label: "표지", kind: "dark", min: 0.4, trans: "fade", bgm: "lobby",
    notes: "선배식 명단을 올리는 선생님을 위한 짧은 발표입니다. 예전처럼 명단을 따로 전하지 않아도, <b>엑셀을 한 번 올리면 급식실 태블릿까지</b> 갑니다. 컴퓨터로 AI 교무실을 열어 두고 함께 보시면 좋습니다.",
    html: darkBg("cover") +
      '<div class="abs cv-brand"><img src="img/symbol-128.png" alt=""><div><small>MYONGJI MIDDLE SCHOOL</small><b>AI 교무실</b></div></div>' +
      '<p class="abs cv-kicker">선배식 담당 선생님께 · 약 6분</p>' +
      '<h1 class="abs cv-title"><span class="ln">선배식 명단,</span><span class="ln"><em>엑셀 한 번</em>이면</span><span class="ln">급식실까지</span></h1>' +
      '<p class="abs cv-lead">더보기 → 「학생」 묶음 → <b>선배식 명단</b></p>' +
      '<div class="abs cv-qr"><img src="img/qr.svg" alt="mjms-office.vercel.app 주소 QR 코드"><p>mjms-office.vercel.app</p><small>카메라로 찍으면 바로 열립니다</small></div>' +
      '<p class="abs by-line"><img src="img/yeol.png" alt=""><span>만든이 <b>명지중학교 이승열</b></span></p>',
    build: function (el, A) {
      return [function (A) {
        A.go(".art-wrap img", [{ transform: "scale(1.35)", filter: "brightness(.3)" }, { transform: "scale(1.12)", filter: "brightness(1)" }], { d: 2200, e: E.out });
        A.kenburns(".art-wrap img", { from: "scale(1.12)", to: "scale(1.03) translate(-1.5%, 0.8%)", d: 60000, delay: 2200 });
        A.pop(".cv-brand img", { delay: 200, s: 0.4 });
        A.wipe(".cv-brand div", { delay: 380 });
        A.wipe(".cv-kicker", { delay: 520 });
        var t = A.kinetic(".cv-title", { delay: 640, each: 44, punch: 2.1 });
        A.rise(".cv-lead", { delay: t + 200 });
        A.go(".cv-qr", [{ transform: "translateX(220px)", opacity: 0 }, { transform: "none", opacity: 1 }], { d: 1300, delay: 700, e: E.out });
      }];
    }
  });

  D.add({
    id: "flow", part: 0, label: "명단이 가는 길", kind: "light", min: 0.7, trans: "whip",
    notes: "선생님이 하실 일은 <b>맨 왼쪽 하나</b>입니다. 엑셀을 올리고 기간을 고르면, AI 교무실이 주말과 쉬는 날을 빼고 날짜마다 명단을 준비합니다. 급식실 태블릿은 <b>그날 명단만</b> 저절로 받아 갑니다. 학생이 학생증을 대면 선배식 대상인지 알 수 있고, 엑셀에 동아리를 적었으면 동아리 이름도 말해 줍니다. <b>학생 이름은 AI 교무실에 저장되지 않습니다.</b>",
    html: '<div class="chiprow"><span class="chip">한눈에</span></div>' +
      '<h2 class="title">선생님이 하실 일은 <em>하나</em>입니다</h2>' +
      '<div class="abs card fl you" style="left:120px"><i class="no" style="font-style:normal">1</i><h3>선생님</h3><p><b>엑셀을 올리고<br>기간을 고릅니다</b></p></div>' +
      '<div class="abs fl-ar" style="left:643px">→</div>' +
      '<div class="abs card fl" style="left:710px"><i class="no" style="font-style:normal">2</i><h3>AI 교무실</h3><p>주말과 쉬는 날을 빼고<br><b>날짜마다 명단을 준비</b>합니다</p></div>' +
      '<div class="abs fl-ar" style="left:1233px">→</div>' +
      '<div class="abs card fl" style="left:1300px"><i class="no" style="font-style:normal">3</i><h3>급식실 태블릿</h3><p><b>그날 명단</b>을 저절로 받아<br>학생증을 대면 알려 줍니다</p></div>' +
      '<p class="abs fl-foot">학생 이름은 AI 교무실에 저장하지 않습니다.</p>',
    build: function (el, A) {
      var c = A.$$(".fl"), r = A.$$(".fl-ar");
      return [function (A) {
        A.wipe(".chiprow > *"); A.kinetic(".title", { delay: 100, each: 26 });
        A.hide(".fl"); A.hide(".fl-ar"); A.hide(".fl-foot");
        A.rise(c[0], { delay: 600 });
      }, function (A) { A.rise(r[0], { y: 0 }); A.rise(c[1], { delay: 150 }); },
      function (A) { A.rise(r[1], { y: 0 }); A.rise(c[2], { delay: 150 }); },
      function (A) { A.rise(".fl-foot"); }];
    }
  });

  // ════════════════════════════════════════════════════════════
  // 1부 · 올리기
  // ════════════════════════════════════════════════════════════
  var ROWS = [["합창부", 2, 1, "김하늘"], ["합창부", 2, 3, "이서연"], ["합창부", 2, 5, "박도윤"], ["합창부", 3, 2, "최가온"], ["합창부", 3, 4, "정다온"]];
  D.add({
    id: "sheet", part: 1, label: "엑셀 양식 적기", kind: "light", min: 1.2,
    notes: "「양식 내려받기」를 누르면 이 엑셀이 나옵니다. ① <b>첫 줄은 그대로</b> 두세요. 학년·반·이름 제목이 없으면 읽지 않습니다. ② 그 아래에 학생을 한 줄씩. <b>동아리는 비워도 됩니다</b>. ③ <b>반은 꼭 확인</b>해 주세요. 반을 틀리게 적었는데 그 반에 같은 이름의 학생이 있으면 그 학생이 대상이 됩니다. ④ 같은 반에 이름이 같은 학생이 있을 때만 첫 줄에 <b>「번호」</b> 칸을 더합니다. 제목은 꼭 「번호」 두 글자로 적습니다. 화면의 동아리·이름은 예시입니다.",
    html: '<div class="chiprow"><span class="chip">1. 엑셀</span><span class="chip ghost">양식 내려받기</span></div>' +
      '<h2 class="title">첫 줄은 그대로, <em>그 아래에 한 줄씩</em></h2>' +
      '<div class="abs xl"><div class="bar">선배식 명단 양식.xlsx</div><table><tr><th class="rn"></th><th>A</th><th>B</th><th>C</th><th>D</th></tr>' +
      '<tr class="hd"><td class="rn">1</td><td class="club">동아리</td><td>학년</td><td class="chk">반</td><td class="chk">이름</td></tr>' +
      ROWS.map(function (r, i) { return '<tr><td class="rn">' + (i + 2) + '</td><td class="club">' + r[0] + "</td><td>" + r[1] + '</td><td class="chk">' + r[2] + '</td><td class="chk">' + r[3] + "</td></tr>"; }).join("") +
      '</table><div class="tabs"><span class="on">선배식 명단</span><span>쓰는 법</span></div></div>' +
      '<ul class="abs xn"><li><h4>첫 줄은 지우지 마세요</h4><p>「학년 · 반 · 이름」 제목이 있어야 읽습니다</p></li>' +
      "<li><h4>동아리는 비워도 됩니다</h4><p>적으면 태블릿이 동아리 이름도 말해 줍니다</p></li>" +
      "<li><h4>반과 이름은 한 번 더 확인</h4><p>반이 틀리면 <b>그 반의 같은 이름 학생</b>이 대상이 될 수 있습니다</p></li>" +
      "<li><h4>같은 반에 이름이 같다면</h4><p>첫 줄에 <b>「번호」</b> 칸을 더하고 번호를 적습니다</p></li></ul>",
    build: function (el, A) {
      var x = A.$(".xl"), lis = A.$$(".xn li");
      function at(i) { return function (A) { [1, 2, 3].forEach(function (k) { x.classList.toggle("f" + k, k === i + 1); }); lis.forEach(function (l, k) { l.classList.toggle("on", k === i); }); A.rise(lis[i], { y: 24 }); }; }
      return [function (A) {
        A.wipe(".chiprow > *"); A.kinetic(".title", { delay: 100, each: 26 });
        A.hide(".xn li");
        A.go(".xl", [{ opacity: 0, transform: "translateY(50px)" }, { opacity: 1, transform: "none" }], { d: 900, delay: 350, e: E.out });
      }, at(0), at(1), at(2), at(3)];
    }
  });

  practice({
    id: "upload", part: 1, num: null, label: "올리고 미리보기 확인", min: 1.2,
    chips: [{ t: "2. 올리기" }, { t: "휴대폰·컴퓨터 모두", c: "ghost" }], title: "올리면 <em>미리보기</em>부터",
    steps: [
      { t: '더보기 → 「학생」 묶음 → <span class="k">선배식 명단</span>. 맨 위는 <b>오늘 대상</b>', s: 0, r: R("meal-list", "today") },
      { t: '<span class="k">엑셀 파일 올리기</span>를 눌러 저장한 파일 고르기', s: 0, r: R("meal-list", "up") },
      { t: '<span class="q">「읽은 학생 5명」</span> — <b>인원과 반·이름</b> 확인', s: 1, r: R("meal-preview", "table") }
    ],
    note: { html: "<span>「고칠 줄」이 나오면 엑셀에서 그 줄을 고쳐 <b>다른 파일 고르기</b>로 다시 올립니다. 아직 아무것도 등록되지 않은 상태예요.</span>" },
    lt: { tag: "올리기", title: "올려도 아직 등록 전입니다", sub: "미리보기에서 확인하고, 다음 장면에서 기간을 고릅니다" },
    screens: [shot("meal-list"), shot("meal-preview")],
    notes: "더보기의 「학생」 묶음에서 <b>선배식 명단</b>을 엽니다. 맨 위에는 오늘 대상이 동아리별로 몇 명인지 보입니다. <b>엑셀 파일 올리기</b>를 누르고 저장한 파일을 고르면 <b>미리보기</b>가 나옵니다. 이때는 아직 등록되지 않았으니 안심하고 확인하세요. 읽은 인원이 맞는지, 반과 이름이 맞는지 봅니다. 고칠 줄이 나오면 몇 행인지 알려 주니 엑셀에서 고쳐 다시 올립니다. 화면의 동아리·이름은 예시입니다."
  });

  practice({
    id: "period", part: 1, num: null, label: "기간 고르고 넣기", min: 1,
    chips: [{ t: "3. 기간" }], title: "시작일과 끝일만 <em>고르면 끝</em>",
    steps: [
      { t: "<b>시작일 · 끝일</b> 고르기. 하루만이면 같은 날로", s: 0, r: R("meal-period", "dates") },
      { t: '<span class="q">「적용되는 날」</span> 확인 — <b>주말과 쉬는 날은 저절로</b> 빠집니다', s: 0, r: R("meal-period", "period"), z: 1.9 },
      { t: '<span class="k">이 기간에 넣기</span> → 아래 <b>올린 명단</b>에 한 줄이 생기면 끝', s: 0, r: R("meal-period", "save"), z: 1.9 }
    ],
    note: { html: "<span>날짜는 <b>7일 전부터 60일 뒤까지</b>. 여러 동아리의 기간이 겹쳐도 됩니다 — 따로 올리면 그날 것이 합쳐집니다(하루 500명까지).</span>" },
    lt: { tag: "기간", title: "12/21(월)~12/28(월) → 수업일 5일", sub: "주말 이틀과 성탄절이 저절로 빠졌습니다" },
    screens: [shot("meal-period")],
    notes: "시작일과 끝일을 고릅니다. 예시는 12월 21일부터 28일까지인데 <b>수업일 5일</b>로 나옵니다. 주말 이틀과 성탄절이 저절로 빠졌기 때문입니다. 「적용되는 날」이 맞으면 <b>이 기간에 넣기</b>를 누릅니다. 아래 「올린 명단」에 한 줄이 생기면 끝입니다. 급식실에 따로 보내지 않아도 됩니다. 여러 동아리가 겹치는 기간은 동아리마다 따로 올리면 됩니다."
  });

  // ════════════════════════════════════════════════════════════
  // 2부 · 고치기
  // ════════════════════════════════════════════════════════════
  practice({
    id: "fix", part: 2, num: null, label: "지우고 다시 올리기", min: 0.8,
    chips: [{ t: "고칠 때" }], title: "바꿀 때는 <em>지우고 다시</em>",
    steps: [
      { t: '<b>올린 명단</b>에서 고칠 명단의 <span class="k">지우기</span>', s: 0, r: R("meal-list", "list") },
      { t: '<span class="q">「기간 전체에서 지울까요?」</span> → <span class="k">지우기</span>. 다른 동아리 명단은 그대로', s: 1, r: R("meal-del", "ask") },
      { t: "엑셀을 고쳐 <b>새 기간으로 다시 올리기</b>", s: 1, r: R("meal-list", "up") }
    ],
    note: { html: "<span>이름을 저장하지 않으므로 <b>기간만 늘리거나 한 명만 고칠 수는 없습니다</b>. 올린 엑셀은 끝날 때까지 갖고 계세요.</span>" },
    lt: { tag: "고칠 때", title: "엑셀 파일은 버리지 마세요", sub: "다시 올릴 때 필요합니다" },
    screens: [shot("meal-list"), shot("meal-del")],
    notes: "학생이 바뀌거나 기간이 달라지면 <b>지우고 다시 올립니다</b>. 지우기를 누르면 한 번 더 묻고, 그 명단만 기간 전체에서 빠집니다. 다른 동아리 명단은 그대로입니다. AI 교무실에는 학생 이름이 남지 않아서 기간만 늘리거나 한 명만 고칠 수 없습니다. 그래서 <b>올린 엑셀은 선배식이 끝날 때까지 갖고 계시라</b>고 말씀드립니다. 지난 명단은 30일이 지나면 저절로 지워집니다."
  });

  // ════════════════════════════════════════════════════════════
  // 마무리
  // ════════════════════════════════════════════════════════════
  var DO = [
    ["1", "양식의 첫 줄은 그대로", "동아리 · 학년 · 반 · 이름"],
    ["2", "미리보기에서 반과 이름 확인", "반이 틀리면 다른 학생이 대상이 될 수 있어요"],
    ["3", "「적용되는 날」 확인하고 넣기", "주말과 쉬는 날은 저절로 빠집니다"],
    ["4", "엑셀은 끝날 때까지 보관", "바꿀 때는 지우고 다시 올립니다"]
  ];
  D.add({
    id: "closing", part: 3, label: "마무리 · 네 가지만", kind: "dark", min: 0.7, trans: "whip", bgm: "end",
    notes: "네 가지만 기억하시면 됩니다. 첫 줄은 그대로, 반과 이름 확인, 적용되는 날 확인, 엑셀 보관. 급식실 태블릿에 <b>「확인 필요」</b>가 나오면 그 반에 없는 이름이거나 같은 반에 이름이 같은 학생이 있다는 뜻이니, 엑셀을 고쳐 다시 올리면 됩니다. 막히면 <b>교목실</b>로 오시면 됩니다. 같은 내용은 따라하기 안내의 「선배식 명단」 카드에 있습니다.",
    html: darkBg("closing") + '<div class="meal-end">' +
      '<h2 class="abs cl-title"><span class="ln">이 <em>네 가지</em>만</span><span class="ln">기억하세요</span></h2>' +
      '<div class="abs cl-do">' + DO.map(function (d) { return "<div><i>" + d[0] + "</i><p><b>" + d[1] + "</b><span>" + d[2] + "</span></p></div>"; }).join("") + "</div>" +
      '<p class="abs cl-ask"><b>막히면</b><span>태블릿에 「확인 필요」가 나오거나<br>궁금하면 <strong>교목실</strong>로 오세요</span></p>' +
      '<p class="abs by-line under"><img src="img/yeol.png" alt=""><span>만든이 <b>명지중학교 이승열</b></span></p></div>',
    build: function (el, A) {
      return [function (A) {
        A.go(".art-wrap img", [{ transform: "scale(1.3) translate(2%,2%)", filter: "brightness(.35)" }, { transform: "scale(1.1)", filter: "brightness(1)" }], { d: 2000, e: E.out });
        A.kenburns(".art-wrap img", { from: "scale(1.1)", to: "scale(1.03) translate(-1.2%, -0.8%)", d: 45000, delay: 2000 });
        A.kinetic(".cl-title", { delay: 400, each: 40, punch: 2.2 });
        A.hide(".cl-do div"); A.hide(".cl-ask");
      }, function (A) {
        A.rise(".cl-do div", { each: 160, y: 30, snd: "pluck", v: 0.07, lead: 200 });
      }, function (A) {
        A.go(".cl-ask", [{ opacity: 0, transform: "translateX(60px)" }, { opacity: 1, transform: "none" }], { d: 900, e: E.out });
      }];
    }
  });
})();
