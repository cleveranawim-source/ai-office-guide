/* 체험판 미션 — 소개 발표 순서대로. 체험 안내(visit.html)가 그리고, 진행자 꾸러미(host.html)·소개 발표(intro-scenes.js의 장면 표시)가 함께 읽는다.
 * 모두 체험판(mjms-demo)에서 실제로 눌러 확인한 흐름만 싣는다(2026-10-23). {pair}는 짝꿍 이름, 모르면 「짝꿍」.
 * scenes: 이 미션과 이어지는 소개 발표 장면 id. ai: 이 미션이 쓰는 AI 질문 수(한 분에 하루 10번). */
window.MISSIONS = [
  {
    n: 1, part: "AI와 일하기", title: "AI에게 묻기", min: 1, ai: 1, scenes: ["s-ai", "map"],
    steps: [
      '아래 탭 가운데 <span class="k">AI</span>',
      '아래 글 칸에 <span class="say">오늘 내 수업 알려 줘</span> → 오른쪽 파란 <span class="k">↑</span>(보내기)'
    ],
    see: "시간표를 읽고 교시·반·교실로 답합니다. 「이번 주 학사일정 알려 줘」, 「오늘 급식 뭐야?」도 같은 방법입니다."
  },
  {
    n: 2, part: "매일 여는 화면", title: "홈과 빼꼼 둘러보기", min: 2, ai: 0, scenes: ["s-home", "s-today"],
    steps: [
      '<span class="k">홈</span>: 위쪽 <span class="q">빼꼼</span>과 수업·일정 칸, <span class="q">오늘 시간표</span>, 급식, 다가오는 일정',
      '홈 위쪽 <span class="k">빼꼼</span>: 이번 주 날짜를 눌러 공지·특별 일정·바뀐 수업'
    ],
    see: "빼꼼의 바뀐 수업은 선생님 이름 없이 과목만 보입니다 — 사유는 그 선생님 본인에게만."
  },
  {
    n: 3, part: "함께 일하기", title: "짝꿍과 넵 주고받기", min: 3, ai: 0, pair: true, scenes: ["s-nep"],
    steps: [
      '<span class="k">넵</span> → <span class="q">조직도</span>에서 <b>{pair}</b> 선생님 이름(돋보기로 찾아도 됩니다) → 그분과의 방',
      '아래 칸에 한두 줄 → 왼쪽 <span class="k">+</span> → <span class="q">넵 받기</span> → <span class="k">보내기</span>',
      '받은 분: <span class="k">넵</span> → <span class="q">받은</span> → 보낸 분 줄 → 카드의 <span class="k">넵</span>',
      '보낸 분: 그분과의 방, 내 말풍선 아래 <span class="q">넵함 ✓</span>(누르기 전엔 「안 읽음」)'
    ],
    see: "누가 읽고 눌렀는지 보낸 사람이 바로 압니다. 글 속 날짜는 AI가 찾아 「넵 속 일정」으로 보낸 분·받은 분 일정에만 넣습니다. 받은 탭에 종 그림 「띵동」 방이 있으면 학교 자동 안내(당번·보강 모집)입니다."
  },
  {
    n: 4, part: "AI와 일하기", title: "AI가 넵 초안을", min: 2, ai: 1, pair: true, scenes: ["s-cards", "airules"],
    steps: [
      '<span class="k">AI</span>에 <span class="say">{pair} 선생님께 내일 회의 자료 미리 봐 달라고 넵 보내 줘</span>',
      '<span class="q">넵 초안</span> 카드: 종류·제목·본문·받는 분을 보고, 고칠 곳은 고쳐서 <span class="k">넵 보내기</span>'
    ],
    see: "AI는 초안까지만 만들고 보내지 않습니다. 보내기는 늘 선생님이 누릅니다."
  },
  {
    n: 5, part: "수업", title: "수업 교체안 받기", min: 2, ai: 1, scenes: ["s-swap"],
    steps: [
      '<span class="k">AI</span>에 <span class="say">다음 주 목요일 4~7교시 출장, 교체해 줘</span> (요일·교시는 바꿔도 됩니다)',
      '<span class="q">수업 교체안</span> 카드: 반영한 학사일정, <span class="q">1안 · 추천</span>, 상대 선생님과 갚는 날짜',
      '<span class="k">계산하기에서 자세히</span>로 다른 안도 비교'
    ],
    see: "학사일정(행사·쉬는 날)과 이미 잡힌 교체를 반영해 계산합니다. 체험판에서는 「이 안으로 상대 선생님께 요청」을 눌러 봐도 됩니다."
  },
  {
    n: 6, part: "수업", title: "교실 칠판에 띄우기", min: 3, ai: 0, laptop: true, scenes: ["s-board", "s-tv"],
    steps: [
      '노트북·태블릿: 체험판 맨 위 띠 <span class="k">교실 칠판 띄우기</span> → 교실을 눌러 새 창 → 칠판의 <span class="k">시작</span>',
      '휴대폰: <span class="k">더보기</span> → <span class="k">전자칠판 알림</span> → <span class="q">안내</span>에 한 줄',
      '어디에: 담임이면 <span class="q">내 반</span>, 아니면 <span class="k">직접 고르기</span>로 띄운 교실 → <span class="k">…에 띄우기</span>'
    ],
    see: "몇 초 안에 칠판에 뜹니다. AI로도: 「지금 우리 반 칠판에 5분 뒤 강당으로 모이라고 띄워 줘」. 「긴급」·「전교실」은 다른 분이 띄운 칠판에도 뜨니 체험은 안내·쪽지로."
  },
  {
    n: 7, part: "수업", title: "진도 한 줄 적기", min: 1, ai: 0, scenes: ["s-progress"],
    steps: [
      '<span class="k">홈</span> <span class="q">오늘 시간표</span> 머리 오른쪽 <span class="k">진도</span>',
      '오늘 수업 칸에 한 줄(예: 3단원 2차시 토의) → 아래 <span class="k">모두 저장</span>'
    ],
    see: "오늘 실제로 하는 수업마다 칸이 하나 — 교체로 바뀐 수업도 반영됩니다. 아래 「학급별 보기」에서 반마다 기록."
  },
  {
    n: 8, part: "학교 생활", title: "분실물 함에 넣기", min: 2, ai: 0, photo: true, scenes: ["s-lost"],
    steps: [
      '<span class="k">더보기</span> → <span class="k">분실물 함</span> → <span class="k">분실물 넣기</span>',
      '주변 물건(필통·텀블러) 사진 한 장 → 종류·발견 장소·보관 장소 → <span class="k">함에 넣기</span>',
      '함에 뜬 사진을 누르면 상세, 함 아래 안내 글의 <span class="k">학생용 보기</span>로 학생 화면'
    ],
    see: "함을 보는 채로 폰을 흔들면 날짜순 → 종류별로 정리됩니다(아이폰은 처음 한 번 「기울여서 움직이기」). 학생은 사진·장소만 봅니다(특징 칸은 주인 확인용이라 안 보임). 사진에는 사람 얼굴·이름이 나오지 않게 물건만 찍어 주세요."
  }
];
window.MISSIONS_MORE = [
  {
    title: "회의 서명부", pair: true, ai: 1, scenes: ["s-sign"],
    steps: [
      '<span class="k">AI</span>에 <span class="say">다음 주 수요일 15:30 협의회 서명부 만들어 줘. {pair} 선생님도 넣어 줘</span>',
      '카드에 장소를 적고 <span class="k">서명부 만들고 알림 보내기</span>',
      '짝꿍: <span class="k">더보기</span> → <span class="k">전자서명</span> → <span class="q">서명할 것</span> → <span class="k">서명하기</span>(손가락으로)'
    ]
  },
  {
    title: "가정통신문 초안", ai: 1, scenes: [],
    steps: [
      '<span class="k">AI</span>에 <span class="say">다음 달 학부모 공개수업 가정통신문 초안 써 줘</span>',
      '카드에서 본문을 고친 뒤 <span class="k">번호 받고 문서 만들기</span> → 한글 파일'
    ]
  },
  {
    title: "약속 정하기", pair: true, ai: 0, scenes: ["nep-new"],
    steps: [
      '<span class="k">넵</span> → 조직도에서 {pair} 선생님 → 글 칸 왼쪽 <span class="k">+</span> → <span class="k">약속 정하기</span>',
      '후보 날짜 두세 개 → <span class="k">넣기</span> → 제목 한 줄 쓰고 보내기',
      '짝꿍: 되는 날을 모두 고르고 <span class="k">보내기</span> → 보낸 분: <span class="k">보낸</span> 탭의 그 넵에서 <span class="k">이 날로 정하기</span>'
    ],
    see: "정하면 받은 분 모두에게 알리고 각자 일정에 올라갑니다. 11월에 더해진 기능입니다."
  },
  {
    title: "지각·조퇴·외출", ai: 0, scenes: ["s-pass"],
    steps: [
      '담임 선생님으로 들어왔다면 <span class="k">더보기</span> → <span class="k">지각·조퇴·외출</span>',
      '번호·이름(지어낸 이름으로)·<b>조퇴</b>나 <b>외출</b>·시각 → <span class="k">적기</span> → <span class="k">확인증 QR</span>',
      '맨 위 띠 <span class="k">교실 칠판 띄우기</span> → <span class="k">수위실 명단 열기</span> → <span class="k">나감</span>'
    ],
    see: "로그인 없이 열리는 수위실 명단·확인증에는 이름이 「홍*동」처럼 가려지고 사유는 없습니다. 실제 학생 이름은 적지 마세요."
  },
  {
    title: "생기부 점검", ai: 0, scenes: ["s-check"],
    steps: [
      '<span class="k">더보기</span> → <span class="k">생기부 점검</span> → <span class="k">적기</span>',
      '<b>2차</b> · 학년·반·번호 · 영역 · 원래 글과 고칠 내용 → <span class="k">요청 저장</span> → <span class="k">맞아요, 저장</span>',
      '<span class="q">내가 적은 요청</span>에서 확인 → <span class="k">점검표</span> → <span class="k">한글 파일 받기</span>'
    ],
    see: "학생 이름을 적는 칸이 없습니다 — 학년·반·번호로만. 글도 지어낸 것으로 적어 주세요. 12월에 더해진 기능입니다."
  }
];

/* English — 체험판 화면은 한국어라 누를 단추는 한국어 그대로(lang="ko") 두고 뜻을 괄호에.
 * 따라 말할 문장은 영어와 한국어 원문 둘 다(누르면 복사). {pairko}는 한국어 문장 속 짝꿍 이름(모르면 「짝꿍」). */
if (window.LANG === "en") {
  (function () {
    function k(ko, en) { return '<span class="k" lang="ko">' + ko + "</span>" + (en ? " (" + en + ")" : ""); }
    function q(ko, en) { return '<span class="q" lang="ko">' + ko + "</span>" + (en ? " (" + en + ")" : ""); }
    function say(en, ko) { return '<span class="say">' + en + '</span> or <span class="say" lang="ko">' + ko + "</span>"; }
    var AI = '<span class="k">AI</span>';
    window.MISSIONS = [
      {
        n: 1, part: "Working with AI", title: "Ask the AI", min: 1, ai: 1, scenes: ["s-ai", "map"],
        steps: [
          "The center of the bottom tab bar: " + AI,
          "In the text box at the bottom, type " + say("Tell me my classes today", "오늘 내 수업 알려 줘") + ' → the blue <span class="k">↑</span> (send) on the right'
        ],
        see: "It reads your timetable and answers with periods, classes and rooms. “What's on the school calendar this week?” and “What's for lunch today?” work the same way."
      },
      {
        n: 2, part: "Everyday screens", title: "Look around Home and Peek", min: 2, ai: 0, scenes: ["s-home", "s-today"],
        steps: [
          k("홈", "Home") + ": at the top, " + q("빼꼼", "Peek") + " and the class and schedule tiles, then " + q("오늘 시간표", "today's timetable") + ", lunch and upcoming events",
          k("빼꼼", "Peek") + " at the top of Home: tap a day this week for notices, special events and changed classes"
        ],
        see: "Changed classes in Peek show only the subject, never the teacher's name — the reason is shown only to that teacher."
      },
      {
        n: 3, part: "Working together", title: "Send a Nep to your partner", min: 3, ai: 0, pair: true, scenes: ["s-nep"],
        steps: [
          k("넵", "Nep") + " → in " + q("조직도", "org chart") + " tap <b>{pair}</b> (or search with the magnifier) → your chat with them",
          'Type a line or two → <span class="k">+</span> on the left → ' + q("넵 받기", "ask for a Nep") + " → " + k("보내기", "Send"),
          "Receiver: " + k("넵", "Nep") + " → " + q("받은", "Inbox") + " → the sender's row → " + k("넵") + " on the card",
          "Sender: in that chat, under your bubble, " + q("넵함 ✓", "Nep'd") + " (before they tap it says “안 읽음”, unread)"
        ],
        see: "The sender sees right away who read it and tapped. Dates in the message are picked up by the AI and added as “Nep events” to the sender's and receivers' schedules only. A bell-icon room called “띵동” (Ding-dong) in the inbox is the school's automatic notices (duty rosters, calls for cover teachers)."
      },
      {
        n: 4, part: "Working with AI", title: "Let the AI draft a Nep", min: 2, ai: 1, pair: true, scenes: ["s-cards", "airules"],
        steps: [
          "Tell the " + AI + ": " + say("Send {pair} a Nep asking them to look over tomorrow's meeting materials", "{pairko} 선생님께 내일 회의 자료 미리 봐 달라고 넵 보내 줘"),
          q("넵 초안", "Nep draft") + " card: check the type, title, text and recipients, fix anything, then " + k("넵 보내기", "Send Nep")
        ],
        see: "The AI only drafts — it never sends. Sending is always the teacher's tap."
      },
      {
        n: 5, part: "Teaching", title: "Get a class-swap plan", min: 2, ai: 1, scenes: ["s-swap"],
        steps: [
          "Tell the " + AI + ": " + say("I'm away on a business trip next Thursday, periods 4–7 — swap my classes", "다음 주 목요일 4~7교시 출장, 교체해 줘") + " (change the day and periods as you like)",
          q("수업 교체안", "class-swap plan") + " card: the school-calendar events it took into account, " + q("1안 · 추천", "option 1 · recommended") + ", the other teacher and the pay-back date",
          k("계산하기에서 자세히", "details in the calculator") + " to compare the other options"
        ],
        see: "It calculates with the school calendar (events, days off) and swaps already booked. In the demo you can also tap “이 안으로 상대 선생님께 요청” (request this plan from the other teacher)."
      },
      {
        n: 6, part: "Teaching", title: "Show it on a classroom board", min: 3, ai: 0, laptop: true, scenes: ["s-board", "s-tv"],
        steps: [
          "Laptop or tablet: in the demo's top strip, " + k("교실 칠판 띄우기", "open a classroom board") + " → tap a room to open a new window → " + k("시작", "Start") + " on the board",
          "Phone: " + k("더보기", "More") + " → " + k("전자칠판 알림", "board notices") + " → type a line under " + q("안내", "notice"),
          "Where: homeroom teachers get " + q("내 반", "my class") + "; otherwise " + k("직접 고르기", "choose") + " the room you opened → " + k("…에 띄우기", "show on …")
        ],
        see: "It appears on the board within seconds. You can also ask the AI: “Put a notice on my class board: meet in the auditorium in 5 minutes.” “긴급” (urgent) and “전교실” (all rooms) also appear on boards other people opened, so please try notices and memos only."
      },
      {
        n: 7, part: "Teaching", title: "Log one line of progress", min: 1, ai: 0, scenes: ["s-progress"],
        steps: [
          k("홈", "Home") + " → " + k("진도", "Progress") + " at the right of the " + q("오늘 시간표", "today's timetable") + " header",
          "One line in today's class box (e.g. Unit 3, lesson 2, discussion) → " + k("모두 저장", "Save all") + " at the bottom"
        ],
        see: "There is one box for each class you actually teach today — swapped classes included. “학급별 보기” (by class) at the bottom shows the record for each class."
      },
      {
        n: 8, part: "School life", title: "Add an item to the lost & found box", min: 2, ai: 0, photo: true, scenes: ["s-lost"],
        steps: [
          k("더보기", "More") + " → " + k("분실물 함", "Lost &amp; found") + " → " + k("분실물 넣기", "Add item"),
          "One photo of something nearby (a pencil case, a tumbler) → type, where found, where kept → " + k("함에 넣기", "Put in the box"),
          "Tap a photo in the box for details; " + k("학생용 보기", "student view") + " in the note under the box shows what students see"
        ],
        see: "Shake the phone while looking at the box to sort by date, then by type (on iPhone, allow motion access the first time). Students see only photos and places — the description field is for checking the owner, so it's hidden. Please photograph only the object: no faces or names."
      }
    ];
    window.MISSIONS_MORE = [
      {
        title: "Meeting sign-in sheet", pair: true, ai: 1, scenes: ["s-sign"],
        steps: [
          "Tell the " + AI + ": " + say("Make a sign-in sheet for a meeting next Wednesday at 15:30, and include {pair}", "다음 주 수요일 15:30 협의회 서명부 만들어 줘. {pairko} 선생님도 넣어 줘"),
          "Enter the place on the card → " + k("서명부 만들고 알림 보내기", "create the sheet and notify"),
          "Partner: " + k("더보기", "More") + " → " + k("전자서명", "e-signature") + " → " + q("서명할 것", "to sign") + " → " + k("서명하기", "Sign") + " with a finger"
        ]
      },
      {
        title: "Letter-home draft", ai: 1, scenes: [],
        steps: [
          "Tell the " + AI + ": " + say("Draft a letter home about next month's open classes for parents", "다음 달 학부모 공개수업 가정통신문 초안 써 줘"),
          "Edit the text on the card → " + k("번호 받고 문서 만들기", "get a number and make the document") + " → a Hangul (HWP) file"
        ]
      },
      {
        title: "Pick a time", pair: true, ai: 0, scenes: ["nep-new"],
        steps: [
          k("넵", "Nep") + " → {pair} in the org chart → the " + k("+") + " left of the text box → " + k("약속 정하기", "pick a time"),
          "Add two or three candidate dates → " + k("넣기", "insert") + " → write a one-line title and send",
          "Partner: tick every date that works → " + k("보내기", "send") + ". Sender: open that Nep in the " + k("보낸", "Sent") + " tab → " + k("이 날로 정하기", "settle on this date")
        ],
        see: "Settling it notifies everyone and puts it on each person's calendar. Added in November."
      },
      {
        title: "Late · early leave · outing", ai: 0, scenes: ["s-pass"],
        steps: [
          "If you logged in as a homeroom teacher: " + k("더보기", "More") + " → " + k("지각·조퇴·외출", "late · early leave · outing"),
          "Number, a made-up name, " + k("조퇴", "early leave") + " or " + k("외출", "outing") + ", time → " + k("적기", "record") + " → " + k("확인증 QR", "QR pass"),
          "Top strip " + k("교실 칠판 띄우기", "open a classroom board") + " → " + k("수위실 명단 열기", "open the gate list") + " → " + k("나감", "Left")
        ],
        see: "On the gate list and the pass, which open without a login, names are masked (like 홍*동) and the reason never appears. Please don't enter real student names."
      },
      {
        title: "Record check", ai: 0, scenes: ["s-check"],
        steps: [
          k("더보기", "More") + " → " + k("생기부 점검", "Record check") + " → " + k("적기", "write"),
          "<b>Round 2</b> · grade, class, number · area · the original text and the fix → " + k("요청 저장", "save request") + " → " + k("맞아요, 저장", "yes, save"),
          "Check it under " + q("내가 적은 요청", "requests I wrote") + " → " + k("점검표", "check sheets") + " → " + k("한글 파일 받기", "download Hangul file")
        ],
        see: "There is no field for a student's name — grade, class and number only. Please make up the text too. Added in December."
      }
    ];
  })();
}
