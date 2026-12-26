window.BLOG_DATA = {
  I18N: {
    ko: {
      brand: "공학과 개발 사이",
      brandShort: "공학과 개발 사이",
      navPhysical: "Physical AI",
      navAgents: "Agentic Systems",
      navGraph: "Graph",
      navAbout: "About",
      live: "Taewoo Kang · Robotics Software Engineer",
      title: "공학과 개발 사이",
      subtitle: "피지컬 AI와 에이전틱 시스템의 공개 연구를 읽고, 직접 돌려보며 검증하는 엔지니어의 기록",
      lede: "사람이 원치 않는 일에 빼앗기는 주의와 에너지를, 더 가치 있는 일에 쓸 수 있게 만드는 기술을 만듭니다.",
      description: "사람이 원치 않는 일에 빼앗기는 주의와 에너지를, 더 가치 있는 일에 쓸 수 있게 만드는 기술을 만듭니다.",
      ctaBrowse: "기록 둘러보기",
      ctaGraph: "지식 그래프 열기",
      expand: "전체 화면 확장",
      graphHint: "노드를 끌어 옮기고, 글을 눌러 기록을 엽니다",
      openNote: "기록 열기",
      notesTitle: "기록",
      notesLead: "첫 기록을 준비 중입니다.",
      emptyNotes: "첫 기록을 준비 중입니다.",
      emptySearch: "일치하는 기록이 없습니다.",
      disclaimer: "이 블로그의 모든 글은 개인적인 학습과 경험의 기록이며, 소속 회사의 공식 입장과 무관합니다.",
      graphTitle: "지식 그래프",
      close: "닫기",
      planned: "예정",
      search: "글, 그래프, 테마 검색…"
    },
    en: {
      brand: "Between Engineering & Development",
      brandShort: "Engineering & Dev",
      navPhysical: "Physical AI",
      navAgents: "Agentic Systems",
      navGraph: "Graph",
      navAbout: "About",
      live: "Taewoo Kang · Robotics Software Engineer",
      title: "Between Engineering & Development",
      subtitle: "An engineer's notes on reading public research in Physical AI and Agentic Systems, then running and verifying it firsthand",
      lede: "I build technology that returns the attention and energy spent on unwanted work to more valuable work.",
      description: "I build technology that returns the attention and energy spent on unwanted work to more valuable work.",
      ctaBrowse: "Browse notes",
      ctaGraph: "Open knowledge graph",
      expand: "Expand fullscreen",
      graphHint: "Drag nodes, then open a note",
      openNote: "Open note",
      notesTitle: "Notes",
      notesLead: "First notes coming soon.",
      emptyNotes: "First notes coming soon.",
      emptySearch: "No matching notes.",
      disclaimer: "Every post on this blog is a personal record of learning and experience, and does not represent the official views of my employer.",
      graphTitle: "Knowledge graph",
      close: "Close",
      planned: "Planned",
      search: "Search notes, graph, theme…"
    }
  },
  POSTS: [],
  CONCEPTS: {
    physical: { ko: "Physical AI", en: "Physical AI", shortKo: "Physical AI", shortEn: "Physical AI", kind: "concept" },
    agents: { ko: "Agentic Systems", en: "Agentic Systems", shortKo: "Agentic Systems", shortEn: "Agentic Systems", kind: "concept" },
    verify: { ko: "System & Verification", en: "System & Verification", shortKo: "Verification", shortEn: "Verification", kind: "concept" },
    rl: { ko: "RL", en: "RL", shortKo: "RL", shortEn: "RL", kind: "bg" },
    sim: { ko: "Sim-to-Real", en: "Sim-to-Real", shortKo: "Sim-to-Real", shortEn: "Sim-to-Real", kind: "bg" },
    sys: { ko: "Systems", en: "Systems", shortKo: "Systems", shortEn: "Systems", kind: "bg" },
    ros: { ko: "Robot OS", en: "Robot OS", shortKo: "Robot OS", shortEn: "Robot OS", kind: "bg" },
    tool: { ko: "Tool Use", en: "Tool Use", shortKo: "Tool Use", shortEn: "Tool Use", kind: "bg" },
    always: { ko: "Always-on", en: "Always-on", shortKo: "Always-on", shortEn: "Always-on", kind: "bg" }
  },
  SHORT: {},
  EDGES: [
    ["physical","agents"],["physical","verify"],["agents","verify"],
    ["physical","rl"],["physical","sim"],["physical","ros"],
    ["verify","sys"],["agents","tool"],["agents","always"],
    ["rl","sim"],["ros","sys"],["tool","always"]
  ],
  FORMULA_TIPS: {
    ko: {
      pi: "최적 정책. 상태 s에서 가장 나은 행동을 고르는 규칙입니다.",
      gamma: "할인율. 미래 보상을 현재 가치로 얼마나 남길지 정합니다.",
      v: "다음 상태의 최적 가치. 한 걸음 뒤의 기댓값을 요약합니다."
    },
    en: {
      pi: "Optimal policy. The rule that picks the best action in state s.",
      gamma: "Discount. How much future reward still counts now.",
      v: "Optimal value of the next state. The expected return one step ahead."
    }
  }
};
