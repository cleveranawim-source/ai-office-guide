/* 소개 발표 English — lang.js가 en일 때만 intro-scenes.js 앞에서 읽는다(intro.html·tour.html·visit.html·host.html).
 * 한국어 장면 파일(intro-scenes.js)은 그대로 두고, 여기의 [한국어, English] 짝으로 바꿔 끼운다:
 *   - 문자열 전체가 같으면 그대로 바꾸고(짧은 이름·단계 한 줄·노트 한 단락),
 *   - 아니면 6자 이상인 한국어 조각을 긴 것부터 찾아 바꾼다(장면 HTML 속 문장).
 * 한국어 쪽 문장을 고치면 여기 짝도 함께 고친다 — 못 찾으면 그 문장만 한국어로 남는다(확인: 영어로 열어 한글이 남은 곳 찾기).
 * 체험판 화면은 한국어라 누를 단추 이름(예: [교실 칠판 띄우기], 홍길동)은 한국어 그대로 둔다.
 */
(function () {
  "use strict";
  if (window.LANG !== "en") return;
  var HANGUL = /[가-힣]/;
  var PAIRS = [];
  function add(list) { PAIRS = PAIRS.concat(list); }

  // ── 부분 이름·칩·공통 ──
  add([
    [`시작`, `Start`],
    [`AI와 일하기`, `Working with AI`],
    [`매일 여는 화면`, `Everyday screens`],
    [`함께 일하기`, `Working together`],
    [`수업`, `Teaching`],
    [`학교 생활`, `School life`],
    [`우리 학교에서도 하려면`, `At your school`],
    [`마무리`, `Wrapping up`],
    [`한 문장이면`, `One sentence`],
    [`실제 화면`, `Real screens`],
    [`AI 교무실은`, `What it is`],
    [`기능 한눈에`, `Features at a glance`],
    [`원칙`, `Principles`],
    [`선생님의 하루`, `A teacher's day`],
    [`교실 칠판`, `Classroom board`],
    [`우리 학교에서도`, `At your school`],
    [`준비물`, `What you need`],
    [`만드는 방식`, `How we build`],
    [`정리`, `Summary`],
    [`기억하실 한 장`, `One page to remember`],
    [`체험판`, `Demo`],
    [`만든이 <b>명지중학교 이승열</b>`, `Made by <b>Seungyeol Lee</b> · Myongji Middle School`],
    [`alt="체험 안내 QR 코드"`, `alt="QR code for the demo guide"`],
    [`src="img/qr-visit.svg"`, `src="img/qr-visit-en.svg"`]
  ]);

  // ── 0 · 시작 ──
  add([
    [`표지`, `Cover`],
    [`시작 전부터 띄워 둡니다. “명지중학교 교직원이 매일 쓰는 학교 앱, AI 교무실을 소개합니다. 오늘 하나만 기억하신다면 — <b>메뉴를 몰라도 AI에게 말로 부탁하면 된다</b>는 것입니다.” 오늘 보여 드리는 화면은 모두 <b>실제 앱을 예시 데이터로 띄운 것</b>이라 이름·내용은 지어낸 것이라고 먼저 말씀드립니다.`,
     `Have this up before you start. “This is AI Teachers' Office, the school app Myongji Middle School staff use every day. If you remember one thing today, make it this: <b>you don't need to know the menus — just ask the AI in plain words</b>.” Say up front that every screen you'll see is <b>the real app running on sample data</b>, so the names and content are made up.`],
    [`<small>MYONGJI MIDDLE SCHOOL</small><b>AI 교무실</b>`, `<small>MYONGJI MIDDLE SCHOOL</small><b>AI Teachers' Office</b>`],
    [`학교 앱 소개 · 2026년 12월`, `Introducing a school app · December 2026`],
    [`<span class="ln">학교 일을,</span><span class="ln"><em>말로 부탁</em>하는 앱</span>`, `<span class="ln">A school app</span><span class="ln">you <em>just ask</em></span>`],
    [`메뉴를 몰라도, AI에게 말하면 카드로 초안까지<br>교직원 74명이 매일 여는 <b>AI 교무실</b>을 소개합니다`, `No menus to learn — tell the AI and it drafts a card<br>Meet <b>AI Teachers' Office</b>, opened every day by 74 staff`],

    [`여는 이야기`, `Opening`],
    [`1단계: 선생님 하루에 흩어진 질문들입니다. “이 질문들, 하루에 몇 번 하시나요?” 메신저·단체방·게시판·종이·엑셀에 흩어져 있습니다.<br>2단계: 넘기면 낱말이 아래 탭 가운데 <b>AI 단추</b>로 모입니다. <b>“이 일들을 이제 AI에게 말로 부탁합니다.”</b> 메뉴를 찾아 들어가지 않아도, 말하면 AI가 학교 자료를 찾아 답하고 카드로 초안까지 만듭니다. 다음 장면에서 실제 화면으로 보여 드립니다.`,
     `Step 1: the questions scattered through a teacher's day. “How many times a day do you ask these?” They're spread across messengers, group chats, notice boards, paper and spreadsheets.<br>Step 2: advance, and the words gather into the <b>AI button</b> in the middle of the bottom tab bar. <b>“Now you just ask the AI for these things.”</b> No digging through menus — say it, and the AI finds the school data to answer and even drafts a card. The next scene shows the real screens.`],
    [`이번 주 학사일정은?`, `This week's calendar?`],
    [`등교지도 누구 차례?`, `Whose gate duty?`],
    [`빈 교실 어디?`, `Any free room?`],
    [`급식 메뉴`, `Lunch menu`],
    [`평가계획서 제출했나요?`, `Assessment plan in?`],
    [`가정통신문 번호`, `Letter-home number`],
    [`복합기 수리 요청`, `Copier repair request`],
    [`진도 어디까지 나갔지?`, `Where did I leave off?`],
    [`회의 서명 받으러 한 바퀴`, `A lap for meeting signatures`],
    [`6교시 누가 들어가요?`, `Who's on period 6?`],
    [`넵? 읽으셨어요?`, `Did you read it?`],
    [`그 자료 어느 폴더에?`, `Which folder was it in?`],
    [`<span class="ln">선생님의 하루는</span><span class="ln"><em>여기저기</em> 흩어져 있습니다</span>`, `<span class="ln">A teacher's day is</span><span class="ln">scattered <em>everywhere</em></span>`],
    [`<span class="ln">이 일들, 이제 <em>AI에게 말로.</em></span>`, `<span class="ln">Now, just <em>tell the AI.</em></span>`],

    [`말하기 → 카드 → 누르기`, `Say it → card → tap`],
    [`말하면, <em>카드로</em>. 누르는 건 선생님`, `Say it, get <em>a card.</em> The teacher taps`],
    [`<span class="aib">① 말하기</span> 「다음 주 목요일 4~7교시 출장, 교체해 줘」`, `<span class="aib">① Say it</span> “I'm away next Thursday, periods 4–7 — swap my classes”`],
    [`<span class="aib">② 카드</span> 그날 학사일정·시간표·이미 잡힌 교체를 보고 <b>교체안</b>까지`, `<span class="aib">② Card</span> it checks that day's calendar, timetables and swaps already booked, and drafts <b>a swap plan</b>`],
    [`<span class="aib">③ 누르기</span> 「내 서명으로 이 안 요청」은 <b>선생님이</b>`, `<span class="aib">③ Tap</span> “Request this plan with my signature” — <b>the teacher taps it</b>`],
    [`같은 세 박자로 <b>넵 초안</b> — AI는 보내지 않습니다`, `The same three beats give <b>a Nep draft</b> — the AI doesn't send it`],
    [`<b>회의 서명부</b>·가정통신문·수리 요청·학습지까지`, `<b>Meeting sign-in sheets</b>, letters home, repair requests, worksheets too`],
    [`무엇이 다른지 2분 안에 보여 드립니다. 아래 탭 가운데 AI에게 <b>「다음 주 목요일 4~7교시 출장, 교체해 줘」</b> 한 문장. AI가 그날 학사일정(동아리활동으로 수업이 없는 교시)과 시간표, 이미 잡힌 다른 교체까지 읽어 <b>교체안 카드</b>를 만듭니다. 마지막 「내 서명으로 이 안 요청」은 <b>선생님이 누릅니다</b> — 누르기 전까지는 나만 보는 초안입니다. 넵도, 회의 서명부도, 가정통신문도 같은 세 박자입니다. <b>말하기 → 카드 → 누르기</b>, 오늘 발표는 이 세 박자를 중심으로 갑니다.`,
     `Two minutes to show what's different. One sentence to the AI in the middle of the bottom tab bar: <b>“I'm away next Thursday, periods 4–7 — swap my classes.”</b> The AI reads that day's school calendar (periods with no classes because of club activities), the timetables and any swaps already booked, and makes a <b>swap-plan card</b>. The final “Request this plan with my signature” is <b>tapped by the teacher</b> — until then it's a draft only you can see. Neps, meeting sign-in sheets and letters home follow the same three beats. <b>Say it → card → tap</b>: today's talk is built around those three beats.`],

    [`교직원만 쓰는 학교 앱, 핵심은 AI에게 말로`, `A staff-only school app — the core is asking AI`],
    [`<div class="t-grid"><div class="t-box"><b>AI에게 말로 부탁</b><span>학교 자료를 찾아 답하고 가정통신문·수리 요청·넵·수업교체·학습지 초안까지 카드로. 누르는 건 늘 선생님.</span></div><div class="t-box"><b>학교 자료가 한곳에</b><span>학사일정·시간표·주간소식·급식·자료실·공유 드라이브를 읽어 오니, AI가 우리 학교 일로 답합니다.</span></div><div class="t-box"><b>휴대폰에서 바로</b><span>주소로 열고 홈 화면에 설치하면 앱처럼. 아침·점심 알림이 오고, 아래 탭 가운데에 AI.</span></div></div>`,
     `<div class="t-grid"><div class="t-box"><b>Ask AI in plain words</b><span>It finds school data to answer, and drafts letters home, repair requests, Neps, class swaps and worksheets as cards. The teacher always does the tapping.</span></div><div class="t-box"><b>School data in one place</b><span>It reads the school calendar, timetables, weekly news, lunch menus, resource room and shared drives, so the AI answers about your own school.</span></div><div class="t-box"><b>Right on your phone</b><span>Open it by its address and install it to the home screen to use it like an app. Morning and lunch alerts arrive, and the AI sits in the middle of the bottom tab bar.</span></div></div>`],
    [`세 가지로 말씀드립니다. ① 핵심은 <b>AI에게 말로 부탁하기</b>입니다. 학교 자료를 찾아 답하고 가정통신문·수리 요청·넵·수업교체·학습지 초안까지 카드로 만듭니다. 다만 보내기·등록·확정은 늘 선생님이 누릅니다. ② AI가 그렇게 할 수 있는 것은 학사일정·시간표·주간소식·자료실·공유 드라이브처럼 <b>학교에 이미 있는 자료를 읽어 와 한곳에</b> 모았기 때문입니다. ③ <b>교직원만 쓰는 웹앱</b>입니다. 앱 장터가 아니라 주소로 열고 홈 화면에 설치하면 앱처럼, 알림도 옵니다.`,
     `Three points. ① The core is <b>asking the AI in plain words</b>. It finds school data to answer and drafts letters home, repair requests, Neps, class swaps and worksheets as cards — but sending, registering and confirming are always the teacher's tap. ② The AI can do that because we <b>read the data the school already has</b> — calendar, timetables, weekly news, resource room, shared drives — <b>into one place</b>. ③ It's a <b>web app for staff only</b>. No app store: open it by its address, install it to the home screen, and it works like an app, notifications included.`],
    [`교직원만 쓰는 학교 앱, 핵심은 <em>AI에게 말로</em>`, `A staff-only school app — the core is <em>asking AI</em>`],
    [`<h3>AI에게 말로 부탁</h3><p>학교 자료를 찾아 답하고 <b>가정통신문·수리 요청·넵·수업교체·학습지</b> 초안까지 카드로. <b>누르는 건 늘 선생님</b>.</p>`, `<h3>Ask AI in plain words</h3><p>It answers from school data and drafts <b>letters home, repair requests, Neps, class swaps and worksheets</b> as cards. <b>The teacher always taps.</b></p>`],
    [`<h3>학교 자료가 한곳에</h3><p><b>학사일정·시간표·주간소식·급식·자료실·공유 드라이브</b>를 읽어 오니, AI가 우리 학교 일로 답합니다.</p>`, `<h3>School data in one place</h3><p>It reads the <b>calendar, timetables, weekly news, lunch menus, resource room and shared drives</b>, so the AI answers about your school.</p>`],
    [`<h3>휴대폰에서 바로</h3><p>주소로 열고 <b>홈 화면에 설치</b>하면 앱처럼. 아침·점심 <b>알림</b>이 오고, 아래 탭 가운데에 <b>AI</b>.</p>`, `<h3>Right on your phone</h3><p>Open it by its address and <b>install it to the home screen</b> like an app. Morning and lunch <b>alerts</b>, and <b>AI</b> in the middle of the tab bar.</p>`],
    [`명지중학교 교직원 74명 모두 계정이 있습니다 · 휴직 중인 선생님은 자료실만`, `All 74 Myongji Middle School staff have accounts · teachers on leave get the resource room only`],

    [`숫자로 보면`, `By the numbers`],
    [`석 달 동안, 쓰면서 고친 학교 앱`, `Three months of fixing it as we use it`],
    [`<div class="t-grid"><div class="t-box"><span class="t-num">13<small>주</small></span><span>9월 4일 첫 줄부터, 지금도 쓰면서 고치는 중</span></div><div class="t-box"><span class="t-num">700<small>번</small></span><span>고쳐서 내보낸 횟수(12월 초까지 700번 넘게) — 선생님 의견은 대개 그날 반영</span></div><div class="t-box"><span class="t-num">74<small>명</small></span><span>교직원 모두 계정(교사·행정실·교육공무직)</span></div><div class="t-box"><span class="t-num">18<small>가지</small></span><span>저절로 도는 일 — 아침·점심 알림, 칠판 쪽지, 넵 배달, 드라이브 요약, 학년 프로그램 시트 지켜보기…</span></div></div>`, `<div class="t-grid"><div class="t-box"><span class="t-num">13<small> weeks</small></span><span>Since the first line on Sep 4 — still being fixed as we use it</span></div><div class="t-box"><span class="t-num">700<small>×</small></span><span>Fixes shipped (over 700 by early December) — teachers' feedback usually lands the same day</span></div><div class="t-box"><span class="t-num">74<small> staff</small></span><span>Every staff member has an account (teachers, admin office, support staff)</span></div><div class="t-box"><span class="t-num">18<small> jobs</small></span><span>Jobs that run on their own — morning and lunch alerts, board memos, Nep delivery, drive summaries, watching the grade-program sheet…</span></div></div>`],
    [`2026년 9월 4일에 첫 줄을 썼고, 석 달 동안(12월 초까지) <b>700번 넘게 고쳐서 내보냈습니다</b> — 처음 두 달은 하루 열 번꼴이었고, 지금도 선생님 한 분의 말이 대개 그날 반영됩니다. 교직원 74명 모두 계정이 있고, 아침 알림·교실 칠판 쪽지·드라이브 요약 같은 <b>저절로 도는 일이 18가지</b>입니다. 숫자보다 중요한 것은 “쓰는 사람의 말로 계속 고친다”는 점입니다.`, `The first line was written on September 4, 2026, and in three months (to early December) we <b>shipped over 700 fixes</b> — about ten a day for the first two months, and even now one teacher's comment usually lands the same day. All 74 staff have accounts, and <b>18 jobs run on their own</b>, like morning alerts, classroom board memos and drive summaries. More important than the numbers: “we keep fixing it, based on what users say.”`],
    [`<span class="ln">석 달 동안, <em>쓰면서 고친</em> 학교 앱</span>`, `<span class="ln">Three months, <em>fixed as we use it</em></span>`],
    [`<small>주</small></div><p class="k">9월 4일 첫 줄부터</p><p class="s">설계 9월 2일 · 지금도 쓰면서 고치는 중</p>`, `<small>weeks</small></div><p class="k">since the first line on Sep 4</p><p class="s">designed Sep 2 · still fixed as we use it</p>`],
    [`<small>번</small></div><p class="k">고쳐서 내보낸 횟수</p><p class="s">12월 초까지 700번 넘게 · 대개 그날 반영</p>`, `<small>×</small></div><p class="k">fixes shipped</p><p class="s">over 700 by early Dec · usually the same day</p>`],
    [`<small>명</small></div><p class="k">교직원 모두 계정</p><p class="s">교사·행정실·교육공무직</p>`, `<small>staff</small></div><p class="k">every one has an account</p><p class="s">teachers, admin office, support staff</p>`],
    [`<small>가지</small></div><p class="k">저절로 도는 일</p><p class="s">아침·점심 알림, 칠판 쪽지, 넵 배달, 드라이브 요약…</p>`, `<small>jobs</small></div><p class="k">that run on their own</p><p class="s">morning and lunch alerts, board memos, Nep delivery, drive summaries…</p>`],
    [`학교 안에서 쓰는 사람이 말하면, 만드는 사람이 바로 고칩니다.<br><b>“좋은 앱”보다 “우리 학교에 맞는 앱”</b>을 목표로 합니다.`, `When someone at school speaks up, the builder fixes it right away.<br>The goal is <b>not “a good app” but “an app that fits our school.”</b>`]
  ]);

  // ── 1 · AI와 일하기 ──
  add([
    [`메뉴를 몰라도`, `No menus needed —`],
    [`<em>말하면</em> 됩니다`, `<em>just say it</em>`],
    [`메뉴를 찾고, 양식을 찾아 처음부터 직접`, `Hunting menus and forms, starting from scratch`],
    [`말로 부탁하면 카드로 초안까지, 누르는 건 선생님`, `Ask in words, get a draft card — the teacher taps`],
    [`첫 묶음이 이 앱의 핵심, <b>AI와 일하기</b>입니다. 아래 탭 가운데 AI 해죠는 학교 자료를 찾아 답하고, 부탁하면 확인 카드로 초안을 만듭니다. 먼저 AI로 무엇을 할 수 있는지 한 장으로 보고, 실제 화면과 <b>AI가 하지 않는 다섯 가지</b>를 봅니다. 원칙은 하나 — <b>AI는 초안까지, 누르는 건 선생님</b>.`,
     `The first part is the heart of the app: <b>working with AI</b>. AI Haejyo, in the middle of the bottom tab bar, finds school data to answer, and when you ask for something it drafts a confirmation card. First, one slide on what you can do with the AI; then the real screens and <b>five things the AI won't do</b>. One principle: <b>the AI drafts, the teacher taps</b>.`],

    [`학사일정·시간표·급식`, `Calendar · timetable · lunch`],
    [`이번 주 학사일정 알려 줘`, `What's on the calendar this week?`],
    [`요일별 답`, `answer by day`],
    [`자료실·공유 드라이브`, `Resources · shared drives`],
    [`상담 기록지 양식 어디 있어?`, `Where's the counseling record form?`],
    [`출처와 함께 답`, `answer + source`],
    [`수업교체`, `Class swaps`],
    [`목요일 4~7교시 출장, 교체해 줘`, `Away Thu periods 4–7 — swap my classes`],
    [`교체안 카드`, `swap-plan card`],
    [`넵`, `Nep`],
    [`2학년 담임께 상담 기록 넵 보내 줘`, `Nep the 2nd-year homerooms for counseling records`],
    [`넵 초안`, `Nep draft`],
    [`전자서명`, `E-signature`],
    [`금요일 15:30 협의회 서명부 만들어 줘`, `Sign-in sheet for Friday's 15:30 meeting`],
    [`회의 서명부`, `sign-in sheet`],
    [`가정통신문`, `Letters home`],
    [`공개수업 가정통신문 초안 써 줘`, `Draft a letter home about open classes`],
    [`초안·번호`, `draft · number`],
    [`신청`, `Requests`],
    [`2-3 교실 전자칠판 수리 요청해 줘`, `Request a repair for the board in 2-3`],
    [`수리·도서관`, `repair · library`],
    [`수업 자료`, `Class materials`],
    [`논설문 근거 찾기 학습지 만들어 줘`, `Worksheet on finding evidence in essays`],
    [`한글 파일`, `Hangul file`],
    [`홈·빼꼼·알림`, `Home · Peek · alerts`],
    [`시간표·진도`, `Timetable · progress`],
    [`전자칠판`, `Smart boards`],
    [`분실물 함·구기대회·보건실`, `Lost &amp; found · tournament · nurse`],
    [`세특 도우미(따로)`, `Record helper (separate)`],
    [`AI로 할 수 있는 것`, `What you can do with AI`],
    [`가운데 AI, 둘레에 학교 일`, `AI in the middle, school work around it`],
    [`<p>아래 탭 가운데 AI에게 말하면, 학교 일마다 답이나 확인 카드가 됩니다.</p>`, `<p>Tell the AI in the middle of the bottom tab bar, and each kind of school work becomes an answer or a confirmation card.</p>`],
    [`<p>그 밖에 매일 여는 화면: `, `<p>Other screens you open every day: `],
    [`AI 교무실의 기능을 <b>AI를 가운데 두고</b> 그렸습니다. 학사일정·자료실을 묻는 것부터 수업교체·넵·서명부·가정통신문·수리 신청·학습지까지, 둘레의 학교 일은 모두 <b>AI에게 한 문장</b>으로 시작할 수 있습니다. 오른쪽 알약은 그 결과 — 답이거나 확인 카드입니다. 아래 줄은 AI 없이 매일 여는 화면들로, 뒤에서 차례로 봅니다.`,
     `This maps the app's features <b>with the AI in the middle</b>. From asking about the calendar or resources to class swaps, Neps, sign-in sheets, letters home, repair requests and worksheets, every piece of school work around it can start with <b>one sentence to the AI</b>. The pills on the right are the result — an answer or a confirmation card. The bottom row is the screens you open every day without the AI; we'll see them one by one.`],
    [`가운데 <em>AI</em>, 둘레에 학교 일`, `<em>AI</em> in the middle, school work around it`],
    [`<b>AI에게 말하기</b><span>말하기 → 카드 → 누르기</span>`, `<b>Tell the AI</b><span>Say it → card → tap</span>`],
    [`그리고 매일 여는 화면 `, `And every day: `],

    [`AI 해죠`, `AI Haejyo`],
    [`학교 자료를 <em>찾아 읽고</em> 답합니다`, `It <em>finds and reads</em> school data to answer`],
    [`「○○ 선생님, 무엇을 도와드릴까요?」 — 추천 질문은 <b>그날 나에게</b> 맞춰(처리 안 한 넵·마감·시간대)`, `“How can I help, ○○?” — suggested questions fit <b>you, that day</b> (open Neps, deadlines, time of day)`],
    [`자료실·<b>공유 드라이브</b> 파일 본문까지 — 답 끝에 <b>출처와 쪽수</b>`, `Even the text of files in the resource room and <b>shared drives</b> — with <b>source and page</b> at the end`],
    [`글 칸 왼쪽 <span class="k">＋</span>: PDF·사진·한글·엑셀 붙이기, <span class="k">깊게 생각하기</span>(하루 5번)`, `<span class="k">＋</span> left of the text box: attach PDFs, photos, Hangul and Excel files; <span class="k">Think deeply</span> (5 a day)`],
    [`긴 지침과 우리 학교 계획을 견줘 <b>손볼 곳</b>을 쪽수와 함께`, `Compares long guidelines with our school's plans and lists <b>what to fix</b>, with page numbers`],
    [`AI 해죠는 시간표·급식·학사일정·주간소식 같은 학교 데이터와, 자료실 파일·<b>학교 공유 드라이브</b> 문서 본문까지 찾아 읽고 출처를 붙여 답합니다. 첫 화면은 「○○ 선생님, 무엇을 도와드릴까요?」와 그날에 맞춘 추천 질문 몇 줄, 아래는 메신저처럼 <b>＋ · 글 칸 · 마이크</b> 한 줄입니다. ＋로 붙인 PDF·한글·엑셀·사진도 읽고(저장하지 않음), 마이크로 말하면 글로 적힙니다. 어려운 일은 ＋ 안의 「깊게 생각하기」를 켜면 더 큰 모델이 오래 생각하는데, 비용 때문에 <b>선생님마다 하루 5번</b>입니다. 질문은 하루 60개까지.`,
     `AI Haejyo (“please do it”) finds and reads school data — timetables, lunch, the calendar, weekly news — and even the text of resource-room files and <b>the school's shared-drive documents</b>, and answers with sources. The first screen says “How can I help, ○○?” with a few suggested questions for that day; at the bottom is a messenger-style row: <b>＋ · text box · mic</b>. It reads PDFs, Hangul and Excel files and photos attached with ＋ (without storing them), and speech into the mic becomes text. For hard tasks, “Think deeply” inside ＋ lets a larger model think longer — because of cost, that's <b>5 times a day per teacher</b>. Up to 60 questions a day.`],

    [`확인 카드`, `Confirmation cards`],
    [`부탁하면 <em>확인 카드</em>로`, `Ask, and get a <em>confirmation card</em>`],
    [`부탁하면 확인 카드, 누르는 건 선생님`, `Ask, get a confirmation card — the teacher taps`],
    [`「공개수업 가정통신문 초안 써 줘」 → <b>학교 양식</b> 초안`, `“Draft a letter home about open classes” → a draft in <b>the school's format</b>`],
    [`「전자칠판 터치가 안 돼요, 수리 요청해 줘」 → 수리요청 카드`, `“The smart board touch isn't working — request a repair” → a repair-request card`],
    [`「번호 받아 줘」 → 가정통신문 번호 카드, <span class="k">번호 받기</span>는 선생님이`, `“Get me a number” → a letter-home number card; the teacher taps <span class="k">Get number</span>`],
    [`「학습지 만들어 줘」 → 고친 뒤 <span class="k">한글 파일 받기</span>`, `“Make a worksheet” → edit it, then <span class="k">Download Hangul file</span>`],
    [`넵·수업교체·회의 서명부·교과협의록, <b>진도표 적기·사진으로 분실물 넣기</b>도 같은 카드로`, `Neps, class swaps, sign-in sheets, subject minutes — even <b>logging progress and adding lost items from a photo</b> — use the same cards`],
    [`부탁하면 AI가 <b>확인 카드</b>를 만듭니다: 가정통신문 초안과 번호, 기기 수리 요청, 넵, 회의 서명부, 학습지·퀴즈(한글 파일), 수업교체안. 묻기 전에 알아서 채우고(날짜를 말하지 않으면 그럴듯한 날을 넣고 밝힘), 선생님은 카드에서 고친 뒤 <b>직접 눌러야</b> 실제로 등록되거나 보내집니다. AI가 넵을 대신 보내는 길은 일부러 만들지 않았습니다.`,
     `Ask, and the AI makes a <b>confirmation card</b>: a letter-home draft and number, a device repair request, a Nep, a meeting sign-in sheet, worksheets and quizzes (Hangul files), a class-swap plan. It fills things in before asking (if you don't give a date it picks a sensible one and says so), and the teacher edits the card and <b>taps it themselves</b> before anything is actually registered or sent. We deliberately built no way for the AI to send a Nep on its own.`],

    [`대신 보내지 않습니다`, `It doesn't send for you`],
    [`넵·신청·서명부는 확인 카드까지. 보내기·등록은 선생님이 누를 때만.`, `Neps, requests and sign-in sheets stop at the confirmation card. Sending and registering happen only when the teacher taps.`],
    [`링크를 열지 않습니다`, `It doesn't open links`],
    [`선생님 글의 주소만 서버가 읽고(학교 내부 주소 차단), 답에는 바깥 링크·그림을 그리지 않아 숨은 지시로 정보가 새지 않게.`, `Only the server reads addresses in a teacher's message (internal addresses blocked), and answers never show outside links or images — so hidden instructions can't leak data.`],
    [`원문을 남기지 않습니다`, `It doesn't keep originals`],
    [`붙인 파일과 드라이브 글은 그 대화 동안만. 드라이브는 읽기 전용 계정, 사진·영상은 읽지 않음.`, `Attached files and drive documents last only for that chat. The drive uses a read-only account and skips photos and video.`],
    [`대화는 본인만`, `Chats are yours alone`],
    [`👍👎 평가에는 대화 내용을 담지 않고, 선생님이 「보내기」를 누른 한 번만.`, `👍👎 ratings carry no chat content and are sent only when the teacher taps “Send”.`],
    [`한도를 정합니다`, `It has limits`],
    [`하루 60개, 깊게 생각하기 5번. 매일 도는 요약은 가벼운 모델로 비용을 아낍니다.`, `60 questions a day, “think deeply” 5 times. Daily summaries use a lighter model to save cost.`],
    [`AI가 하지 않는 것`, `What the AI won't do`],
    [`AI를 학교에 들이며 가장 먼저 정한 것은 <b>AI가 하지 않는 것</b>입니다. 대신 보내지 않고, 링크를 열지 않고, 원문을 남기지 않고, 대화는 본인만 보고, 한도를 둡니다. 특히 학생 정보를 다루는 도구와 바깥 자료가 한 AI에 같이 있으면 자료 속 숨은 지시로 정보가 샐 수 있어서, 이 다섯 가지를 느슨하게 하지 않습니다. 12월부터는 해죠가 <b>도와드리지 못한 일</b>을 분야와 종류만 세어 두고(누가 무엇을 물었는지는 남기지 않습니다), 주마다 그것을 보고 사용법 안내를 고칩니다 — 고친 것은 사람이 읽어 본 뒤에 반영합니다.`,
     `The first thing we decided when bringing AI into school was <b>what the AI won't do</b>. It doesn't send on your behalf, doesn't open links, doesn't keep originals, keeps chats private to you, and has limits. When tools that handle student information and outside material sit in the same AI, hidden instructions in that material can leak information — so we never loosen these five. Since December, Haejyo only counts <b>what it couldn't help with</b>, by area and type (never who asked or what was said), and a weekly check uses those counts to fix its how-to guidance — a person reads the change before it goes live.`],
    [`AI가 <em>하지 않는</em> 다섯 가지`, `Five things the AI <em>won't do</em>`],

    [`세특 도우미`, `Record helper`],
    [`생기부 초안은 AI가, <em>이름은 기기 안에</em>`, `AI drafts student records, <em>names stay on the device</em>`],
    [`학생 이름·번호는 <b>기기 밖으로 나가지 않음</b> — 활동 내용만 전송`, `Student names and numbers <b>never leave the device</b> — only activity notes are sent`],
    [`과세특·동아리·행발·가정통신문, 글자수와 AI를 고르고 생성`, `Subject comments, clubs, behavior notes, letters home — pick the length and the AI, then generate`],
    [`초안 아래 <b>근거</b>: 기재요령 쪽수·교무부 Q&amp;A`, `<b>Sources</b> under each draft: the guideline page and the academic office's Q&amp;A`],
    [`세특 도우미는 학생부 문장 초안을 씁니다. 학생 이름과 번호는 기기 밖으로 나가지 않고 활동·관찰 내용만 AI로 보내며, 돌아온 초안에 기기 안에서 이름을 붙입니다. 기본 AI는 학교가 비용을 내는 모델이고, 선생님 개인 API 키를 넣으면 다른 회사 모델도 씁니다(키는 브라우저에만). 초안마다 <b>어떤 기재요령 쪽과 교무부 Q&amp;A를 기준으로 썼는지</b>가 붙습니다.`,
     `The record helper drafts sentences for student records (the subject-specific comments Korean schools write). Student names and numbers never leave the device: only the activity and observation notes go to the AI, and names are added back to the returned draft on the device. The default AI is a model the school pays for; with a teacher's own API key, other companies' models work too (the key stays in the browser). Each draft shows <b>which page of the official guidelines and which academic-office Q&amp;A it followed</b>.`]
  ]);

  // ── 2 · 매일 여는 화면 ──
  add([
    [`열면, 오늘이`, `Open it:`],
    [`<em>한눈에</em>`, `<em>today at a glance</em>`],
    [`오늘 일정·당번·바뀐 수업을 여기저기서`, `Events, duties, changes — all over the place`],
    [`홈 한 화면과 아침 알림 한 번으로`, `One Home screen and one morning alert`],
    [`AI 다음은 매일 여는 화면입니다. 선생님 하루를 따라가 본 뒤 홈, 빼꼼, 알림을 봅니다. 하루에 가장 많이 보는 곳이라, 여기서 매일 쓸 이유를 만들었습니다.`,
     `After the AI come the screens you open every day. We'll follow a teacher's day, then look at Home, Peek and alerts. These are the most-viewed screens, so this is where we built reasons to use the app daily.`],

    [`아침 알림`, `Morning alert`],
    [`「내 줄」이 맨 위 — 내 당번·바뀐 내 수업·겹치는 일정·오늘 마감 넵`, `“My lines” on top — my duties, my changed classes, clashing events, Neps due today`],
    [`자동`, `Auto`],
    [`교실 칠판 쪽지`, `Board memo`],
    [`수업이 바뀐 반 칠판 귀퉁이에 「오늘 바뀐 수업」`, `“Today's changed classes” in the corner of affected classes' boards`],
    [`수업 중`, `In class`],
    [`시간표 「지금」`, `Timetable “Now”`],
    [`빈 교실·공강인 선생님을 그 자리에서`, `Free rooms and free teachers, right there`],
    [`쉬는 시간`, `Break`],
    [`넵 한 번`, `One tap on a Nep`],
    [`보낸 선생님별 방에서 [넵]·[완료] 한 번`, `[Nep] or [Done] once, in each sender's room`],
    [`점심 알림`, `Lunch alert`],
    [`급식지도 당번·오후 수업·남은 넵`, `Lunch duty, afternoon classes, Neps left`],
    [`오후`, `Afternoon`],
    [`AI에게 부탁`, `Ask the AI`],
    [`가정통신문 번호·학부모 답장 초안·학습지`, `Letter-home numbers, parent reply drafts, worksheets`],
    [`새 문서 요약`, `New-doc summary`],
    [`공유 드라이브에 새로 만든 문서를 한두 문장으로`, `New shared-drive documents in a sentence or two`],
    [`금 15:00`, `Fri 15:00`],
    [`다음 주 미리 보기`, `Next-week preview`],
    [`마감 넵·수업 교체·나와 관련된 일정`, `Neps due, class swaps, events that involve me`],
    [`아침 7시 50분부터, 금요일 오후까지`, `From 7:50 a.m. to Friday afternoon`],
    [`선생님 하루를 따라가 보면 이렇습니다. <b>아침 7시 50분</b> 알림 맨 위에 “나에게만 해당하는 줄”이 옵니다. <b>8시 45분</b>에는 수업이 바뀐 반 교실 칠판에 쪽지가 저절로 붙습니다. 수업 중에는 시간표에서 빈 교실을, 쉬는 시간엔 넵을 한 번에. 점심 알림, 오후엔 AI에게 부탁, <b>3시 30분</b>엔 공유 드라이브 새 문서 요약, <b>금요일 3시</b>엔 다음 주 미리 보기. <b>‘자동’ 표시</b>는 선생님이 아무것도 안 해도 오는 것입니다.`,
     `Here's a teacher's day. At <b>7:50 a.m.</b> the alert opens with “the lines that apply only to me.” At <b>8:45</b> a memo appears by itself on the boards of classes whose lessons changed. In class, the timetable shows free rooms; at break, Neps take one tap. Then the lunch alert, asking the AI in the afternoon, a summary of new shared-drive documents at <b>3:30</b>, and next week's preview on <b>Friday at 3</b>. Anything marked <b>“Auto”</b> arrives without the teacher doing anything.`],
    [`아침 7시 50분부터, <em>금요일 오후</em>까지`, `From 7:50 a.m. to <em>Friday afternoon</em>`],

    [`홈`, `Home`],
    [`홈: 오늘 <em>나에게</em> 필요한 것만`, `Home: only what <em>I</em> need today`],
    [`큰 글씨는 <b>선생님마다 다른 한마디</b> — 교체로 수업을 맡아 준 날엔 “고마워요”`, `The big line is <b>a different message for each teacher</b> — “Thank you” on a day you covered someone's class`],
    [`<span class="q">「빼꼼 · 오늘 학교는」</span> 판: 오늘 일정·지도 당번과 공지·교체 수 — 누르면 빼꼼`, `The <span class="q">“Peek · school today”</span> panel: today's events, duty teachers, and counts of notices and swaps — tap for Peek`],
    [`두 칸 <span class="q">내 수업 · 내 일정</span>(누르면 시간표·달력), 그 아래 <b>처리할 넵</b>`, `Two tiles, <span class="q">My classes · My schedule</span> (tap for timetable or calendar), with <b>Neps to handle</b> below`],
    [`오른쪽 남색 기둥 = <b>내 바로가기</b>, <span class="k">톱니</span> 「홈 꾸미기」로 최대 6개·순서 ▲▼`, `The navy column on the right = <b>my shortcuts</b>; the <span class="k">gear</span> opens “Customize Home” for up to 6, ordered with ▲▼`],
    [`오늘 시간표: 지금 교시 <span class="q">「지금」</span>, 교체로 들어온 수업 <span class="q">「바뀜」</span>`, `Today's timetable: the current period says <span class="q">“Now”</span>, swapped-in classes say <span class="q">“Changed”</span>`],
    [`급식과 <span class="q">「다가오는 일정」</span>(오늘부터 7일)`, `Lunch and <span class="q">“Upcoming”</span> (the next 7 days)`],
    [`앱을 열면 보이는 홈입니다. 위쪽 큰 글씨는 <b>선생님마다 다른 한마디</b>입니다. 오늘 동료 수업을 교체로 맡아 준 선생님에게는 “고마워요”, 급식지도 당번에게는 “점심 챙기세요”처럼, 그 선생님의 오늘에 맞춰 AI와 규칙이 함께 고릅니다(퇴근했다고 단정하거나 다그치는 말은 쓰지 않습니다). 그 아래 <b>빼꼼 판</b>에 오늘 일정과 등교·급식지도 당번, 공지·바뀐 수업 수가 모이고(누르면 빼꼼), 내 수업·내 일정 두 칸, 처리할 넵, 오늘 시간표, 급식, 다가오는 일정 순서입니다. 카드 오른쪽의 <b>남색 기둥</b>은 내 바로가기입니다 — 처음엔 전자칠판 알림·수업교체·분실물 함이 있고, 맨 아래 톱니로 자주 쓰는 도구를 최대 6개까지 골라 둡니다(그 기기에만 저장, 화면을 내려도 제자리). 톱니 시트 「홈 꾸미기」에서 순서를 바꾸고, 홈 모양을 쿨메신저처럼 열자마자 조직도가 뜨는 「쿨메신저형」으로 고를 수도 있습니다. <b>저녁 7시부터는</b> 홈 전체가 내일 것으로 바뀌어 퇴근길에 내일을 봅니다.`,
     `This is Home, the first screen you see. The big line at the top is <b>a different message for each teacher</b>: “Thank you” for a teacher who covered a colleague's class today, “Don't forget lunch” for the lunch-duty teacher — the AI and a set of rules pick it to fit that teacher's day (it never assumes you've gone home or nags). Below, the <b>Peek panel</b> gathers today's events, gate and lunch duty teachers, and counts of notices and changed classes (tap for Peek); then the two tiles, My classes and My schedule, Neps to handle, today's timetable, lunch and upcoming events. The <b>navy column</b> on the right of the cards holds my shortcuts — board notices, class swaps and lost &amp; found at first, and the gear at the bottom lets you pick up to 6 tools you use often (saved on that device, and it stays put as you scroll). The gear sheet “Customize Home” reorders them, and you can even switch Home to a “CoolMessenger style” that opens straight to the org chart, like the messenger many Korean schools use. <b>From 7 p.m.</b> the whole of Home switches to tomorrow, so you can see tomorrow on the way home.`],

    [`빼꼼`, `Peek`],
    [`빼꼼: 오늘 <em>달라진 것만</em>`, `Peek: only <em>what changed</em> today`],
    [`맨 위 <span class="q">「알림판」</span>에 공지`, `Notices on the <span class="q">“Notice board”</span> at the top`],
    [`요일을 눌러 이번 주 다른 날도`, `Tap a weekday to see other days this week`],
    [`<span class="q">「특별 일정」</span>: 학사일정과 교무부 <b>주간소식</b>을 한 목록으로`, `<span class="q">“Special events”</span>: the school calendar and the academic office's <b>weekly news</b> in one list`],
    [`<span class="q">「바뀐 수업」</span>: <b>선생님 이름 없이 과목만</b> — 사유도 싣지 않음`, `<span class="q">“Changed classes”</span>: <b>subjects only, no teacher names</b> — and no reasons`],
    [`「빼꼼」은 오늘 학교를 빼꼼 들여다본다는 뜻입니다. 평소 시간표와 <b>달라진 것만</b> 모읍니다. 바뀐 수업은 전교에 보이지만 <b>선생님 이름 없이 과목만</b> 나오고, 누가 왜 자리를 비우는지(출장·병가 등)는 싣지 않습니다. 이 원칙은 뒤의 ‘지키는 것’에서 다시 말씀드립니다.`,
     `“Ppaekkom” means taking a little peek — a peek at the school today. It collects <b>only what's different</b> from the usual timetable. Changed classes are visible school-wide but show <b>only the subject, no teacher name</b>, and never who is away or why (business trip, sick leave and so on). We'll come back to this principle later under “what we protect.”`],

    [`알림`, `Alerts`],
    [`알림: 맨 위엔 <em>「내 줄」</em>`, `Alerts: <em>“my lines”</em> on top`],
    [`평일 <b>7:50 아침 · 11:30 점심</b> 알림 — 맨 위에 나에게만 해당하는 줄`, `Weekday <b>7:50 morning · 11:30 lunch</b> alerts — lines just for me at the top`],
    [`보건실 입실 알림: <b>이름 없이 반·성별만</b>, 1분 안에`, `Nurse's office visit alerts: <b>class and gender only, no name</b>, within a minute`],
    [`놓친 알림은 홈 종 → <b>알림함</b>, 확인하면 지워짐`, `Missed alerts: the bell on Home → <b>inbox</b>; they clear once checked`],
    [`평일 3:30 <b>공유 드라이브 새 문서</b> 요약, 금요일 3시 <b>다음 주 미리 보기</b>`, `Weekdays 3:30 a summary of <b>new shared-drive documents</b>; Fridays 3:00 the <b>next-week preview</b>`],
    [`알림은 모두에게 같은 글을 보내지 않습니다. 아침·점심 알림 맨 위에는 <b>그 선생님에게만 해당하는 줄</b> — 내 당번, 바뀐 내 수업, 내 수업과 겹치는 행사, 오늘 마감인 요청 — 이 오고, 학교 일정은 AI가 누구 일인지 읽어 관련 있는 분께만 보냅니다. 오후에는 공유 드라이브에 새로 만든 문서를 한두 문장으로 요약해 보내고, 금요일에는 다음 주 미리 보기를 보냅니다. 12월부터는 넵 알림 창에서 바로 <b>「읽음」·「답장」</b>을 누를 수 있고, 넵을 어느 기기에서 읽든 종의 숫자가 함께 사라집니다(넵이 아닌 알림은 다음 날 「확인한 알림」으로 정리).`, `Alerts don't send everyone the same text. The morning and lunch alerts open with <b>the lines that apply only to that teacher</b> — my duties, my changed classes, events that clash with my classes, requests due today — and for school events, the AI works out whose job it is and alerts only the people involved. In the afternoon it sends one- or two-sentence summaries of new shared-drive documents, and on Fridays a preview of next week. Since December, a Nep notification has <b>“Read” and “Reply”</b> buttons right on it, and reading a Nep on any device clears the bell count everywhere (other alerts move to “checked alerts” the next day).`],

    [`PC에서도`, `On PC too`],
    [`PC에서도 같은 화면`, `The same screens on a PC`],
    [`<p>컴퓨터에서는 왼쪽 메뉴와 넓은 달력으로 보입니다. 휴대폰과 같은 주소, 같은 계정입니다. 교무실 PC에는 오른쪽에 좁은 창으로 두고 알림을 카드로 받는 <b>설치본</b>도 있습니다.</p>`, `<p>On a computer you get a left-hand menu and a wide calendar — same address, same account as on the phone. Staff-room PCs also have an <b>installed app</b> that sits in a narrow window on the right and shows alerts as cards.</p>`],
    [`alt="PC 홈 화면"`, `alt="Home on a PC"`],
    [`alt="PC 일정 화면"`, `alt="Schedule on a PC"`],
    [`같은 주소를 컴퓨터에서 열면 왼쪽 메뉴가 있는 넓은 화면입니다. 일정 달력은 넓은 화면에서 일정 이름까지 보입니다. 휴대폰을 먼저 설계했고, 컴퓨터는 같은 화면을 넓게 씁니다. 교무실 PC에는 <b>설치본</b>도 있습니다 — 사이트를 창 하나에 띄우는 작은 프로그램이라, 화면 오른쪽에 메신저처럼 좁은 창으로 두고 넵·알림을 화면 오른쪽 아래 알림 카드(「잎사귀 편지」)로 받습니다. 사이트를 고치면 설치본은 다시 나눠 주지 않아도 됩니다. 11월부터는 알림 카드가 8초 뒤 스스로 내려가고 안 읽은 넵은 아이콘의 빨간 점으로 남으며, 받은 첨부는 정해 둔 폴더에 저장돼 바로 열립니다.`, `Open the same address on a computer and you get a wide screen with a menu on the left; on a wide screen the calendar shows event names too. We designed for the phone first, and the computer uses the same screens, wider. Staff-room PCs also have an <b>installed app</b> — a small program that shows the site in its own window, kept narrow on the right like a messenger, with Neps and alerts arriving as cards in the bottom-right corner (“leaf letters”). When the site changes, the installed app doesn't need to be redistributed. Since November, alert cards slide away by themselves after 8 seconds, unread Neps stay as a red dot on the icon, and received attachments are saved to a folder you choose and opened right away.`],
    [`컴퓨터에서도 <em>같은 화면</em>, 넓게`, `<em>The same screens</em>, wider, on a computer`]
  ]);

  // ── 3 · 함께 일하기 ──
  add([
    [`읽었는지, 했는지`, `Read it? Done it?`],
    [`단체방에 올리고 “읽으셨어요?” 다시 묻기`, `Post it, then ask “Did you read it?”`],
    [`버튼 하나로 답하고, 처리 현황이 보이는 「넵」`, `“Nep”: one-button replies, and see who's done it`],
    [`다음은 함께 일하기입니다. 학교 업무 연락은 단체 메신저로 하면 누가 읽었는지, 했는지 알기 어렵습니다. 그래서 만든 것이 「넵」입니다. 그리고 회의 서명부, 자료실. 장면마다 끝에 <b>「AI로도」</b> 한 줄 — 같은 일을 AI에게 말로 하는 길을 붙여 두었습니다.`,
     `Next, working together. When school business goes through group messengers, it's hard to tell who read it and who did it. That's why we built “Nep” (from the Korean “넵”, a cheerful “yep, got it!”). Then meeting sign-in sheets and the resource room. Each scene ends with a <b>“With AI too”</b> line — the way to do the same thing by asking the AI.`],

    [`넵: 메신저처럼, <em>답은 버튼 하나</em>`, `Nep: like a messenger, <em>answered with one button</em>`],
    [`첫 화면 <b>조직도</b>: 체크한 만큼 <span class="k">3명에게 쓰기</span>`, `The first screen is the <b>org chart</b>: tick people for <span class="k">Write to 3</span>`],
    [`<b>첫 줄이 제목</b>, <span class="k">+</span>로 넵 받기·완료 받기·파일 받기·<b>약속 정하기</b>`, `<b>The first line is the title</b>; <span class="k">+</span> asks for a Nep, a Done, a file or <b>a time that works</b>`],
    [`<b>받은</b> 탭 = 보낸 선생님별 방, 안 읽은 수·처리할 칩`, `The <b>Inbox</b> tab = one room per sender, with unread counts and to-do chips`],
    [`카드에서 <span class="k">완료</span> 한 번, <b>아래 칸이 곧 답장</b>`, `One tap on <span class="k">Done</span> on the card; <b>the box below is your reply</b>`],
    [`보낸 분: 「7/12 제출」·「아직 5명」 → <span class="k">다시 알림</span>`, `Sender: “7/12 submitted” · “5 to go” → <span class="k">Remind</span>`],
    [`<span class="aib">AI로도</span> 「상담 기록 넵 보내 줘」 → 초안, <b>보내기는 선생님</b>`, `<span class="aib">With AI too</span> “Send a Nep about counseling records” → a draft; <b>the teacher sends it</b>`],
    [`넵은 교내 메시지입니다. 메신저처럼 생겼습니다 — 첫 화면은 <b>조직도</b>이고, 이름을 누르면 그 선생님과의 방, 칸을 체크하면 여러 분께 한 번에 씁니다. 종류는 <b>메시지 · 넵 받기 · 완료 받기 · 파일 받기</b> 네 가지라, 받는 분은 [넵]·[완료]·[제출] 버튼 하나로 답하고 보낸 분은 「7/12 제출」처럼 숫자로 봅니다. 받은 넵은 <b>보낸 선생님별 방</b>에 모이고, 방 아래 칸이 곧 그분께 가는 답장입니다. 일과 중에는 바로 도착하고, 근무 시간 밖에 보낸 것은 다음 근무일 아침에 도착하게 해서 <b>퇴근 뒤 시간을 지킵니다</b>(긴급만 예외). 글에 “23일까지”라고 쓰면 마감이 미리 채워지고, 그 마감은 받는 분의 일정에만 나타납니다. 학교가 보내는 자동 안내(등교지도·급식지도 당번, 보강 모집, 기기 수리 요청)는 사람 이름이 아니라 종 그림의 <b>「띵동」</b>이 보냅니다 — 누가 시킨 부탁이 아니라 공적인 알림이라는 것이 한눈에 보입니다. <b>AI에게 말로</b> 해도 받는 사람·마감까지 채운 초안이 뜨지만, <b>AI는 보내지 않습니다</b>. 넵은 가장 많이 쓰는 만큼 가장 많이 고쳤습니다 — 11~12월에 더해진 것은 다음 장면에 모았습니다.`, `A Nep is an in-school message, and it looks like a messenger: the first screen is the <b>org chart</b>; tap a name for your room with that teacher, or tick boxes to write to several people at once. There are four kinds — <b>message · ask for a Nep · ask for Done · ask for a file</b> — so recipients answer with one button, [Nep], [Done] or [Submit], and the sender sees numbers like “7/12 submitted.” Received Neps gather in <b>one room per sender</b>, and the box at the bottom of the room is your reply to them. During the school day they arrive immediately; anything sent outside working hours arrives the next working morning, which <b>protects time after work</b> (urgent ones excepted). Write “by the 23rd” and the deadline is filled in, appearing only on recipients' schedules. Automatic school notices (gate and lunch duty, calls for cover teachers, device repair requests) come not from a person but from <b>“Ding-dong”</b> with a bell icon — so it's clear at a glance that it's an official notice, not a favor someone is asking. <b>Asking the AI</b> also gives a draft with recipients and deadline filled in, but <b>the AI doesn't send it</b>. Nep is the most-used feature, so it is also the most-revised — the next scene gathers what was added in November and December.`],

    [`서명부 들고 <em>돌지 않아도</em>`, `<em>No more walking</em> a sign-in sheet around`],
    [`내 서명은 <b>한 번 등록</b> — 손 서명이나 도장 사진`, `<b>Register your signature once</b> — handwritten, or a photo of your seal`],
    [`회의 서명부: 받은 분은 <span class="k">내 서명으로 서명하기</span> 한 번`, `Meeting sign-in sheet: recipients tap <span class="k">Sign with my signature</span> once`],
    [`명단에 서명 시각이 차고, 만든 분은 <b>PDF 한 장</b>으로`, `The list fills with signing times; the organizer gets <b>a single PDF</b>`],
    [`계획서·동의서 파일의 <b>(서명)·(인) 자리</b>에도`, `It also fills <b>signature and seal boxes</b> in plans and consent forms`],
    [`<span class="aib">AI로도</span> 「금요일 15:30 협의회 서명부 만들어 줘」 → 서명부 초안`, `<span class="aib">With AI too</span> “Make a sign-in sheet for Friday's 15:30 meeting” → a draft sheet`],
    [`회의가 끝나면 서명부를 들고 교무실을 한 바퀴 도는 일이 있었습니다. 이제 서명은 <b>한 번 등록</b>해 두고, 회의 서명부·파일 서명·수업교체 신고서에 <b>한 번 눌러</b> 넣습니다. 서명 그림은 본인만 보고 바꿀 수 있고(관리자도 못 봄), 화면에는 보이지 않고 내려받는 PDF에만 들어갑니다. 학교 내부 문서용이고 공문 전자결재는 그대로입니다. 서명부도 AI에게 말로 만들 수 있고, 명단은 말한 대로(부서·교과·학년 담임) 맞춰집니다.`,
     `After meetings, someone used to carry the sign-in sheet around the staff room. Now you <b>register your signature once</b> and add it with <b>one tap</b> to meeting sheets, signed files and class-swap reports. Only you can see or change your signature image (not even admins), and it never shows on screen — it goes only into the downloaded PDF. It's for internal school documents; official e-approval stays as it is. You can also ask the AI to make a sign-in sheet, and the list follows what you said (department, subject, grade homeroom teachers).`],

    [`자료실·신청`, `Resources &amp; requests`],
    [`자료는 <em>한곳에</em>, 신청은 <em>한 화면에</em>`, `Resources <em>in one place,</em> requests <em>on one screen</em>`],
    [`부서별 자료·양식, 위쪽 <b>검색</b>`, `Materials and forms by department, with <b>search</b> at the top`],
    [`파일은 <span class="k">내려받기</span>, 링크는 앱 안에서 열기`, `<span class="k">Download</span> files; links open inside the app`],
    [`<b>신청</b>: 교외체험학습 서식 채우기·기기 수리·통신문 번호 등`, `<b>Requests</b>: field-trip forms, device repairs, letter-home numbers and more`],
    [`<span class="aib">AI로도</span> 「상담 기록지 양식 어디 있어?」 → 자료실·드라이브를 찾아 <b>열기 ›</b>`, `<span class="aib">With AI too</span> “Where's the counseling record form?” → it searches the resource room and drives: <b>Open ›</b>`],
    [`자료실은 부서별 자료와 양식을 한곳에 모았고, 파일 본문은 뒤에서 볼 AI 해죠가 읽어 답합니다. 신청 메뉴는 구글 시트로 받던 신청(기기 수리·가정통신문 번호·물품 구입 등)을 한 화면에 모았습니다. 양식이 어디 있는지 몰라도 AI에게 물으면 자료실 글과 공유 드라이브 문서를 찾아 열기 링크로 붙여 줍니다.`,
     `The resource room gathers each department's materials and forms in one place, and AI Haejyo reads the files to answer questions. The Requests menu brings together requests that used to come in through Google Sheets (device repairs, letter-home numbers, purchases and so on) on one screen. If you don't know where a form is, ask the AI and it finds resource-room posts and shared-drive documents and attaches “Open” links.`]
  ]);

  // ── 4 · 수업 ──
  add([
    [`시간표에서`, `From the timetable`],
    [`<em>교실 칠판까지</em>`, `<em>to the board</em>`],
    [`빈 교실을 찾으러 교무실 시간표 앞으로`, `Checking the staff-room timetable for a free room`],
    [`빈 교실·공강·교체 계산을 휴대폰에서`, `Free rooms, periods and swap plans on your phone`],
    [`다음은 수업입니다. 시간표, 수업교체(AI로도), 진도, 그리고 교실 전자칠판.`, `Next, teaching: timetables, class swaps (by AI too), progress, and the classroom smart boards.`],

    [`시간표`, `Timetable`],
    [`시간표에 <em>그 주의 일</em>이 저절로`, `<em>That week's events</em> appear on the timetable`],
    [`표 머리 <b>‹ ›</b>로 주 넘기기 — 다음 주에 잡힌 교체도 바로`, `<b>‹ ›</b> in the header steps week by week — next week's swaps show at once`],
    [`바뀐 수업은 칸에 흐리게 <b>「교체」</b>, 학사일정으로 빠진 칸은 <b>「수업 없음」</b>`, `A swapped class shows faded as <b>“Swapped”</b>; one dropped for a school event as <b>“No class”</b>`],
    [`수업과 겹치는 <b>학사일정·넵 일정</b>은 띠로, 누르면 전체 글`, `<b>Calendar and Nep events</b> that clash with classes show as bands; tap for the full text`],
    [`학급·교실 시간표에서도 바뀐 과목 — <b>선생님 이름은 빼고</b>`, `Class and room timetables show changed subjects too — <b>without teacher names</b>`],
    [`지금 <b>빈 교실</b>과 <b>공강인 선생님</b> — 이름을 누르면 그분께 넵`, `<b>Free rooms</b> and <b>free teachers</b> right now — tap a name to send a Nep`],
    [`시간표는 학교 시간표 엑셀을 올려 만들고, 그 위에 <b>그 주의 일</b>이 저절로 얹힙니다: 확정된 수업교체, 수업 시간과 겹치는 학사일정, 넵 속 일정. 학급·교실 시간표에도 바뀐 과목은 보이지만 선생님 이름은 없고, <b>다른 선생님 개인 시간표에는 확정된 교체만</b> 보입니다(11월부터 — 수락 대기는 빼고, 사유는 어디에도 없이). 표 머리의 ‹ ›로 <b>다음 주로 넘기면</b> 다음 주에 잡힌 교체도 바로 보이고, 학사일정으로 빠진 칸은 흐리게 「수업 없음」으로 나옵니다. 지금 빈 교실과 공강인 선생님도 그날 실제 시간표로 셉니다.`, `Timetables are built by uploading the school's timetable spreadsheet, and <b>that week's events</b> are layered on automatically: confirmed class swaps, calendar events that clash with lessons, and events from Neps. Class and room timetables also show changed subjects, but no teacher names, and <b>other teachers' personal timetables show confirmed swaps only</b> (since November — pending requests are left out, and reasons appear nowhere). Use ‹ › at the top to <b>step to next week</b> and swaps booked for next week show right away; lessons dropped because of a calendar event appear faded as “No class.” Free rooms and free teachers are counted from that day's actual timetable.`],

    [`수업교체는 <em>계산</em>하고, <em>서명</em>으로`, `Class swaps: <em>calculated</em>, then <em>signed</em>`],
    [`선생님·날짜·교시를 고르면 <b>그날 학사일정</b>이 바로`, `Pick teacher, date and periods, and <b>that day's calendar</b> shows right away`],
    [`교체안: 반영한 학사일정·이미 잡힌 교체, 상대 부담`, `Swap plans: the calendar and existing swaps used, and the load on the other teacher`],
    [`맞바꿀 수업 날짜 고르기 — 막힌 날은 <b>까닭</b>이 붙음`, `Pick the date of the lesson you trade — blocked days show <b>why</b>`],
    [`<span class="k">내 서명으로 이 안 요청</span> → 상대가 서명하고 수락`, `<span class="k">Request this plan with my signature</span> → the other teacher signs and accepts`],
    [`교무부 <b>제출함</b>: 교실 정하기·신고서(한글) — 고치기·삭제는 교무부장·관리자만`, `The academic office's <b>submission box</b>: rooms, report form — edits and deletes by the head of academic affairs and admins only`],
    [`교장·교감은 <b>「내역」</b>: 확정된 교체·보강을 한 화면에 간결하게`, `Principals get a <b>log</b>: confirmed swaps and cover lessons on one compact screen`],
    [`<span class="aib">AI로도</span> 「목요일 4~7교시 출장, 교체해 줘」 → <b>같은 계산기</b>로 교체안`, `<span class="aib">With AI too</span> “Away Thursday periods 4–7, swap my classes” → a plan from <b>the same calculator</b>`],
    [`출장이 잡히면 수업교체 계산부터 합니다. 그날 학사일정(동아리·행사로 수업이 없는 교시 등)과 이미 잡힌 다른 교체를 얹어 경우의 수를 찾고, 상대 선생님 부담이 적은 안을 추천합니다. 맞바꿀 수업 날짜는 그 주·한 주 뒤·두 주 뒤에서 고르는데, 막힌 날은 까닭이 붙습니다(화면 말은 11월부터 「갚는 수업」 대신 「맞바꾼 수업」). 요청과 수락은 <b>등록해 둔 서명으로 한 번에</b>, 신고서 한글 파일도 서명이 채워져 나옵니다. 모두 수락한 교체는 교무부 제출함에 모이는데, 제출함에서 고치거나 지우는 것은 12월 16일부터 <b>교무부장과 관리자만</b> 합니다(교실 정하기·확인은 제출함을 받는 분 모두). 화면과 알림에는 ‘결강’ 대신 ‘수업 교체’라는 말을 씁니다. 메뉴를 거치지 않고 AI에게 한 문장으로 말해도 같은 계산기가 돌아 교체안 카드가 뜹니다. 11월에 더한 것: 교체로 비운 시간에 다른 수업을 가져오는 안까지 계산하고, <b>교장·교감 선생님은 「내역」</b>에서 확정된 교체·보강을 사유와 함께 간결하게 봅니다 — 남의 교체 사유가 보이는 화면은 이것 하나입니다.`, `When a business trip comes up, the first step is the swap calculation. It layers that day's calendar (periods with no lessons because of clubs or events, for example) and other swaps already booked, searches the possibilities, and recommends the plan that's lightest for the other teacher. The lesson you trade can be that week, one week later or two weeks later; blocked days show why (since November the screens say “traded lesson” instead of “pay-back lesson”). Requesting and accepting take <b>one tap with your registered signature</b>, and the Hangul report form comes out with signatures filled in. Swaps everyone has accepted collect in the academic office's submission box; since December 16 only <b>the head of academic affairs and admins</b> can edit or delete there (everyone who receives the box can still assign rooms and confirm). Screens and alerts say “class swap,” never “cancelled class.” Skip the menus and tell the AI in one sentence, and the same calculator runs and shows a swap-plan card. Added in November: it also works out plans that bring another lesson into a period freed by a swap, and <b>the principal and vice principal get a “Log”</b> of confirmed swaps and cover classes, with reasons, at a glance — the only screen where someone else's swap reason is visible.`],

    [`진도표`, `Progress chart`],
    [`진도는 <em>한 줄</em>, 빠진 칸은 <em>도장판</em>`, `Progress in <em>one line,</em> gaps on a <em>stamp card</em>`],
    [`그날 <b>실제 수업</b>마다 한 줄, <span class="k">모두 저장</span> 한 번`, `One line per <b>actual class</b> that day, then <span class="k">Save all</span> once`],
    [`<span class="q">「한 달」</span>: 이달 지난 수업 <b>45칸 중 40칸</b>, 「🔥 2주 연속」`, `<span class="q">“Month”</span>: <b>40 of 45</b> past classes this month, “🔥 2 weeks in a row”`],
    [`반마다 도장판: 적음 ✓ · 아직 점선 · 한 주 다 채우면 ⭐`, `A stamp card per class: logged ✓ · not yet, dotted · a full week ⭐`],
    [`<b>점선을 누르면</b> 그 반·그 주가 열려 바로 적기`, `<b>Tap a dotted slot</b> to open that class and week and log it`],
    [`<span class="q">「주별」</span>은 한 주씩, <b>학급별 보기</b>는 그 반의 내 과목`, `<span class="q">“Weekly”</span> goes week by week; <b>By class</b> shows my subject in that class`],
    [`<span class="aib">AI로도</span> 「오늘 2-3반 5단원 했어」 → <span class="k">진도표에 적기</span>`, `<span class="aib">With AI too</span> “Did unit 5 with 2-3 today” → <span class="k">Log it</span>`],
    [`진도표는 한 줄이면 됩니다. 칸은 원래 시간표가 아니라 그날 실제로 하는 수업(교체 반영)이고, 하루치를 한 번에 저장합니다. <b>한 달</b> 보기는 반마다 진도를 도장판처럼 보여 줍니다 — 적은 수업은 도장, 빠진 수업은 점선이라 한눈에 보이고, 점선을 누르면 그 주가 열려 바로 적습니다. 모든 반을 다 적은 주가 이어지면 「2주 연속」이 붙습니다. <b>주별</b> 보기는 한 주씩 넘기며 반마다 마지막 진도를, <b>학급별 보기</b>는 그 반의 내 과목 기록을 보여 줍니다(다른 과목은 보이지 않음). 진도 지도는 본인 기록만 봅니다. AI에게 「오늘 2-2반이랑 2-3반 5단원 했어」라고 해도 그날 시간표에서 교시를 찾아 카드로 만들어 줍니다.`,
     `The progress chart takes one line. The boxes follow the lessons you actually teach that day (swaps included), not the original timetable, and you save the whole day at once. The <b>Month</b> view shows each class's progress like a stamp card — logged lessons get a stamp, missing ones a dotted outline, so gaps stand out; tap a dotted one and that week opens so you can log it. Weeks where every class is logged in a row earn “2 weeks in a row.” The <b>Weekly</b> view steps through weeks showing each class's latest progress, and <b>By class</b> shows my records for my subject in that class (other subjects stay hidden). The progress map shows only your own records. Tell the AI “Today I did unit 5 with 2-2 and 2-3” and it finds the periods in that day's timetable and makes a card.`],

    [`전자칠판 보내기`, `Sending to boards`],
    [`교실 칠판에, <em>휴대폰으로</em>`, `To the classroom board, <em>from your phone</em>`],
    [`<b>무엇을 → 어디에 → 보내기</b>, 담임은 「내 반」이 기본`, `<b>What → where → send</b>; homeroom teachers default to “My class”`],
    [`여러 학년을 함께, 초록불은 지금 켜진 칠판`, `Several grades at once; a green dot means that board is on now`],
    [`긴급은 보내기 전 <b>몇 곳·꺼진 칠판</b>을 한 번 더`, `Urgent alerts double-check <b>how many rooms and which boards are off</b>`],
    [`<b>음성 안내</b> 30초 — 목소리 파일은 하루 뒤 지움`, `<b>Voice notices</b> up to 30 seconds — recordings deleted after a day`],
    [`교실마다 있는 전자칠판에 휴대폰으로 안내를 띄웁니다. 안내(사진·링크·영상), 칠판 귀퉁이에 붙는 쪽지, 전체 화면 긴급(대피 문구), 그리고 30초 음성 안내까지. 담임 선생님은 「내 반」이 기본이고, 보내기 단추에 어디로 가는지가 그대로 적힙니다.`,
     `Put notices on the smart board in every classroom from your phone: notices (photos, links, video), memos that stick to a corner of the board, full-screen urgent alerts (evacuation messages), and 30-second voice notices. Homeroom teachers default to “My class,” and the send button spells out exactly where it's going.`],

    [`교실 칠판 모습`, `On the classroom board`],
    [`교실 칠판에는 이렇게`, `What the classroom board shows`],
    [`평소 — 반 이름과 큰 시계, 왼쪽 아래 [지난 알림]·[작은 창]·[분실물 함]·[숨기기]`, `Normally — class name and a big clock; bottom left: [past alerts] · [small window] · [lost &amp; found] · [hide]`],
    [`점심시간 — 큰 시계 아래 분실물 띠(사진이 흘러가고 찾으러 갈 교무실을 크게)`, `Lunchtime — a lost &amp; found strip under the clock (photos scroll by; the staff room to visit is shown large)`],
    [`안내 — 사진은 크게, 글은 아래`, `Notice — the photo large, text below`],
    [`8:45 — 수업이 바뀐 반에 「오늘 바뀐 수업」 쪽지`, `8:45 — a “Today's changed classes” memo for classes with changes`],
    [`긴급 — 빨간 전체 화면과 경보음`, `Urgent — red full screen and an alarm`],
    [`음성 — 「띵」 뒤 두 번, [다시 듣기]`, `Voice — plays twice after a “ding”, with [listen again]`],
    [`수업 중 — 30초 뒤 숨고 안내는 구석 포스트잇(합성 그림)`, `In class — hides after 30 seconds; notices become a corner sticky note (composite image)`],
    [`왼쪽 아래 단추`, `Buttons`],
    [`지난 알림 · 작은 창 · 분실물 함 · 숨기기`, `alerts · mini window · lost &amp; found · hide`],
    [`점심시간`, `Lunchtime`],
    [`큰 시계 아래 분실물 띠(사진이 흘러가요)`, `lost &amp; found photos under the clock`],
    [`안내`, `Notice`],
    [`사진은 위에 크게, 글은 아래`, `big photo on top, text below`],
    [`8:45 쪽지`, `8:45 memo`],
    [`수업이 바뀐 반에 「오늘 바뀐 수업」`, `“Today's changed classes”`],
    [`긴급`, `Urgent`],
    [`빨간 전체 화면과 경보음`, `red full screen and an alarm`],
    [`음성`, `Voice`],
    [`「띵」 뒤 두 번, [다시 듣기]`, `twice after a “ding”, [listen again]`],
    [`30초 뒤 숨고, 안내는 구석 포스트잇`, `hides after 30 s; notices go in a corner`],
    [`교실 칠판에는 이렇게 뜹니다. 평소엔 반 이름과 큰 시계. `, `Here's what appears on the classroom board. Normally, the class name and a big clock. `],
    [` <b>점심시간</b>에는 그 아래 <b>분실물 띠</b>가 붙어 보관 중인 물건 사진이 옆으로 흘러가고, 찾으러 갈 교무실이 크게 보입니다(학생용 QR은 교실에 인쇄해 붙입니다). 안내는 사진이 위에 크게. 아침 8시 45분에는 <b>수업이 바뀐 반 칠판 귀퉁이에 「오늘 바뀐 수업」 쪽지가 저절로</b> 붙습니다(사유 없이 교시·과목·교실만). 긴급은 빨간 전체 화면, 음성 안내에는 [다시 듣기]. 칠판 창 프로그램이 깔린 교실은 수업이 시작하면 30초 뒤 칠판이 저절로 숨고, 수업 중에 온 안내는 구석 포스트잇으로만 뜹니다(마지막 그림은 합성). 교실 PC 화면보호기도 학교 보안 점검 기준을 지키며 칠판을 띄웁니다. 11월에 더한 것: 선생님이 칠판 창을 자기 모니터로 옮겨 둔 교실에서도 <b>긴급은 모든 화면에</b> 뜨고(대피 훈련 뒤 고침), 시험 날에는 넣어 둔 시험 시간표대로 칠판이 <b>「고사 화면」</b>이 되어 담임이 적은 응시 현황이 바로 반영됩니다.`, ` At <b>lunchtime</b> a <b>lost &amp; found strip</b> appears beneath it: photos of items being kept scroll sideways, with the staff room to collect them from shown large (a student QR code is printed and posted in classrooms). Notices put the photo large on top. At 8:45 a.m. <b>a “Today's changed classes” memo appears by itself in the corner of the board for classes whose lessons changed</b> (period, subject and room only — no reasons). Urgent alerts are a red full screen; voice notices have [listen again]. In rooms with the board program installed, the board hides itself 30 seconds after a lesson starts, and notices that arrive mid-lesson show only as a corner sticky note (the last picture is a composite). The classroom PC's screen saver also shows the board while meeting the school's security-audit rules. Added in November: even in rooms where the teacher has moved the board window to their own monitor, <b>urgent alerts appear on every screen</b> (fixed after an evacuation drill), and on exam days the board becomes an <b>“exam screen”</b> following the exam timetable entered in advance, with the homeroom teacher's attendance notes showing immediately.`],
    [`교실 칠판에는 <em>이렇게</em> 뜹니다`, `On the <em>board</em>`],
    [`마지막 그림은 이해를 돕는 합성 그림 · 반·이름은 예시`, `The last picture is a composite for illustration · classes and names are examples`]
  ]);

  // ── 5 · 학교 생활 ──
  add([
    [`학교라서`, `Only at`],
    [`<em>있는 것</em>`, `<em>a school</em>`],
    [`교무실 한쪽 분실물 상자, 종이 대진표`, `A lost-property box in the corner, paper brackets`],
    [`사진이 떠다니는 분실물 함, 알림이 오는 대진표`, `Floating lost &amp; found photos, brackets with alerts`],
    [`다섯 번째는 학교라서 있는 작은 기능들입니다. 꼭 필요한 기능만큼이나, 쓰는 즐거움이 있어야 매일 엽니다.`, `Part five is the small features that exist because it's a school. As much as the essentials, a bit of fun is what makes people open it every day.`],

    [`분실물 함`, `Lost &amp; found`],
    [`선생님은 넣고, <em>학생은 보고</em>`, `Teachers add, <em>students look</em>`],
    [`사진만 물 위에 뜬 듯 <b>둥둥</b>, 기울이면 그쪽으로`, `Just photos, <b>floating</b> as if on water — tilt and they drift that way`],
    [`폰을 <b>흔들면 날짜순</b>, 또 흔들면 <b>종류별</b>, 한 번 더면 다시 둥둥`, `<b>Shake for date order</b>, again <b>by type</b>, once more to float again`],
    [`넣을 땐 사진·종류·장소 — <b>학생 얼굴은 찍지 않게</b>`, `To add: photo, type, place — <b>no students' faces</b>`],
    [`학생은 <b>점심시간 칠판 띠</b>와 교실에 붙인 QR로`, `Students see it on <b>the lunchtime board strip</b> and via a QR code in class`],
    [`학생 화면엔 사진·「찾으러 갈 곳」만, <b>특징은 없음</b>`, `The student screen shows only photos and “where to collect” — <b>no descriptions</b>`],
    [`<span class="aib">AI로도</span> 사진 붙이고 「분실물로 올려 줘」 → <span class="k">함에 넣기</span>`, `<span class="aib">With AI too</span> attach a photo, “Add this to lost and found” → <span class="k">Put in the box</span>`],
    [`분실물 함은 선생님들이 함께 보는 함입니다. 사진만 둥둥 떠다니고, 폰을 흔들 때마다 날짜순 → 종류별 → 다시 떠다님으로 정리됩니다(컴퓨터는 빈 곳 두 번 클릭). 누르면 어디서 찾았는지, 주인에게 돌려주면 「돌려줬어요」. 보관 장소는 각자 계신 교무실로 적고, 한 번 적으면 다음부터 미리 들어갑니다. 학생들은 <b>점심시간 교실 칠판 아래 분실물 띠</b>와 교실에 붙인 QR(학생용 보기 — 같은 떠다니는 함, 보기만)로 사진과 찾으러 갈 곳을 봅니다. AI에게 물건 사진을 붙이고 「분실물로 올려 줘」라고 해도 카드로 넣습니다. 로그인 없이 열리는 대신 <b>특징 칸(주인 확인용)과 선생님 이름은 싣지 않습니다</b> — 찾으러 온 학생에게 특징을 물어보고 돌려줍니다.`,
     `The lost &amp; found box is shared by all teachers. Only photos float around, and each shake of the phone sorts them by date → by type → floating again (on a computer, double-click an empty spot). Tap one to see where it was found; when it's back with its owner, mark it “Returned.” The storage place is your own staff room, and once you've entered it, it's pre-filled next time. Students see the photos and where to collect them on <b>the lost &amp; found strip under the classroom board at lunchtime</b> and via a QR code posted in classrooms (the student view — the same floating box, view only). You can also attach a photo and tell the AI “Add this to lost and found” to get a card. Because the student view opens without logging in, <b>the description field (for checking the owner) and teacher names are left out</b> — you ask the student to describe the item before handing it back.`],

    [`구기대회·보건실`, `Tournament &amp; nurse's office`],
    [`구기대회와 <em>보건실</em>`, `Ball-games tournament and <em>nurse's office</em>`],
    [`<b>구기대회</b>: 학년별 월드컵식 대진표`, `<b>Ball-games tournament</b>: World Cup–style brackets by grade`],
    [`점수를 적으면 이긴 반이 저절로 다음 경기로, <b>이긴 점수는 파랑</b>`, `Enter a score and the winner moves on by itself; <b>winning scores are blue</b>`],
    [`홈 경기 카드 + 그 교시 수업 선생님·두 반 담임께 <b>경기 알림</b>`, `A match card on Home + <b>match alerts</b> to that period's teacher and both homeroom teachers`],
    [`<b>보건실 입실 알림</b>(접수 키오스크): 이름 없이 반·성별만, 오후 4시 하루 정리`, `<b>Nurse's office visit alerts</b> (check-in kiosk): class and gender only, no name; a daily summary at 4 p.m.`],
    [`구기대회 기간에는 대진표와 경기 알림이 오고, 우승 반 담임 선생님 홈에는 축하 꽃가루가 뜹니다. 보건실 입실 알림은 학생이 보건실에 들어오면 1분 안에 담임과 그 교시 교과 선생님께 반·성별만 알립니다. 이 알림은 보건실 <b>접수 키오스크</b>의 공유 화면을 읽어 보내는 것입니다. 보건실 PC의 <b>보건일지</b>와 잇는 길은 지금 시범 중이고, 그 길로는 학년-반-번호로 알립니다 — 바로 뒤 「저절로 이어지는 것들」의 첫 길(보건일지)에서 봅니다.`,
     `During the ball-games tournament, brackets and match alerts arrive, and confetti falls on the winning class's homeroom teacher's Home. Nurse's office visit alerts tell the homeroom teacher and that period's subject teacher, within a minute of a student arriving, only the class and gender. These alerts are read from the shared screen of the nurse's office <b>check-in kiosk</b>. The route through the <b>nurse's log</b> on the nurse's PC is being piloted now, and that route sends grade-class-number — it's the first of the “connects by itself” routes on the next slides.`]
  ]);

  // ── 6 · 우리 학교에서도 하려면 ──
  add([
    [`<em>하려면</em>`, `<em>at your school</em>`],
    [`좋아 보이지만, 무엇부터 해야 할지 막막`, `It looks good — but where do you even start?`],
    [`원칙 · 필요한 세 가지 · 고치는 방식 · 그리고 템플릿`, `Principles · three needs · how we fix it · a template`],
    [`여기서부터는 “우리 학교에서도 해 볼 수 있을까?”에 답합니다. 세 가지를 차례로 보여 드립니다. <b>먼저 정한 원칙</b>, 그리고 <b>필요한 것 세 가지</b>와 <b>운영비용</b>, 마지막으로 <b>어떻게 고쳐 왔는지</b>. 끝에 여섯 가지로 정리하고, 다른 학교가 받아 쓸 수 있는 <b>템플릿</b>을 소개합니다.`,
     `From here on we answer “Could we do this at our school?” Three things, in order: <b>the principles we set first</b>, <b>the three things you need</b> and <b>what it costs to run</b>, and <b>how we've kept fixing it</b>. Then a six-point summary, and the <b>template</b> other schools can take and use.`],

    [`사생활`, `Privacy`],
    [`비우는 까닭은 꼭 필요한 분만`, `Why you're away: only who needs to know`],
    [`출장·연수 <b>사유</b>는 본인 화면과 교장·교감의 「내역」에만`, `<b>Reasons</b> for trips or training: only your own screen and the principals' log`],
    [`빼꼼·학급 시간표엔 <b>이름 없이 과목만</b>`, `Peek and class timetables show <b>the subject only, no name</b>`],
    [`보안`, `Security`],
    [`교직원만, 필요한 만큼만`, `Staff only, only as much as needed`],
    [`학교가 만든 계정, <b>활동 중인 교직원만</b> 읽기`, `School-issued accounts; <b>only active staff</b> can read`],
    [`교실 칠판마다 <b>다른 열쇠</b>`, `<b>A different key</b> for every classroom board`],
    [`넵은 <b>관리자도</b> 남의 것을 못 읽음`, `<b>Not even admins</b> can read others' Neps`],
    [`AI는 초안까지`, `AI stops at the draft`],
    [`보내기·등록은 <b>늘 선생님이</b> 누름`, `Sending and registering are <b>always the teacher's tap</b>`],
    [`붙인 파일 원문은 <b>저장하지 않음</b>`, `Attached originals are <b>never stored</b>`],
    [`읽기 쉬움`, `Readability`],
    [`누구나 같은 정보를`, `The same information for everyone`],
    [`휴대폰 먼저, 글자는 <b>네 단계로만</b>`, `Phone first, text in <b>only four sizes</b>`],
    [`흐린 글씨도 <b>또렷하게</b>(대비 4.8 : 1 이상)`, `Even faint text <b>stays legible</b> (contrast 4.8 : 1 or more)`],
    [`먼저 정한 네 가지`, `Four things decided first`],
    [`먼저 정한 네 가지 — 누가 무엇을 보는지부터`, `Four things decided first — starting with who sees what`],
    [`기능보다 먼저 <b>누가 무엇을 보는지</b>를 정했습니다. <b>사생활</b> — 출장·연수 같은 사유는 그 선생님 본인의 일정·홈과, 교장·교감·관리자만 보는 수업교체 「내역」에만. 빼꼼과 학급·교실 시간표에는 이름 없이 과목만, 다른 선생님 시간표에는 확정된 교체만 사유 없이. 넵 마감도 보낸 분·받는 분에게만, 조직표는 연락처를 읽지 않고, 학생 지각·조퇴·외출의 수위실 명단·확인증에는 가린 이름만 나갑니다. <b>보안</b> — 학교가 만든 계정만, 데이터베이스가 활동 중인 교직원만 읽게 막고, 로그인 틀린 횟수도 제한합니다. 12월에는 넵을 <b>관리자도 남의 것은 읽지 못하게</b> 닫았고, 운영자가 데이터베이스 관리 화면에서 넵을 읽으면 기록이 남게 했습니다. 학교 밖 새 기기에서 로그인하면 본인에게 알림이 가고, 「내가 아니에요」를 누르면 그 로그인이 끊깁니다. <b>AI</b> — 초안까지만, 누르는 건 사람. 붙인 파일 원문은 저장하지 않고 답에 바깥 링크를 그리지 않습니다. <b>읽기 쉬움</b> — 휴대폰 먼저, 글자 크기와 대비 기준을 정해 지킵니다. 중요한 점은 이 원칙을 <b>화면에서만이 아니라 데이터베이스 권한에서도</b> 함께 지킨다는 것입니다.`, `Before any feature, we decided <b>who sees what</b>. <b>Privacy</b> — reasons like business trips or training appear only on that teacher's own schedule and Home, and in the class-swap log that only the principal, vice principal and admins can see. Peek and class or room timetables show the subject only, with no name; other teachers' timetables show confirmed swaps only, without reasons. Nep deadlines are visible only to sender and recipients, the org chart never reads contact details, and the gate list and passes for students leaving early show masked names only. <b>Security</b> — school-issued accounts only; the database lets only active staff read, and failed logins are rate-limited. In December we closed Neps so that <b>not even admins can read someone else's</b>, and made the database console leave a log whenever the operator reads the Nep tables. A login from a new device outside school notifies the account owner, and tapping “That wasn't me” ends that session. <b>AI</b> — drafts only; a person does the tapping. Attached originals aren't stored, and answers never render outside links. <b>Readability</b> — phone first, with fixed rules for text size and contrast. The key point: these principles are enforced <b>not just on screen but in the database permissions too</b>.`],
    [`먼저 정한 <em>네 가지</em>`, `<em>Four things</em> decided first`],
    [`기능보다 먼저 <b>「누가 무엇을 보는지」</b>를 정했습니다 — 화면과 데이터베이스가 함께 지킵니다.`, `Before any feature, we decided <b>“who sees what”</b> — the screens and the database enforce it together.`],

    [`학교 계정과 웹앱`, `School accounts and a web app`],
    [`앱 장터 없이 <b>주소로</b> 열고, 홈 화면에 설치하면 앱처럼`, `No app store — open it <b>by its address</b>; install it to the home screen and it works like an app`],
    [`교직원 계정`, `Staff accounts`],
    [`푸시 알림`, `Push notifications`],
    [`교실 칠판 화면`, `Classroom board screens`],
    [`학교 자료 연결`, `Connecting school data`],
    [`새로 적게 하지 않고 <b>이미 있는 자료를 읽어</b> 옵니다`, `Nobody types anything in again — it <b>reads the data you already have</b>`],
    [`구글 캘린더(학사일정)`, `Google Calendar (school calendar)`],
    [`공유 드라이브(읽기만)`, `Shared drives (read only)`],
    [`구글 시트(학년 프로그램)`, `Google Sheets (grade programs)`],
    [`주간소식 PDF`, `Weekly-news PDFs`],
    [`NEIS 급식·날씨`, `NEIS lunch menus · weather`],
    [`매일 일은 가벼운 모델, 깊게 생각하기는 <b>하루 5번</b>으로 비용 관리`, `A lighter model for daily jobs, and “think deeply” <b>5 times a day</b>, to manage cost`],
    [`하루 질문 한도`, `Daily question limit`],
    [`초안까지만`, `Drafts only`],
    [`학생 정보 넣지 않기`, `No student data in`],
    [`필요한 것은 세 가지`, `Three things you need`],
    [`만든 재료: Next.js 웹앱 · Vercel(서울) · Supabase(데이터베이스·로그인·행 단위 권한) · Claude AI · 한글(HWPX) 서식 채우기`, `Built with: a Next.js web app · Vercel (Seoul) · Supabase (database, login, row-level security) · Claude AI · Hangul (HWPX) form filling`],
    [`준비물은 세 가지입니다. ① <b>학교 계정과 웹앱</b> — 앱 장터에 올리지 않고 주소로 엽니다. 홈 화면에 설치하면 앱처럼 알림도 오고, 교실 칠판도 같은 주소의 화면을 띄웁니다. ② <b>학교 자료 연결</b> — 선생님들께 새로 적게 하지 않고, 학사일정은 구글 캘린더에서, 문서는 공유 드라이브에서 <b>읽기만</b> 해서, 급식·날씨는 공공 데이터에서 가져옵니다. ③ <b>AI</b> — 매일 도는 일은 가벼운 모델로, 비싼 모델은 하루 횟수를 정해 비용을 관리합니다. 아래 작은 글씨는 실제로 쓴 재료입니다 — 개발을 맡을 분께 그대로 전해 주시면 됩니다.`,
     `You need three things. ① <b>School accounts and a web app</b> — no app store; it opens by its address. Installed to the home screen it works like an app, notifications included, and classroom boards show a screen at the same address. ② <b>Connecting school data</b> — instead of asking teachers to type things in again, it <b>only reads</b>: the calendar from Google Calendar, documents from shared drives, and lunch menus and weather from public data (NEIS is Korea's national education information system). ③ <b>AI</b> — a lighter model for daily jobs, and a daily cap on the expensive model to manage cost. The small print below lists what we actually used — just pass it on to whoever will build it.`],
    [`필요한 것은 <em>세 가지</em>`, `<em>Three things</em> you need`],
    [`새 프로그램을 깔지 않습니다 — <b>주소로 여는 웹앱 하나</b>가 학교에 이미 있는 자료를 읽어 옵니다.`, `Nothing to install — <b>one web app you open by its address</b> reads the data your school already has.`],
    [`<b>만든 재료</b>`, `<b>BUILT WITH</b>`],
    [`Next.js 웹앱 · Vercel(서울)`, `Next.js web app · Vercel (Seoul)`],
    [`Supabase — 데이터베이스·로그인·행 단위 권한`, `Supabase — database, login, row-level security`],
    [`한글(HWPX) 서식 채우기`, `Hangul (HWPX) form filling`],

    [`10월 18일`, `Oct 18`],
    [`같은 분께 받은 넵은 대화방처럼 보고 싶어요`, `I want Neps from the same person in one chat`],
    [`받은 넵을 보낸 선생님별 방으로`, `Received Neps grouped into one room per sender`],
    [`내일 출장인데 홈에 「수업 3시간」이래요`, `I'm away tomorrow but Home says ‘3 classes’`],
    [`내 출장·연수를 홈·일정 맨 앞에(나에게만)`, `My trips and training now lead Home and my schedule (just for me)`],
    [`10월 12일`, `Oct 12`],
    [`AI한테 조건을 일일이 주고 있어요`, `I keep spelling out every detail for the AI`],
    [`묻기 전에 알아서 채우고, 초안부터`, `It fills in details before asking, and starts with a draft`],
    [`수업을 교체했는데 왜 바로 반영이 안 돼요?`, `I swapped a class — why isn't it showing yet?`],
    [`시간표를 다음 주로 넘겨, 다음 주 교체도 바로`, `Step the timetable to next week — next week's swaps show right away`],
    [`11월 23일`, `Nov 23`],
    [`쿨메신저는 첨부 용량 제한이 없는데 왜 20메가예요?`, `Our old messenger had no attachment limit — why 20 MB here?`],
    [`넵 첨부 하나에 100MB, 한 통에 10개`, `Nep attachments: 100 MB each, 10 per message`],
    [`12월 1일`, `Dec 1`],
    [`확인했는데도 숫자가 남아 있어요`, `I've read it, but the badge number is still there`],
    [`넵을 읽으면 어느 기기에서든 숫자가 사라지게`, `Read a Nep on any device and the number clears everywhere`],
    [`12월 4일`, `Dec 4`],
    [`10월 14일`, `Oct 14`],
    [`만드는 방식 · 말 한마디가 그날`, `How we build · same-day fixes`],
    [`만드는 방식 — 쓰면서 나온 말 한마디가 그날 바뀝니다`, `How we build — one comment from a user, changed the same day`],
    [`세 번째는 <b>만드는 방식</b>입니다. 10월부터 12월까지 쓰면서 실제로 나온 말과, 그래서 바뀐 것입니다. 날짜는 바뀐 날인데, 대개 말이 나온 <b>그날이나 다음 날</b>입니다. 처음부터 완성된 앱을 만들기보다, <b>작게 내놓고 쓰는 사람의 불편을 바로 고치는 것</b>이 쓰는 사람을 늘렸습니다.`, `Third, <b>how we build</b>. These are things users actually said from October to December, and what changed because of them. The dates are when the change shipped — usually <b>the same day or the day after</b> the comment. Rather than building a finished app up front, <b>shipping small and fixing users' pain points right away</b> is what grew the number of users.`],
    [`쓰면서 나온 말 한마디가 <em>그날</em> 바뀝니다`, `One comment from a user, changed <em>the same day</em>`],
    [`처음부터 다 만들기보다 <b>작게 내놓고, 불편을 바로 고치기</b> — 그것이 쓰는 사람을 늘렸습니다.`, `Rather than building everything up front, <b>ship small and fix pain points right away</b> — that's what grew the user base.`],

    [`매일 여는 것부터`, `Start with what's opened daily`],
    [`아침 알림·시간표·급식처럼 하루에 몇 번 여는 것을 먼저. 매일 열어야 다른 기능도 씁니다.`, `Morning alerts, timetables, lunch — things people open several times a day come first. If they open it daily, they'll use the rest.`],
    [`있는 자료를 읽어 오기`, `Read the data you already have`],
    [`학사일정(구글 캘린더)·공유 드라이브·주간소식을 새로 적게 하지 말고 읽어 옵니다.`, `Read the calendar (Google Calendar), shared drives and weekly news instead of making people type them again.`],
    [`원칙을 먼저 정하기`, `Decide the principles first`],
    [`사유·연락처·학생 정보를 누가 보는지 정하고, 화면과 데이터베이스가 함께 지키게.`, `Decide who sees reasons, contact details and student data, and have the screens and the database enforce it together.`],
    [`AI에게 말로, 초안까지`, `Ask AI in words, up to the draft`],
    [`메뉴를 늘리기보다 말로 부탁하는 길을. 보내기·등록·확정은 늘 사람이 — 그래야 안심하고 맡깁니다.`, `Rather than more menus, a way to ask in words. Sending, registering and confirming stay with a person — that's what lets people trust it.`],
    [`의견 창구를 짧게`, `Keep the feedback loop short`],
    [`말 한마디가 그날 반영되면 쓰는 사람이 늘어납니다.`, `When one comment is reflected the same day, more people use it.`],
    [`연수는 휴대폰으로 함께`, `Train together, on phones`],
    [`따라하기 안내와 발표 다시 보기를 남겨, 나중에 혼자서도.`, `Leave a step-by-step guide and a replay of the talk, so people can go back on their own.`],
    [`정리 · 시작은 여섯 가지`, `Summary · six ways to start`],
    [`정리하면, 시작은 여섯 가지`, `In short: six ways to start`],
    [`6부를 정리하면, 다른 학교에서 시작하신다면 이 여섯 가지를 권합니다. 특히 <b>매일 여는 것부터</b>와 <b>원칙을 먼저</b>가 중요했습니다. 알림을 켠 선생님이 늘면서 넵·서명 같은 기능도 자연스럽게 쓰이기 시작했습니다.`,
     `To sum up part 6: if your school starts, we recommend these six. <b>Start with what's opened daily</b> and <b>principles first</b> mattered most. As more teachers turned on notifications, features like Neps and signatures started being used naturally.`],
    [`정리하면, 시작은 <em>여섯 가지</em>`, `In short: <em>six ways</em> to start`]
  ]);

  // ── 7 · 마무리 ──
  add([
    [`내일은,`, `Tomorrow,`],
    [`<em>말로 부탁</em>해 보세요`, `<em>just ask</em>`],
    [`메뉴를 찾아 헤매기`, `Wandering through menus`],
    [`열 문장 가운데 하나를 AI에게 말해 보기`, `Say one of the ten asks to the AI`],
    [`마지막입니다. 오늘 본 것을 한 장으로 가져가실 수 있게, 선생님들이 실제로 하는 부탁 열 문장으로 모았습니다.`, `The last part. So you can take today home on one page, here are ten things teachers actually ask.`],

    [`이렇게 부탁합니다`, `How teachers ask`],
    [`기억하실 한 장입니다. 선생님들이 실제로 AI에게 하는 부탁을 열 문장으로 모았습니다. 위 두 줄은 묻기, 나머지는 확인 카드가 되는 부탁입니다. 메뉴 이름을 몰라도 이 문장들로 시작할 수 있다는 것이 이 앱을 쓰는 사람을 늘린 가장 큰 이유였습니다.`,
     `One page to remember: ten things teachers actually ask the AI. The first two are questions; the rest become confirmation cards. Being able to start with sentences like these, without knowing any menu names, was the biggest reason more people started using the app.`],
    [`이렇게 <em>말로 부탁</em>합니다 — 열 문장`, `<em>Just ask</em> — ten examples`],
    [`<b>누르기 전까지는 초안</b> — 등록·보내기·요청은 선생님이`, `<b>It's a draft until you tap</b> — registering, sending and requesting are the teacher's`],

    [`직접 써 보세요(체험판)`, `Try it yourself (demo)`],
    [`오늘 보신 앱을 직접 써 보실 수 있게 <b>체험판</b>을 열어 두었습니다. 우리 학교와 완전히 떨어진 따로 된 앱이고, 학교·선생님·학생 이름은 모두 지어낸 것입니다. QR을 찍으면 <b>체험 안내</b>가 열립니다 — 맨 위 [체험판 열기], 그 아래 발표 순서대로 미션 여덟 가지. 명단에서 아무 선생님이나 고르시되 옆 분과 겹치지 않게 — 옆 분이 짝꿍이 되어 서로 넵을 주고받습니다. 짝꿍 이름을 체험 안내에 적어 두면 미션 문장에 들어갑니다. 체험판의 넵은 저녁·주말에도 바로 갑니다(실제 앱은 근무 밖에 보낸 넵을 다음 근무일 아침에 전합니다). 예시가 가장 많은 홍길동(2학년 3반 담임)은 발표자가 시연에 쓰니 고르지 말아 달라고 말씀해 주세요. 노트북이 있으면 맨 위 띠의 [교실 칠판 띄우기]로 칠판을 띄우고 휴대폰에서 보내 보세요. AI는 한 분에 하루 10번이고, 매일 밤 3시에 처음 상태로 돌아갑니다. 11~12월에 더해진 기능(넵 약속 정하기·보내기 취소, 지각·조퇴·외출 등)도 체험판에 들어 있습니다.`, `We've opened a <b>demo</b> so you can try the app you saw today. It's a separate app, completely apart from our school's, and all school, teacher and student names are made up. Scanning the QR code opens the <b>demo guide</b> — [Open the demo] at the top, then eight missions in the order of the talk. Pick any teacher from the list, just not the same as your neighbor's — your neighbor becomes your partner and you send each other Neps. Enter your partner's name in the guide and it goes into the mission sentences. In the demo, Neps arrive right away even in the evening and at weekends (the real app delivers Neps sent outside working hours the next working morning). Ask people not to pick 홍길동 (Hong Gildong, homeroom 2-3), who has the most sample data — the presenter uses that account for demos. With a laptop, use [교실 칠판 띄우기] (open a classroom board) in the top strip to open a board, then send to it from your phone. The demo screens are in Korean; the guide gives the Korean button names with their meanings. The AI allows 10 questions a day per person, and the demo resets every night at 3 a.m. Features added in November and December (Nep “pick a time” and unsend, late and early-leave passes and so on) are in the demo too.`],
    [`직접 <em>써 보세요</em> — 체험판`, `Try it <em>yourself</em> — the demo`],
    [`<h3>휴대폰으로 QR → 체험 안내</h3><p>맨 위 <b>[체험판 열기]</b> · 체험판 주소는 <b>mjms-demo.vercel.app</b></p>`, `<h3>Scan the QR → demo guide</h3><p><b>[Open the demo]</b> at the top · the demo is at <b>mjms-demo.vercel.app</b></p>`],
    [`<h3>명단에서 아무 선생님이나</h3><p>옆 분과 겹치지 않게 — 옆 분이 짝꿍, 서로 넵을 주고받습니다 · <b>홍길동</b>은 발표자가 씁니다</p>`, `<h3>Pick any teacher from the list</h3><p>Not your neighbor's pick — your neighbor is your partner for Neps · <b>홍길동</b> (Hong Gildong) is the presenter's</p>`],
    [`<h3>비밀번호`, `<h3>Password`],
    [`발표자가 알려 드립니다 · 모든 계정이 같은 비밀번호`, `The presenter will tell you · same for every account`],
    [`모든 계정이 같은 비밀번호입니다`, `Every account uses the same password`],
    [`<h3>미션 여덟 가지, 발표 순서대로</h3><p>AI에게 묻기 · 짝꿍과 넵 · 교체안 · 교실 칠판(노트북에 <b>[교실 칠판 띄우기]</b>) · 분실물 함</p>`, `<h3>Eight missions, in the order of the talk</h3><p>Ask the AI · Neps with your partner · a swap plan · the classroom board (<b>[교실 칠판 띄우기]</b> on a laptop) · lost &amp; found</p>`],
    [`<p class="lbl">체험 안내 · 미션</p><small>체험판 열기 · 미션 여덟 가지 · 발표 다시 보기</small>`, `<p class="lbl">Demo guide · missions</p><small>Open the demo · eight missions · replay the talk</small>`],
    [`<span>매일 밤 3시에 처음 상태로</span><span>학교·선생님·학생 이름은 모두 지어낸 것</span><span>AI는 한 분에 하루 10번</span><span>우리 학교 앱과 완전히 떨어진 따로 된 앱</span>`, `<span>Resets every night at 3 a.m.</span><span>All school, teacher and student names are made up</span><span>AI: 10 a day per person</span><span>Completely separate from our school's real app</span>`],

    [`고맙습니다 · 질문`, `Thank you · questions`],
    [`한 문장으로 마무리합니다 — <b>메뉴를 몰라도, AI에게 말하면 카드로. 누르는 건 선생님.</b> QR 하나에 체험판·미션·발표 다시 보기, 그리고 학교에 가져가실 「우리 학교에서 시작한다면」 한 장이 모두 있습니다. 질문을 받겠습니다.`,
     `To close in one sentence: <b>no menus needed — tell the AI and you get a card; the teacher taps.</b> One QR code holds the demo, the missions, the replay, and a one-page “Starting at your school” to take back. Now, your questions.`],
    [`<span class="ln">고맙습니다.</span><span class="ln"><em>질문</em> 받겠습니다</span>`, `<span class="ln">Thank you.</span><span class="ln"><em>Questions?</em></span>`],
    [`메뉴를 몰라도, <b>말하면 카드로 — 누르는 건 선생님.</b><br>체험판·미션·발표 다시 보기는 QR 하나로.<br>화면 속 학교·이름·내용은 모두 예시입니다.`, `No menus needed: <b>say it, get a card — the teacher taps.</b><br>The demo, missions and replay are all behind one QR code.<br>All schools, names and content on screen are examples.`],
    [`<p>체험 · 다시 보기</p><small>체험판 · 미션 · 우리 학교에서 시작한다면</small>`, `<p>Try it · replay</p><small>Demo · missions · starting at your school</small>`]
  ]);

  // ── 11~12월에 더해진 장면(넵에 더해진 것 · 지각·조퇴·외출) ──
  add([
    [`NEW · 11~12월`, `NEW · Nov–Dec`],
    [`넵에 더해진 것`, `New in Nep`],
    [`11~12월에 더해진 것`, `Added in Nov–Dec`],
    [`넵, 쓰면서 <em>더해진 것</em>`, `Nep: <em>what's been added</em>`],
    [`<b>약속 정하기</b>: 후보 날짜(나 직접 적은 항목) 2~6개를 붙여 보내면`, `<b>Pick a time</b>: attach 2–6 candidate dates (or options you type) and send`],
    [`받는 분은 <b>되는 날을 모두</b> 고르고 <span class="k">보내기</span>`, `Recipients tick <b>every date that works</b>, then <span class="k">Send</span>`],
    [`단체로 온 카드엔 <b>「2학년부에게」</b> 표지 — 일대일과 구별`, `Group cards carry a tag like <b>“To Grade 2 team”</b> — easy to tell from one-to-one`],
    [`보낸 분은 누가 되는지 보고 <span class="k">이 날로 정하기</span> → 각자 일정에`, `The sender sees who can come and taps <span class="k">Settle on this date</span> → onto each calendar`],
    [`<b>보내기 취소</b>(안 읽은 분에게서만) · 받는 분 더하기 · 새 메시지`, `<b>Unsend</b> (only from those who haven't read it) · add recipients · message them again`],
    [`큰 이모티콘 <b>「잎새」</b> 16개 — 한 번에 3개까지`, `16 big <b>“leaf” stickers</b> — up to three at a time`],
    [`<span><b>12월에</b> 글자 꾸미기·종이 색 · 조직도 초록 점 · <b>그 밖에</b> 첨부 10개·하나에 100MB</span>`, `<span><b>In December</b> text styling, paper colours, a green “online” dot · <b>Also</b> 10 attachments, 100 MB each</span>`],
    [`넵은 11~12월에 선생님들 말로 가장 많이 바뀌었습니다. <b>약속 정하기</b> — 협의회 날짜처럼 후보 2~6개(날짜나 직접 적은 항목)를 붙여 보내면, 받는 분은 되는 것을 모두 고르고 보낸 분이 「이 날로 정하기」를 누르면 모두에게 알리고 각자 일정에 올립니다. <b>보내기 취소</b> — 받는 분이 읽기 전에만 되고, 흔적 없이 지우지 않고 「취소한 메시지」 한 줄을 남깁니다(알림을 이미 본 분이 빈 방을 보고 어리둥절하지 않게). 단체로 온 넵에는 누구에게 온 것인지 표지가 붙고, 첨부는 한 통에 10개·하나에 100MB, 넵 알림 창에서 바로 「읽음」·「답장」. 큰 이모티콘 「잎새」, 내 넵 내려받기(넵은 학년도가 끝나면 지워지므로), 옛 쿨메신저 백업 찾아보기(파일도 글도 서버로 보내지 않음)도 이때 들어왔습니다. 12월 중순에는 <b>글자 꾸미기</b>(크기·색·굵게·형광펜)와 글 전체의 <b>종이 색</b>이 들어왔고, 조직도에는 PC용 프로그램을 켜 둔 분에게 <b>초록 점</b>이 붙습니다. 보낸 분은 현황판에서 안 읽은 분께 「다시 알림」을 보내고 「알림 기기 없음」인 분을 알아볼 수 있어, 넵 하나로 <b>모두가 봤는지</b> 확인합니다.`,
     `Nep changed the most in November and December, driven by what teachers said. <b>Pick a time</b> — attach 2–6 candidates (dates, or options you type), as for a meeting date; recipients tick everything that works, and when the sender taps “Settle on this date” everyone is notified and it goes on each person's calendar. <b>Unsend</b> — only before the recipient reads it, and instead of vanishing it leaves one line, “Message cancelled” (so someone who already saw the notification isn't puzzled by an empty chat). Group Neps are tagged with who they were sent to, attachments go up to 10 per message at 100 MB each, and a Nep notification has “Read” and “Reply” right on it. Large “leaf” stickers, downloading your own Neps (they are deleted when the school year ends) and browsing old messenger backups (neither the file nor the text goes to the server) also arrived then. Mid-December added <b>text styling</b> (size, colour, bold, highlighter) and a <b>paper colour</b> for the whole message, and the org chart now shows a <b>green dot</b> next to people who have the desktop app running. On the sender's board you can re-notify those who haven't read a message and see who has no device set up for notifications — so one Nep is enough to confirm <b>everyone saw it</b>.`],

    [`지각·조퇴·외출`, `Late · early leave · outing`],
    [`지각·조퇴·외출, <em>한 번 적으면</em> 함께`, `Late, early leave, outing: <em>record it once</em>`],
    [`담임 선생님이 <b>한 번</b> 적습니다 — 반·번호·이름, 종류, 시각`, `The homeroom teacher records it <b>once</b> — class, number, name, type and time`],
    [`<span class="k">확인증 QR</span>을 띄우면 학생이 자기 폰으로 찍어 갑니다`, `Show the <span class="k">QR pass</span> and the student scans it with their own phone`],
    [`<b>수위실 명단</b>(로그인 없이): 큰 단추 <span class="k">나감</span>·<span class="k">돌아옴</span>`, `<b>Gate list</b> (no login): big <span class="k">Left</span> and <span class="k">Back</span> buttons`],
    [`로그인 없이 열리는 화면엔 <b>가린 이름</b>, 사유는 싣지 않음`, `Screens that open without a login show <b>masked names</b>, never the reason`],
    [`<b>확인증</b>: 학생·부모가 보는 한 장 — 가린 이름·시각·담임 확인`, `<b>The pass</b>: one page for student and parents — masked name, time, teacher's confirmation`],
    [`그 시간 <b>교과 선생님</b>께는 알림 — 사유 없이, 그날 실제 시간표로`, `That period's <b>subject teacher</b> gets an alert — no reason, found from that day's real timetable`],
    [`<span><b>나이스 출결을 대신하지 않습니다</b> · 사유는 담임과 관리자만 · 45일 뒤 지움</span>`, `<span><b>It doesn't replace official attendance records</b> · reasons: homeroom teacher and admins only · deleted after 45 days</span>`],
    [`11월 말에 새로 넣은 기능입니다. 그 전에는 종이 외출증·조퇴증과 전화뿐이었습니다. 담임 선생님이 반·번호·이름·종류·시각을 한 번 적으면 세 곳이 같은 사실을 봅니다 — <b>수위실</b>은 로그인 없이 여는 오늘 명단에서 「나감」·「돌아옴」을 누르고, <b>학생과 부모</b>는 확인증(QR이나 주소)을 받고, <b>그 시간 교과 선생님</b>은 알림을 받습니다. 로그인 없이 열리는 화면에는 이름을 「홍*동」처럼 가리고 사유는 싣지 않습니다. 나이스 출결을 대신하지 않고(공식 기록은 나이스) 45일 뒤 지웁니다. 같은 때에 카카오톡 봇으로 받던 결석 접수·체험학습 신청은 걷어냈습니다 — 담임 선생님들이 쓰지 않았고, 학교에서 실제로 필요한 것은 이쪽이었습니다. <b>넣는 것만큼 빼는 것도 합니다.</b>`,
     `New at the end of November. Before, there were only paper slips and phone calls. The homeroom teacher enters class, number, name, type and time once, and three places see the same fact — <b>the gate office</b> taps “Left” and “Back” on today's list, opened without logging in; <b>the student and parents</b> get a pass (QR code or link); and <b>that period's subject teacher</b> gets an alert. Screens that open without a login mask names like 홍*동 and never show the reason. It doesn't replace attendance in NEIS (the official record), and records are deleted after 45 days. At the same time we removed the absence and field-trip intake that used to come in through a KakaoTalk bot — homeroom teachers weren't using it, and this is what the school actually needed. <b>We remove things as readily as we add them.</b>`]
  ]);

  // ── 선배식 명단 · 급식실 태블릿(2026-12-18) ──
  add([
    [`선배식 명단`, `Early-lunch list`],
    [`선배식 명단, <em>엑셀 한 번</em>으로`, `Early-lunch list: <em>one spreadsheet</em>`],
    [`<b>점심을 먼저 받는 학생</b>(선배식) 명단 — 맨 위에 오늘 대상`, `The list of <b>students who get lunch early</b> — today's count at the top`],
    [`<span class="k">엑셀 파일 올리기</span> → 미리보기에서 <b>반과 이름 확인</b>`, `<span class="k">Upload the spreadsheet</span> → <b>check class and name</b> in the preview`],
    [`<b>시작일·끝일</b>만 고르면 주말과 쉬는 날은 저절로 빠져요`, `Pick a <b>start and end date</b> — weekends and school holidays drop out on their own`],
    [`<span class="k">이 기간에 넣기</span> → 급식실 태블릿이 <b>그날 명단을 저절로</b>`, `<span class="k">Add for these dates</span> → the cafeteria tablet picks up <b>each day's list by itself</b>`],
    [`바꿀 때는 <span class="k">지우기</span> → 엑셀을 고쳐 다시 올리기`, `To change it: <span class="k">Delete</span> → fix the spreadsheet and upload again`],
    [`<span><b>학생 이름은 저장하지 않습니다</b> · 미리보기에서만 보임 · 30일 뒤 지움</span>`, `<span><b>Student names are never stored</b> · shown only in the preview · deleted after 30 days</span>`],
    [`점심을 먼저 받는 학생들의 명단을 우리 학교에서는 <b>선배식 명단</b>이라고 부릅니다. 11월 말에 넣은 기능입니다. 담당 선생님이 양식 엑셀에 동아리·학년·반·이름을 한 줄씩 적어 올리면 먼저 <b>미리보기</b>가 나오고, 반과 이름을 확인한 뒤 시작일과 끝일을 고릅니다. 주말과 학사일정의 쉬는 날은 저절로 빠집니다 — 예시는 12월 21일부터 28일까지인데 수업일 5일입니다. 「이 기간에 넣기」를 누르면 끝이고, <b>급식실 태블릿이 그날 명단만 저절로</b> 받아 갑니다. 여기서도 원칙은 같습니다 — <b>학생 이름을 저장하지 않습니다.</b> 이름은 미리보기에서만 보이고, 서버에는 학년·반과 이름을 알아볼 수 없게 바꾼 대조값만 남깁니다. 그래서 기간만 늘리거나 한 명만 고칠 수는 없고, 지운 뒤 다시 올립니다. 지난 명단은 30일 뒤 지웁니다. 화면의 동아리와 이름은 예시입니다.`, `Some students get lunch before everyone else, and our school calls their roster the <b>early-lunch list</b>. We added this at the end of November. The teacher in charge fills in the template spreadsheet — club, grade, class, name, one student per row — and uploads it. A <b>preview</b> comes first; after checking classes and names, they pick a start and end date. Weekends and holidays on the school calendar drop out on their own — the example runs from Dec 21 to Dec 28 and comes to five school days. Tap “Add for these dates” and that is all: <b>the cafeteria tablet picks up just that day's list by itself</b>. The same principle applies here — <b>student names are never stored.</b> Names appear only in the preview; the server keeps grade and class plus a check value from which the name cannot be recovered. That is why you cannot simply extend the dates or fix one student — you delete the list and upload again. Past lists are deleted after 30 days. The clubs and names on screen are examples.`],
    [`급식실 태블릿`, `Cafeteria tablet`],
    [`급식실 입구`, `Cafeteria door`],
    [`급식실 태블릿에는 이렇게`, `On the cafeteria tablet`],
    [`급식실 태블릿에는 <em>이렇게</em>`, `On the <em>cafeteria tablet</em>`],
    [`배식 전`, `Before serving`],
    [`올린 명단이 저절로 들어와 있어요`, `the uploaded list is already there`],
    [`입장`, `Enter (입장)`],
    [`이미 입장`, `Already in (이미 입장)`],
    [`대상 아님`, `Not on the list (대상 아님)`],
    [`초록 — 오늘 대상. 동아리와 이름을 소리로도`, `green — on today's list. Club and name are spoken aloud too`],
    [`노랑 — 같은 학생증이 다시 찍혔을 때`, `yellow — the same student card scanned again`],
    [`빨강 — 오늘 명단에 없는 학생`, `red — a student not on today's list`],
    [`배식 전 — 올린 명단이 「대상 5명」으로 저절로 들어와 있어요`, `Before serving — the uploaded list is already there (“대상 5명”: 5 students today)`],
    [`입장(초록) — 오늘 대상. 동아리와 이름을 소리로도`, `Enter (green) — on today's list. Club and name are spoken aloud too`],
    [`이미 입장(노랑) — 같은 학생증이 다시 찍혔을 때`, `Already in (yellow) — the same student card scanned again`],
    [`대상 아님(빨강) — 오늘 명단에 없는 학생`, `Not on the list (red) — a student not on today's list`],
    [`화면의 학생·학생증은 예시`, `Students and student cards on screen are examples`],
    [`올린 명단은 급식실 입구 태블릿에서 이렇게 쓰입니다. 태블릿은 따로 만든 작은 앱이고, AI 교무실에서 <b>그날 명단만</b> 받아 옵니다. 학생이 <b>학생증 바코드</b>를 비추면 오늘 대상이면 <b>초록 「입장」</b>, 같은 학생증이 또 찍히면 <b>노랑 「이미 입장」</b>과 처음 들어온 시각, 명단에 없으면 <b>빨강 「대상 아님」</b>이 뜹니다. 엑셀에 동아리를 적었으면 동아리 이름도 함께 보이고, 음성 안내를 켜 두면 소리로도 말해 줍니다. 전교생 명단은 태블릿 안에만 있고, AI 교무실과 태블릿 사이에는 이름이 그대로 오가지 않습니다. 화면의 학생과 학생증은 모두 예시입니다.`, `This is how the uploaded list is used on the tablet at the cafeteria door. The tablet runs a small separate app and fetches <b>only that day's list</b> from AI Teachers' Office. A student holds up the <b>barcode on their student card</b>: if they are on today's list it shows <b>green “Enter” (입장)</b>; if the same card is scanned again, <b>yellow “Already in” (이미 입장)</b> with the time of the first scan; if they are not on the list, <b>red “Not on the list” (대상 아님)</b>. If the spreadsheet named a club, the club shows too, and with voice turned on the tablet says it aloud. The whole-school roster lives only on the tablet, and names never travel in the clear between AI Teachers' Office and the tablet. The students and student cards on screen are all examples.`]
  ]);

  // ── 다른 학교용 템플릿 ──
  add([
    [`다른 학교용 템플릿`, `A template for other schools`],
    [`11월에 새로`, `New in November`],
    [`다른 학교용 템플릿 — 빈 통으로 드립니다`, `A template for other schools — handed over empty`],
    [`<p>명지중학교에서 쓰던 것에서 학교 고유값과 이름을 빼고 내보낸 판입니다. 요청하신 학교를 비공개 저장소에 초대합니다.</p>`, `<p>It is the app Myongji Middle School uses, exported with the school-specific values and names removed. Schools that ask are invited to the private repository.</p>`],
    [`학교 설정 파일 하나`, `One school config file`],
    [`학교 이름·종 시간표·부서·규칙을 <b>파일 하나</b>에 채웁니다. 쓰지 않는 기능은 비워 두면 메뉴가 꺼집니다.`, `School name, bell times, departments and rules go in <b>one file</b>. Leave a feature blank and its menu switches off.`],
    [`빈 칸 확인 명령`, `Check for blanks`],
    [`학교 자료는 비어 있습니다`, `No school data inside`],
    [`시간표·명단·일정은 들어 있지 않습니다. 받는 학교가 <b>자기 시간표 엑셀</b>을 올려 채웁니다.`, `No timetables, rosters or calendars are included. Your school uploads <b>its own timetable spreadsheet</b>.`],
    [`빈 통`, `Empty shell`],
    [`이름·자료 없음`, `No names or data`],
    [`설치는 순서대로`, `Setup, step by step`],
    [`설치 순서 문서를 <b>코딩 에이전트</b>(Claude Code 등)에게 읽히면 단계마다 확인하며 따라갑니다.`, `Hand the setup guide to a <b>coding agent</b> (such as Claude Code) and it follows the steps, checking each one.`],
    [`단계마다 확인`, `Checked at each step`],
    [`비공개 저장소 · 요청한 학교를 초대`, `Private repo · by invitation on request`],
    [`MIT 라이선스`, `MIT license`],
    [`비용은 학교 부담(Supabase·Vercel·AI API)`, `Your school pays the running costs (Supabase, Vercel, AI API)`],
    [`처음 만든 사람 서명은 그대로`, `The original author's credit stays`],
    [`다른 학교용 <em>템플릿</em> — 빈 통으로 드립니다`, `A <em>template</em> for other schools`],
    [`우리 학교에서 쓰던 것에서 <b>학교 고유값과 이름을 빼고</b> 내보낸 판입니다 — <b>요청하신 학교를 초대</b>합니다.`, `It is our school's app exported <b>without school-specific values or names</b> — <b>schools that ask are invited</b>.`],
    [`“그럼 그 코드를 받을 수 있나요?”에 대한 답입니다. 11월에 <b>다른 학교용 템플릿</b>을 준비했습니다 — 우리 학교에서 쓰던 것에서 학교 고유값과 이름을 빼고 내보낸 판입니다. 학교 이름·종 시간표·부서·수업교체 규칙 같은 값은 <b>설정 파일 하나</b>에 모여 있고, 쓰지 않는 기능(예: 알림장, 패들렛)은 비워 두면 메뉴가 꺼집니다. 시간표·명단 같은 <b>학교 자료는 들어 있지 않아</b> 받는 학교가 자기 시간표 엑셀을 올려 채웁니다. 설치는 순서 문서를 코딩 에이전트에게 읽혀 단계마다 확인하며 따라가게 했습니다. 공개 저장소가 아니라 <b>요청하신 학교를 초대</b>하는 비공개 저장소이고(MIT 라이선스), 서버·데이터베이스·AI 비용은 받는 학교가 냅니다. 필요하신 학교는 연수 뒤에 말씀해 주세요.`,
     `This answers “So can we get the code?” In November we prepared a <b>template for other schools</b> — our school's app exported with the school-specific values and names removed. Values like the school name, bell times, departments and class-swap rules live in <b>one config file</b>, and features you don't use (the parent notice board or Padlet, say) switch off when left blank. <b>No school data is included</b> — no timetables or rosters — so your school uploads its own timetable spreadsheet. Setup is written as an ordered guide for a coding agent to follow, checking each step. It is not a public repository: <b>schools that ask are invited</b> to a private one (MIT license), and your school pays for hosting, the database and the AI. If your school would like it, tell us after the session.`]
  ]);


  // ── 12월 중순에 더해진 것(생기부 점검) · 운영비용 ──
  add([
    [`생기부 점검`, `Record check`],
    [`NEW · 12월`, `NEW · Dec`],
    [`12월에 새로`, `New in December`],
    [`생기부 점검, <em>이름 없이</em> 한 곳에서`, `Record check: one place, <em>no names</em>`],
    [`1차: 도우미 줄은 <span class="k">붙여 넣기</span> — <b>이름 칸은 보내기 전에</b> 지워요. 손으로 찾은 것은 적기에서`, `Round 1: <span class="k">paste</span> the helper's lines — <b>the name column is wiped before sending</b>. What you find by hand goes under Write`],
    [`<span class="k">적기</span> — <b>학년·반·번호</b>만, 반 전체면 번호 없이. <b>2·3차는 점검 기간에만</b> 열려요`, `<span class="k">Write</span> — <b>grade, class and number</b> only; no number for a whole class. <b>Rounds 2–3 open only in their check period</b>`],
    [`고칠 선생님께 <b>띵동 넵</b>(건수만)과 메뉴의 빨간 숫자 → <b>「나에게 온 요청」</b>에 원문과 수정 요청이`, `The fixer gets a <b>Ding-dong Nep</b> (count only) and a red menu number → it's all under <b>“Requests for me”</b>`],
    [`고쳤으면 <span class="k">고침</span> → 적은 분이 <b>확인</b>`, `Fixed it? Tap <span class="k">Fixed</span> → the writer <b>checks</b> it`],
    [`<b>점검표</b>: 2차 항목별 · 3차 학급 교차 — 적은 요청은 저절로 들어가요`, `<b>Check sheets</b>: round 2 by item · round 3 cross-class — your requests fill in on their own`],
    [`<span class="k">한글 파일 받기</span> — 학교 양식 그대로, 내 서명까지`, `<span class="k">Download Hangul file</span> — the school's own form, signature included`],
    [`<span><b>학생 이름은 저장하지 않습니다</b> · 내가 적은 것·받은 것만 보임(화면의 「전체」와 모음은 교무부·관리자만) · 학년말에 지움</span>`, `<span><b>No student names are stored</b> · you see only your own requests (“All”: academic office, admins) · deleted at year end</span>`],
    [`12월에 새로 생긴 <b>생기부 점검</b>입니다. 학년말에 생기부를 1차·2차·3차로 점검하면서 나온 수정 요청을 그동안 공유 시트에 적었는데, 이제 한 메뉴에서 주고받습니다. 수정 요청은 「적기」에서 차수를 고르고 학년·반·번호로 적습니다 — 반 전체에 해당하면 번호 없이. 1차는 늘 열려 있고, 세특 도우미로 점검한 결과는 복사한 줄을 그대로 붙여 넣어도 됩니다. <b>2차·3차는 학교가 정한 점검 기간에만</b> 열립니다(12월 16일부터 — 차수를 잘못 골라 적는 일이 있었습니다). 적으면 고칠 선생님께 <b>띵동 넵으로 「생기부 수정 요청 2건」처럼 건수만</b> 가고 메뉴 옆에 빨간 숫자가 뜹니다(12월 17일부터). 그 선생님이 「나에게 온 요청」에서 원문과 수정 요청을 보고, 고친 뒤 「고침」을 누르면 적은 분이 「확인」합니다(<b>요청 → 고침 → 확인</b>). 중요한 것은 <b>학생 이름을 저장하지 않는다</b>는 점입니다 — 학년·반·번호로만 남기고, 붙여 넣은 줄의 이름 칸은 브라우저를 떠나기 전에 지우며 글 속 이름도 「김○○」처럼 가립니다. 12월 16일부터는 <b>내가 적은 요청과 받은 요청만</b> 보입니다 — 「전체」 탭과 전체 모음은 교무부와 관리자만. 2·3차 점검표는 학교 양식 그대로 한글 파일로 받고, 「적기」에서 적은 내 수정 요청이 점검표에 저절로 들어가며 내 서명도 넣을 수 있습니다. 처음에는 몇 분만 써 보다가 12월 10일에 모든 선생님께 열었고, 학년말이 지나면 관리자가 지웁니다. 화면의 학생은 모두 가상입니다(화면 사진과 체험판은 12월 14일 판이라 「전체」 탭이 보입니다).`,
     `This is the <b>Record check</b>, new in December. At year end, student records are reviewed in three rounds, and the correction requests used to go into a shared sheet — now they go through one menu. You <b>write</b> a request by choosing the round and giving grade, class and number — no number if it covers the whole class. Round one is always open, and results checked with the record helper can simply be pasted from the lines it copies. <b>Rounds two and three open only during the check period the school sets</b> (since December 16 — requests had been filed under the wrong round). Once written, the teacher who has to fix it gets <b>a Ding-dong Nep with a count only, like “2 record correction requests”</b>, and a red number appears beside the menu (since December 17). That teacher sees the original text and the request under “Requests for me”; once fixed, they tap “Fixed” and the writer checks it (<b>requested → fixed → checked</b>). The important part: <b>student names are never stored</b> — only grade, class and number are kept, the name column of pasted lines is wiped before it leaves the browser, and names inside the text are masked. Since December 16 you see <b>only the requests you wrote or received</b> — the “All” tab and the full set are for the academic affairs office and admins. Second- and third-round check sheets download as Hangul files in the school's own form; the requests you wrote fill in on their own, and you can add your signature. A few teachers tried it first, it opened to everyone on December 10, and an admin deletes the data after the school year ends. Every student on screen is made up (the screenshots and the demo are the December 14 version, so the “All” tab is visible).`],

    [`운영비용`, `Running costs`],
    [`자주 받는 질문`, `A question we get a lot`],
    [`운영비용 — 한 달에 얼마 드나요?`, `Running costs — how much a month?`],
    [`한 달 운영비는 <em>세 군데</em>로 나갑니다`, `Monthly costs go to <em>three places</em>`],
    [`교직원 74명 · 교실 칠판까지 쓰는 명지중학교의 <b>실제 청구</b>입니다 — 달러 결제 · 2026년 12월 기준.`, `<b>Actual bills</b> at Myongji Middle School — 74 staff plus classroom boards. Billed in USD · as of December 2026.`],
    [`명지중학교(교직원 74명 · 교실 칠판 포함)의 실제 청구입니다. 달러로 결제하고, 2026년 12월 기준입니다.`, `What Myongji Middle School (74 staff, plus classroom boards) is actually billed. Billed in USD, as of December 2026.`],
    [`웹 서버 · Vercel`, `Hosting · Vercel`],
    [`월 $20`, `$20 / mo`],
    [`+ 쓴 만큼`, `+ usage`],
    [`11월 청구 <b>약 $41</b> — 화면이 서버를 덜 부르게 고친 12월은 13일까지 <b>약 $10</b>`, `<b>About $41</b> billed in November — <b>about $10</b> for Dec 1–13, after we made screens call the server less`],
    [`처음엔 무료 요금제`, `Started on the free plan`],
    [`칠판이 붙으며 유료로`, `Paid once boards joined`],
    [`데이터베이스 · Supabase`, `Database · Supabase`],
    [`월 $25`, `$25 / mo`],
    [`부터`, `and up`],
    [`데이터베이스·로그인·파일 저장·자동 백업이 <b>요금제 하나</b>에 들어 있습니다`, `Database, sign-in, file storage and automatic backups all come in <b>one plan</b>`],
    [`요금제 기본료 기준`, `Plan base fee`],
    [`체험판은 무료 요금제`, `The demo runs on the free plan`],
    [`약 $0.08`, `about $0.08`],
    [`질문 1번 · 쓴 만큼`, `per question`],
    [`운영 기록으로 잰 평균 — 질문 100번에 <b>약 $8</b>, 10월에 충전한 <b>$500이면 약 6,500번</b>`, `Averaged from server logs — <b>about $8</b> per 100 questions; the <b>$500</b> loaded in October covers <b>about 6,500</b>`],
    [`하루 60개 한도`, `Up to 60 a day`],
    [`<b>AI 값은 어떻게 쟀나</b> — 12월 운영 서버 기록 하루치의 토큰 수에 공식 단가를 곱한 평균이라 대략의 값입니다. 질문 값의 대부분은 AI가 질문마다 함께 읽는 <b>학교 안내와 도구 목록</b>이어서, 몇 분 안에 이어지는 질문은 캐시 덕분에 절반쯤(약 $0.05)이고 오래 쉬었다 묻는 질문은 약 $0.11입니다. 깊게 생각하기(더 큰 모델)는 그보다 비쌉니다.`, `<b>How the AI figure was measured</b> — token counts from one day of December server logs, multiplied by the official prices and averaged, so treat it as approximate. Most of each question's cost is the <b>school guide and tool list</b> the AI reads with every question, so a question asked within a few minutes of another costs about half (about $0.05) thanks to caching, and one asked after a long pause about $0.11. “Think deeply” (a larger model) costs more.`],
    [`깊게 생각하기 5번`, `Think deeply ×5`],
    [`매일 일은 가벼운 모델`, `Lighter model for daily jobs`],
    [`주소(vercel.app)`, `Address (vercel.app)`],
    [`구글 캘린더·드라이브 연결`, `Google Calendar and Drive links`],
    [`나이스 급식 정보`, `School meal data (NEIS)`],
    [`휴대폰 앱 설치(장터 없이)`, `Phone install (no app store)`],
    [`<b>돈이 들지 않는 것</b> — `, `<b>No charge</b> — `],
    [`따로 드는 것 — 맥용 설치 프로그램을 서명해 내려면 Apple 개발자 등록 연회비, 그리고 만들고 고치는 사람의 코딩 에이전트 구독.`, `Separate costs — the yearly Apple Developer membership if you ship a signed Mac installer, and the coding-agent subscription of whoever builds and maintains it.`],
    [`가장 자주 받는 질문이 <b>“그래서 한 달에 얼마 드나요?”</b>입니다. 우리 학교(교직원 74명, 교실 칠판 포함)의 실제 청구를 그대로 보여 드립니다. 돈이 나가는 곳은 세 군데입니다. ① <b>웹 서버(Vercel)</b> — 기본 월 $20에 쓴 만큼 더 냅니다. 처음에는 무료 요금제로 시작했고, 10월 초 교실 칠판이 서버를 자주 부르면서 무료 한도를 넘겨 유료로 올렸습니다. 11월 청구가 약 $41(기본 $20 + 초과 약 $21, 체험판과 이 소개 사이트 포함)이어서, 12월 1일에 <b>화면이 서버를 부르는 횟수</b>를 줄였습니다 — 메뉴 미리 받기는 마우스를 올릴 때만, 손대지 않는 화면은 쉬게. 12월은 13일까지 약 $10입니다. 비용은 사람 수보다 <b>켜 둔 화면이 서버를 얼마나 자주 부르는지</b>에 달려 있었습니다. ② <b>데이터베이스(Supabase)</b> — 유료 요금제 기본료가 월 $25이고, 데이터베이스·로그인·파일 저장·자동 백업이 들어 있습니다. 체험판의 데이터베이스는 무료 요금제로 돌리고 있습니다. ③ <b>AI(Claude API)</b> — 쓴 만큼 냅니다. 12월 운영 서버 기록으로 재 보니 <b>질문 1번에 평균 약 $0.08</b>, 우리 돈 100원 남짓이었습니다. 질문 100번에 약 $8이고, 10월에 한 번 충전한 $500이면 약 6,500번입니다. 값의 대부분은 AI가 질문마다 함께 읽는 학교 안내와 도구 목록이라, 몇 분 안에 이어지는 질문은 캐시 덕분에 오래 쉬었다 묻는 질문의 절반쯤입니다. 깊게 생각하기는 더 큰 모델이라 그보다 비싸서 선생님마다 하루 5번, 질문은 하루 60개로 한도를 두었고, 매일 도는 요약·알림은 가벼운 모델로 돌립니다. 주소(vercel.app), 구글 캘린더·드라이브 연결, 나이스 급식 정보, 푸시 알림에는 돈이 들지 않고 앱 장터 등록비도 없습니다. 따로 드는 것은 두 가지입니다 — 맥용 설치 프로그램을 서명해 내려면 Apple 개발자 등록 연회비가 있고, 만들고 고치는 사람이 쓰는 코딩 에이전트 구독이 있습니다. 금액은 2026년 12월 기준이고 달러로 결제합니다.`,
     `The question we hear most is <b>“So how much is it a month?”</b> Here are our school's actual bills (74 staff, plus classroom boards). Money goes to three places. ① <b>Hosting (Vercel)</b> — a $20 monthly base plus usage. We started on the free plan and moved to paid in early October, when classroom boards calling the server pushed us past the free limits. November came to about $41 ($20 base plus about $21 over, including the demo and this intro site), so on December 1 we cut <b>how often screens call the server</b> — menus prefetch only on hover, and idle screens rest. December 1–13 is about $10. Cost turned out to depend less on headcount than on <b>how often open screens call the server</b>. ② <b>Database (Supabase)</b> — the paid plan's base fee is $25 a month and covers the database, sign-in, file storage and automatic backups. The demo's database runs on the free plan. ③ <b>AI (Claude API)</b> — pay as you go. Measured from December server logs, <b>one question costs about $0.08 on average</b>, a little over 100 won. That is about $8 per 100 questions, and the $500 we loaded once in October covers about 6,500. Most of that is the school guide and tool list the AI reads with every question, so a question asked within a few minutes of another costs about half as much as one asked after a long pause, thanks to caching. “Think deeply” uses a larger model and costs more, so it is limited to five a day per teacher and questions to 60 a day, and the daily summaries and notifications run on a lighter model. The address (vercel.app), Google Calendar and Drive connections, national school-meal data and push notifications cost nothing, and there is no app-store fee. Two things are separate: the yearly Apple Developer membership if you ship a signed Mac installer, and the coding-agent subscription of whoever builds and maintains the app. Figures are as of December 2026 and billed in US dollars.`]
  ]);

  // 부분 시작 장면의 큰 두 줄 — 같은 한국어 낱말(「한눈에」, 「우리 학교에서도」)이 칩과 겹쳐 부분마다 따로 둔다
  var LINES = {
    1: [`No menus needed —`, `<em>just say it</em>`],
    2: [`Open it:`, `<em>today at a glance</em>`],
    3: [`Read it? Done it?`, `<em>At a glance</em>`],
    4: [`From the timetable`, `<em>to the board</em>`],
    5: [`Only at`, `<em>a school</em>`],
    6: [`To do this`, `<em>at your school</em>`],
    7: [`Tomorrow,`, `<em>just ask</em>`]
  };

  // ── 바꾸는 장치 ──
  var EXACT = Object.create(null), SUB = [];
  PAIRS.forEach(function (p) {
    EXACT[p[0]] = p[1];
    if (p[0].length >= 6) SUB.push(p);
  });
  SUB.sort(function (a, b) { return b[0].length - a[0].length; });

  function trs(s) {
    if (!HANGUL.test(s) && s.indexOf("qr-visit.svg") < 0) return s;
    if (s in EXACT) return EXACT[s];
    for (var i = 0; i < SUB.length; i++) {
      if (s.indexOf(SUB[i][0]) >= 0) s = s.split(SUB[i][0]).join(SUB[i][1]);
    }
    return s;
  }
  function quotes(s) { return s.replace(/「/g, "“").replace(/」/g, "”"); }
  // 객체·배열을 제자리에서 바꾼다(함수·DOM은 건너뜀). 문자열 하나면 바꾼 문자열을 돌려준다.
  function walk(x, fin, seen) {
    if (typeof x === "string") { x = trs(x); return fin ? quotes(x) : x; }
    if (!x || typeof x !== "object" || x.nodeType || seen.has(x)) return x;
    seen.add(x);
    if (!Array.isArray(x) && Array.isArray(x.lines) && LINES[x.part]) x.lines = LINES[x.part].slice();
    Object.keys(x).forEach(function (k) {
      var v = x[k];
      if (typeof v === "string" || (v && typeof v === "object")) x[k] = walk(v, fin, seen);
    });
    return x;
  }

  // 영어에서 길어지는 글을 장면 안에 맞춘다
  var css = document.createElement("style");
  css.textContent = `
  html[lang="en"] .hb .sat q{quotes:"“" "”"}
  html[lang="en"] .stt h3{font-size:32px}
  html[lang="en"] .stt p{font-size:23px;line-height:1.42}
  html[lang="en"] .need h3{font-size:36px}
  html[lang="en"] .need p{font-size:23px}
  html[lang="en"] .pr h3{font-size:36px}
  html[lang="en"] .pr li{font-size:23px}
  html[lang="en"] .op-title{font-size:112px}
  html[lang="en"] .wh .c{min-height:0}
  html[lang="en"] .wh h3{font-size:40px}
  html[lang="en"] .wh p{font-size:26px;line-height:1.5}
  html[lang="en"] .steps.bt li{font-size:26px}
  html[lang="en"] .ls q{font-size:28px}
  html[lang="en"] .ten .s{font-size:22px;line-height:1.32}
  html[lang="en"] .ten .c{font-size:17px}
  html[lang="en"] .ar5 p{font-size:22px;line-height:1.5}
  html[lang="en"] .ar5 h3{font-size:30px}
  html[lang="en"] .dy .st b{font-size:24px}
  html[lang="en"] .dy .st span{font-size:17px;line-height:1.4}
  html[lang="en"] .nb .v{font-size:100px}
  html[lang="en"] .nb .v small{font-size:30px}
  `;
  document.head.appendChild(css);

  window.SCENES_EN = {
    tr: function (x) { return walk(x, false, new Set()); },
    finish: function (all) {
      var seen = new Set();
      (all || []).forEach(function (d) { walk(d, true, seen); });
      if (window.DECK && window.DECK.PARTS) walk(window.DECK.PARTS, true, seen);
    }
  };
})();
