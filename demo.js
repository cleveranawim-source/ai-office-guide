/* 체험판(mjms-demo) 상태 — 여기 한 곳만 고친다.
 * 다시 열면 open: true, until에 닫는 날(YYYY-MM-DD — 체험판의 NEXT_PUBLIC_DEMO_UNTIL과 같은 날).
 * 닫혀 있으면 첫 화면·체험 안내·발표의 체험판 장면·진행 꾸러미가 「지금은 닫혀 있어요」로 바뀐다.
 * until이 지나면 open이 true여도 닫힌 것으로 본다(체험판이 그날 뒤로는 「끝났습니다」만 띄운다). */
(function () {
  "use strict";
  var S = { open: true, until: "2027-01-15" };
  var today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // 서울 날짜
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(S.until || "");
  S.isOpen = !!S.open && (!m || today <= S.until);
  S.untilKo = m ? (+m[2]) + "월 " + (+m[3]) + "일" : "";
  S.untilEn = m ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m[2] - 1] + " " + (+m[3]) : "";
  window.DEMO_STATE = S;
})();
