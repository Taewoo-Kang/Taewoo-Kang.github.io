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
      notesLead: "예정된 다섯 편의 기록을, 시스템과 검증의 결로 모아 두었습니다.",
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
      notesLead: "Five planned notes, gathered around systems and verification.",
      disclaimer: "Every post on this blog is a personal record of learning and experience, and does not represent the official views of my employer.",
      graphTitle: "Knowledge graph",
      close: "Close",
      planned: "Planned",
      search: "Search notes, graph, theme…"
    }
  },
  POSTS: [
    {
      id: "corl-late", area: "a", cat: "physical",
      ko: { title: "늦은 CoRL 2026 후기", excerpt: "학회에서 본 매니퓰레이션 흐름을, 궤적과 관절의 언어로 다시 적어 둡니다.", body: "이 글은 공개 예정인 개인 기록입니다. CoRL 2026에서 본 로봇 매니퓰레이션의 흐름을, 데모 영상이 아니라 궤적·접촉·실패 회복의 관점으로 정리합니다. 회사 내부 시스템이나 미공개 자료는 다루지 않습니다." },
      en: { title: "Late CoRL 2026 notes", excerpt: "A personal recap of manipulation work, written as trajectories and joints.", body: "This note is planned. It will recast CoRL 2026 manipulation work as trajectories, contact, and recovery from failure. No internal company material is included." },
      tags: { ko: ["매니퓰레이션", "궤적", "Physical AI"], en: ["Manipulation", "Trajectory", "Physical AI"] },
      links: ["corl-workshop", "trust-6w", "physical"]
    },
    {
      id: "corl-workshop", area: "b", cat: "physical",
      ko: { title: "CoRL 에이전틱 로보틱스 워크샵 정리", excerpt: "계획, 실행, 검증이 한 궤도 위에서 어떻게 맞물리는지 정리합니다.", body: "이 글은 공개 예정인 개인 기록입니다. 에이전틱 로보틱스 워크샵에서 반복해서 나온 질문은 하나였습니다. 계획이 실행되고, 실행이 검증으로 돌아오는 고리를 어떻게 닫을 것인가." },
      en: { title: "CoRL agentic robotics workshop notes", excerpt: "How plan, execute, and verify close on one orbit.", body: "This note is planned. The workshop kept returning to one question: how a plan becomes execution, and how execution returns as verification." },
      tags: { ko: ["계획", "실행", "검증"], en: ["Plan", "Execute", "Verify"] },
      links: ["corl-late", "trust-6w", "agents"]
    },
    {
      id: "trust-6w", area: "feat", cat: "physical", featured: true,
      ko: { title: "6주 신뢰·실행 층 실험 기록", excerpt: "공개 정책 위에 신뢰 신호와 정지 판단을 얹는 개인 실험의 기록입니다.", body: "이 글은 공개 예정인 개인 기록입니다. 공개된 정책 하나를 고정하고, 추론 지연·위험 시 정지·이상 신호를 실행 층에서 다루는 6주 실험을 남깁니다. 학습 규모를 키우기보다, 믿고 쓸 수 있는 실행 경계를 확인하는 쪽에 가깝습니다." },
      en: { title: "Six-week trust and execution layer log", excerpt: "A personal experiment that places trust signals and stop decisions on a public policy.", body: "This note is planned. One public policy stays fixed while latency, safe stop, and anomaly signals are handled in an execution layer over six weeks." },
      tags: { ko: ["신뢰 신호", "실행 층", "검증"], en: ["Trust signal", "Execution", "Verification"] },
      links: ["corl-workshop", "always-on", "verify"]
    },
    {
      id: "local-cloud", area: "d", cat: "agents",
      ko: { title: "로컬·클라우드 AI 비서 설계 개괄", excerpt: "로컬과 클라우드 사이에서 요청이 어디로 흐르는지, 경계만 먼저 그립니다.", body: "이 글은 공개 예정인 개인 기록입니다. 개인 장비의 로컬 비서와 클라우드 모델 사이에서, 어떤 요청이 어디에 머물러야 하는지 설계 원칙만 정리합니다." },
      en: { title: "Local and cloud AI assistant design overview", excerpt: "A first map of how requests move between local and cloud.", body: "This note is planned. It sketches the boundary between a local assistant on personal hardware and a cloud model." },
      tags: { ko: ["로컬", "클라우드", "경계"], en: ["Local", "Cloud", "Boundary"] },
      links: ["always-on", "trust-6w", "agents"]
    },
    {
      id: "always-on", area: "e", cat: "agents",
      ko: { title: "Always-on Agent 운영 정리", excerpt: "잠들지 않는 에이전트를 운영할 때 필요한 루프, 감시, 회복을 정리합니다.", body: "이 글은 공개 예정인 개인 기록입니다. 항상 켜져 있는 에이전트는 한 번의 응답보다, 반복되는 관찰·판단·회복의 루프로 이해해야 합니다." },
      en: { title: "Always-on Agent operations notes", excerpt: "Loops, watchfulness, and recovery for an agent that stays awake.", body: "This note is planned. An always-on agent is less a single reply than a repeating loop of observe, decide, and recover." },
      tags: { ko: ["상시 운영", "루프", "회복"], en: ["Always-on", "Loop", "Recovery"] },
      links: ["local-cloud", "trust-6w", "agents"]
    }
  ],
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
  SHORT: {
    "corl-late": { ko: "CoRL 후기", en: "CoRL notes" },
    "corl-workshop": { ko: "워크샵 정리", en: "Workshop" },
    "trust-6w": { ko: "신뢰·실행 층", en: "Trust layer" },
    "local-cloud": { ko: "로컬·클라우드", en: "Local · Cloud" },
    "always-on": { ko: "Always-on", en: "Always-on" }
  },
  EDGES: [
    ["corl-late","physical"],["corl-workshop","physical"],["trust-6w","physical"],
    ["local-cloud","agents"],["always-on","agents"],
    ["trust-6w","verify"],["corl-workshop","verify"],["always-on","verify"],
    ["corl-late","corl-workshop"],["corl-workshop","trust-6w"],
    ["local-cloud","always-on"],["trust-6w","always-on"],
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
