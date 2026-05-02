// Twelve Days West · UI strings (EN + ZH)
window.I18N = {
  en: {
    nav: { story: "Story", plan: "Plan", restaurants: "Tables", gallery: "Gallery", notes: "Notes" },
    hero: { eyebrow: "JUNE 8 — JUNE 15 · 2026", title: "Twelve Days West", sub: "SJC → PISMO → DISNEY → SD", scroll: "SCROLL" },
    chapters: { eyebrow: "EIGHT DAYS · EIGHT CHAPTERS", title: "A coast, a couple, a film.", sub: "Eight days down the California coast. One slow film, told in eight chapters." },
    plan: {
      eyebrow: "DAY-BY-DAY", title: "The whole eight days, hour by hour.",
      sub: "A trip plan as it actually moves — wake, drive, eat, climb, swim, sit, watch the light change.",
      stats: { miles: "MILES", chargers: "CHARGES", sunrises: "SUNRISES", tables: "TABLES BOOKED" }
    },
    restaurants: {
      eyebrow: "THIRTY-EIGHT TABLES", title: "Where we eat. Where we don't.",
      sub: "Thirty-eight restaurants, picked from the source itineraries. Grouped by city, in trip order.",
      filters: { all: "All", sf: "Bay Area", coast: "Coast", la: "Los Angeles", sd: "San Diego" },
      tier: { all: "All", $: "$ casual", $$: "$$ smart", $$$: "$$$ destination" },
      tag: { all: "All", must: "Must reserve", hype: "Hype", casual: "Walk-in" },
      modalReserve: "Reserve →", modalClose: "Close"
    },
    budget: {
      eyebrow: "WHAT IT COSTS", title: "Three travelers, eight days, no shortcuts.",
      sub: "Slide to model the trip your way. Numbers are USD totals for three people across eight days.",
      hotelTier: "Hotel tier", diningTier: "Dining tier", experienceTier: "Experiences",
      tierLabels: ["Lean", "Default", "Lavish"],
      perTrip: "PER TRIP · 3 PEOPLE", perPerson: "PER PERSON",
      breakdown: "BREAKDOWN",
      rows: { hotels: "Hotels (7 nights · 5 properties)", dining: "Dining (8 days · 3 people)", flights: "Flights (SJC in + SAN out)", driving: "Rental car · gas · parking", experiences: "Experiences · Disneyland · La Jolla kayak · Safari Park", misc: "Misc + tips" }
    },
    about: {
      eyebrow: "COLOPHON", title: "How this site was built.",
      sub: "A 24-hour autonomous build by a five-role AI cast — CEO · PM · Design · Code · QA. The trip is real. The site is its visual translation.",
      cards: [
        { title: "The travelers", body: "A trio: two Seoul-based first-timers to America, joined by their California-resident host. Cybertruck. Two cameras. One shared notes app." },
        { title: "The Cybertruck", body: "Used as both transport and prop. Charges where the dinner is good. Stops where the photo is better." },
        { title: "The cast", body: "Built in 24 hours by Claude Code running a five-role play: a Steve-Jobs-grade CEO with veto, a sequencing PM, a typographic designer, an implementer, and a paranoid QA." }
      ]
    },
    outro: {
      quote: "Make the first three seconds matter. Then make the next three minutes feel like a short film. Then make hour twenty-five feel like sharing a secret.",
      byline: "BUILT IN 24 HOURS · BY CLAUDE CODE · A MULTI-ROLE AI CAST"
    }
  },

  zh: {
    nav: { story: "故事", plan: "行程", restaurants: "餐桌", gallery: "图集", notes: "注意事项" },
    hero: { eyebrow: "2026 · 6 月 8 日 — 6 月 15 日", title: "西行八日", sub: "圣何塞 → Pismo → 迪士尼 → 圣地亚哥", scroll: "向下" },
    chapters: { eyebrow: "八日 · 八章", title: "一段海岸，一群人，一部电影。", sub: "沿加州海岸八日。一部缓慢的短片，用八章节讲述。" },
    plan: {
      eyebrow: "逐日行程", title: "完整的十二天，按小时铺开。",
      sub: "行程的真实节奏——起床、上车、用餐、登顶、入海、坐下，看光线移动。",
      stats: { miles: "总里程", chargers: "充电次数", sunrises: "日出", tables: "已订餐位" }
    },
    restaurants: {
      eyebrow: "三十八张餐桌", title: "我们在哪里吃 · 不在哪里吃。",
      sub: "三十八家餐厅，全部摘自原始行程。按城市分组，按行程顺序展开。",
      filters: { all: "全部", sf: "湾区", coast: "海岸线", la: "洛杉矶", sd: "圣地亚哥" },
      tier: { all: "全部价位", $: "$ 平价", $$: "$$ 中端", $$$: "$$$ 目的地餐厅" },
      tag: { all: "全部类型", must: "必约", hype: "网红", casual: "Walk-in" },
      modalReserve: "预约 →", modalClose: "关闭"
    },
    budget: {
      eyebrow: "总价模拟", title: "三位旅人，八日，不走捷径。",
      sub: "拖动滑块模拟你的版本。下方数字是三人 × 八天的美元合计。",
      hotelTier: "酒店档次", diningTier: "餐饮档次", experienceTier: "体验类",
      tierLabels: ["精简", "默认", "拉满"],
      perTrip: "全程合计 · 3 人", perPerson: "人均",
      breakdown: "分项",
      rows: { hotels: "酒店（7 晚 · 5 家）", dining: "餐饮（8 天 · 3 人）", flights: "机票（SJC 入 + SAN 出）", driving: "租车 · 油费 · 停车", experiences: "体验 · 迪士尼 · La Jolla 皮划艇 · Safari Park", misc: "杂项 + 小费" }
    },
    about: {
      eyebrow: "版权页", title: "这个站点是怎么诞生的。",
      sub: "一次 24 小时自主构建，由五个 AI 角色协作完成——CEO · PM · 设计 · 代码 · QA。行程是真的。网站是它的视觉译本。",
      cards: [
        { title: "三位旅人", body: "一对首次访美的首尔朋友，加上他们的加州本地主人。Cybertruck。两台相机。一份共享 notes。" },
        { title: "Cybertruck", body: "既是交通也是道具。在好餐厅旁充电。在更好的照片旁停下。" },
        { title: "AI 五人组", body: "由 Claude Code 在 24 小时内完成。一位拥有否决权的 Steve-Jobs 级 CEO；一位负责节奏的 PM；一位字体狂的设计；一位实现者；一位偏执的 QA。" }
      ]
    },
    outro: {
      quote: "让最初的三秒值得。然后让接下来的三分钟像一部短片。然后让第 25 小时像在分享一个秘密。",
      byline: "由 CLAUDE CODE · 五人组 AI · 24 小时构建"
    }
  }
};
