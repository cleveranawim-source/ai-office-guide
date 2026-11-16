/* 「내일 해 볼 부탁 열 문장」 — 연수 발표·소개 발표·따라하기 안내·둘러보기·첫 화면이 함께 쓴다.
 * 앱에 실제로 있는 답·카드만 싣는다(lib/ai/tools.ts). 카드는 누르기 전까지 초안이다. */
window.ASKS = [
  { say: "이번 주 학사일정 알려 줘", got: "요일별로 정리한 답" },
  { say: "수행평가 못 본 학생은 어떻게 처리해?", got: "자료실 근거와 함께 답" },
  { say: "다음 주 목요일 4~7교시 출장, 교체해 줘", got: "수업 교체안" },
  { say: "2학년 담임 선생님들께 상담 기록 금요일까지 내 달라고 넵 보내 줘", got: "넵 초안" },
  { say: "금요일 15:30 연구부 협의회 서명부 만들어 줘", got: "회의 서명부" },
  { say: "11월 3~5일 공개수업 가정통신문 초안 써 줘", got: "가정통신문 초안" },
  { say: "2-3 교실 전자칠판 터치가 자꾸 안 돼요, 수리 요청해 줘", got: "수리 요청" },
  { say: "오늘 2-2반이랑 2-3반 5단원 했어, 진도표에 적어 줘", got: "진도표 적기 카드" },
  { say: "논설문 주장과 근거 찾기 학습지 만들어 줘", got: "학습지 한글 파일" },
  { say: "이 학부모 문자에 답장 초안 써 줘", got: "답장 초안" }
];
window.ASKS_MORE = "이 밖에도 학년·반 칠판에 안내·쪽지 띄우기·교과협의록·통신문 번호·도서관 다목적실 신청·희망도서(신청 기간에)·사진으로 분실물 넣기·교무부 보강 모집";
// English (lang.js가 정한 window.LANG). 앱은 한국어라 ko에 원문을 둔다 — 영어로 물어도 되고, 원문을 붙여 넣어도 된다.
if (window.LANG === "en") {
  window.ASKS = [
    { say: "What's on the school calendar this week?", got: "an answer sorted by day", ko: "이번 주 학사일정 알려 줘" },
    { say: "How do I handle a student who missed a performance assessment?", got: "an answer citing the school's documents", ko: "수행평가 못 본 학생은 어떻게 처리해?" },
    { say: "I'm away on a business trip next Thursday, periods 4–7 — swap my classes", got: "a class-swap plan", ko: "다음 주 목요일 4~7교시 출장, 교체해 줘" },
    { say: "Send a Nep to the 2nd-year homeroom teachers asking for counseling records by Friday", got: "a Nep draft", ko: "2학년 담임 선생님들께 상담 기록 금요일까지 내 달라고 넵 보내 줘" },
    { say: "Make a sign-in sheet for the research department meeting on Friday at 15:30", got: "a meeting sign-in sheet", ko: "금요일 15:30 연구부 협의회 서명부 만들어 줘" },
    { say: "Draft a letter home about the open classes on Nov 3–5", got: "a letter-home draft", ko: "11월 3~5일 공개수업 가정통신문 초안 써 줘" },
    { say: "The smart board in room 2-3 keeps missing touches — file a repair request", got: "a repair request", ko: "2-3 교실 전자칠판 터치가 자꾸 안 돼요, 수리 요청해 줘" },
    { say: "Today I did unit 5 with classes 2-2 and 2-3 — log it in my progress chart", got: "a progress-log card", ko: "오늘 2-2반이랑 2-3반 5단원 했어, 진도표에 적어 줘" },
    { say: "Make a worksheet on finding claims and evidence in argumentative essays", got: "a worksheet as a Hangul file", ko: "논설문 주장과 근거 찾기 학습지 만들어 줘" },
    { say: "Draft a reply to this parent's text message", got: "a reply draft", ko: "이 학부모 문자에 답장 초안 써 줘" }
  ];
  window.ASKS_MORE = "Also: notices and memos on a grade's or class's board, subject meeting minutes, letter-home numbers, booking the library's multipurpose room, book requests (during the request period), adding lost items from a photo, and calling for cover teachers";
}
