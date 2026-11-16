/* 한국어 · English 전환 — 모든 페이지가 <head>에서 맨 먼저 읽는다.
 * 고르는 순서: 주소의 ?lang=en|ko → 이 기기에 기억한 것 → 한국어(기본). 영어로 보는 주소에는 ?lang=en이 붙어 그대로 나눠 줄 수 있다.
 * - 화면에 박힌 글: 요소에 data-i18n="키", 페이지 맨 아래 <template id="i18n-en">의 <div data-k="키">영어 HTML</div>로 바꾼다.
 *   속성은 data-i18n-attr="aria-label:키;title:키2", 문서 제목·설명은 키 _title·_desc.
 * - 스크립트가 그리는 글: L("한국어", "English").
 * - 전환 단추: [data-lang-switch] 자리에 「한국어 | EN」. 누르면 같은 페이지를 다른 언어로 다시 연다(보던 자리·발표 장면 그대로).
 */
(function () {
  "use strict";
  var KEY = "ai-office.lang";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function put(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* 저장이 막혀도 주소의 ?lang=로 간다 */ } }
  var q = null;
  try { q = new URLSearchParams(location.search).get("lang"); } catch (e) { q = null; }
  var lang = q === "en" || q === "ko" ? q : get();
  if (lang !== "en") lang = "ko";
  if (q === "en" || q === "ko") put(q);

  var root = document.documentElement;
  root.lang = lang;
  root.setAttribute("data-lang", lang);
  window.LANG = lang;
  window.L = function (ko, en) { return lang === "en" ? en : ko; };

  // 영어로 바꾸는 동안 한국어가 잠깐 비치지 않게(실패해도 곧 보이게)
  var css = document.createElement("style");
  css.textContent =
    'html[data-lang="en"]:not(.i18n-done) body{visibility:hidden}' +
    ".lang-sw{display:inline-flex;align-items:center;padding:3px;border-radius:999px;border:1px solid rgba(207,224,243,.38);background:rgba(4,12,24,.35);gap:2px;flex:none;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}" +
    ".lang-sw a{display:grid;place-items:center;min-width:44px;height:28px;padding:0 10px;border-radius:999px;font:700 13px/1 var(--body,system-ui,sans-serif);letter-spacing:.02em;color:#cfe0f3;text-decoration:none;white-space:nowrap}" +
    ".lang-sw a:hover{color:#fff}" +
    '.lang-sw a[aria-current="true"]{background:#fff;color:#06121f}' +
    ".lang-sw.light{border-color:var(--line,#dbe3ec);background:var(--surface,#fff)}" +
    ".lang-sw.light a{color:var(--muted,#55677f)}" +
    ".lang-sw.light a:hover{color:var(--ink,#0e1c30)}" +
    '.lang-sw.light a[aria-current="true"]{background:var(--ink,#0e1c30);color:var(--bg,#f2f5f9)}' +
    "@media print{.lang-sw{display:none!important}}";
  (document.head || root).appendChild(css);
  setTimeout(function () { root.classList.add("i18n-done"); }, 2500);

  // 다른 언어로 다시 열 주소: 다른 쿼리(?pw= 등)는 그대로, lang만 바꾼다. 보던 자리는 #으로.
  function anchor() {
    var D = window.DECK;
    if (D && D.state && D.scenes) return D.state.i >= 0 ? "#" + (D.state.i + 1) : location.hash; // 발표: 지금 장면 번호
    if ((window.scrollY || 0) < 160) return "";
    var best = null;
    var els = document.querySelectorAll("section[id], article[id], h2[id]");
    for (var i = 0; i < els.length; i++) {
      if (els[i].getBoundingClientRect().top <= 120) best = els[i]; else break;
    }
    return best ? "#" + best.id : location.hash;
  }
  function href(to) {
    var u = new URL(location.href);
    u.searchParams.set("lang", to);
    u.hash = anchor();
    return u.pathname.split("/").pop() + u.search + u.hash;
  }
  function go(to) {
    put(to);
    var h = href(to);
    // 걸어 둘 제목이 없으면 비율로 — 언어가 바뀌면 글 길이가 달라 정확한 자리 대신 비슷한 자리
    if (h.indexOf("#") < 0 && (window.scrollY || 0) > 160) {
      try { sessionStorage.setItem(KEY + ".y", String(window.scrollY / Math.max(1, document.documentElement.scrollHeight))); } catch (e) { /* 그냥 맨 위로 */ }
    }
    location.href = h;
  }
  window.addEventListener("load", function () {
    var y = null;
    try { y = sessionStorage.getItem(KEY + ".y"); sessionStorage.removeItem(KEY + ".y"); } catch (e) { y = null; }
    if (y && !location.hash) window.scrollTo(0, parseFloat(y) * document.documentElement.scrollHeight);
  });

  // 같은 사이트 안의 다른 페이지로 갈 때도 영어를 이어 간다(기억이 막힌 브라우저에서도)
  document.addEventListener("click", function (e) {
    if (lang !== "en" || e.defaultPrevented) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.closest(".lang-sw")) return;
    var h = a.getAttribute("href");
    if (!/^[\w.-]+\.html(?:[?#]|$)/.test(h)) return;
    var u = new URL(a.href);
    if (!u.searchParams.get("lang")) { u.searchParams.set("lang", "en"); a.href = u.href; }
  }, true);

  function mount() {
    var spots = document.querySelectorAll("[data-lang-switch]");
    Array.prototype.forEach.call(spots, function (el) {
      if (el._sw) return;
      el._sw = true;
      el.classList.add("lang-sw");
      el.setAttribute("role", "group");
      el.setAttribute("aria-label", lang === "en" ? "Language" : "언어");
      el.innerHTML = '<a href="?lang=ko" hreflang="ko" lang="ko" data-to="ko">한국어</a><a href="?lang=en" hreflang="en" lang="en" data-to="en">EN</a>';
      Array.prototype.forEach.call(el.querySelectorAll("a"), function (a) {
        var to = a.getAttribute("data-to");
        if (to === lang) a.setAttribute("aria-current", "true");
        a.addEventListener("click", function (e) {
          e.preventDefault();
          if (to !== lang) go(to);
        });
      });
    });
  }

  // 모든 페이지에 같은 자리 — 서명(만든이)과 배지. 페이지의 <template>이 같은 키를 주면 그쪽이 이긴다.
  var COMMON = {
    sig: "Made by<b>Seungyeol Lee</b><br>Myongji Middle School",
    by: "Made by <b>Seungyeol Lee</b> · Myongji Middle School",
    "b-label": "Digital badges · Seoul Metropolitan Office of Education",
    "b-lms": "Digital Teaching &amp; Learning badge",
    "b-lms-t": "Digital Teaching &amp; Learning · Seoul Metropolitan Office of Education",
    "b-ai": "AI Convergence Education badge",
    "b-ai-t": "AI Convergence Education · Seoul Metropolitan Office of Education",
    "b-content": "AI &amp; Digital Learning Materials badge",
    "b-content-t": "AI &amp; Digital Learning Materials · Seoul Metropolitan Office of Education"
  };
  function text(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent; }
  var applied = false;
  function apply() {
    mount();
    if (applied) return;
    applied = true;
    try {
      var t = document.getElementById("i18n-en");
      if (lang === "en") {
        var map = {};
        Object.keys(COMMON).forEach(function (k) { map[k] = COMMON[k]; });
        if (t && t.content) Array.prototype.forEach.call(t.content.querySelectorAll("[data-k]"), function (el) { map[el.getAttribute("data-k")] = el.innerHTML.trim(); });
        Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
          var k = el.getAttribute("data-i18n");
          if (map[k] != null) el.innerHTML = map[k];
          else if (window.console) console.warn("i18n: no en for", k);
        });
        Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-attr]"), function (el) {
          el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
            var p = pair.split(":"), name = (p[0] || "").trim(), k = (p[1] || "").trim();
            if (name && map[k] != null) el.setAttribute(name, text(map[k]));
          });
        });
        if (map._title) document.title = text(map._title);
        var md = document.querySelector('meta[name="description"]');
        if (md && map._desc) md.setAttribute("content", text(map._desc));
      }
    } finally {
      root.classList.add("i18n-done");
    }
  }
  document.addEventListener("DOMContentLoaded", apply);

  window.LANGSW = { lang: lang, href: href, go: go, apply: apply, mount: mount };
})();
