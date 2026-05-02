// Twelve Days West · v8 Trip Notes
// Reservations to lock now, safety tips, dress code, packing essentials.
window.NOTES = {
  reservations: {
    eyebrow: { en: "BOOK NOW", zh: "立即预约" },
    title: { en: "What to lock down before you leave.", zh: "出发前必须锁定的事。" },
    sub: {
      en: "Top-priority bookings ranked by how soon they sell out. Stars are days-of-lead-time required.",
      zh: "按售罄速度排序的预订优先级。星数代表需要提前的天数。"
    },
    items: [
      { stars: 3, title: { en: "Sur House @ Alila Big Sur · 6/10 sunset", zh: "Sur House @ Alila Big Sur · 6/10 落日" },
        when: { en: "3+ weeks ahead", zh: "提前 3 周以上" }, channel: "OpenTable / +1 831-667-2331",
        note: { en: "The sunset window (17:30–19:00) sells out first. Request fire-pit-patio side.", zh: "落日时段（17:30–19:00）最先售罄。备注要 fire-pit 露台位。" } },
      { stars: 3, title: { en: "Disneyland 1-day + LL Multi Pass · 6/12 (Fri)", zh: "迪士尼乐园 1 日票 + LLMP · 6/12（周五）" },
        when: { en: "Buy 60 days out · LLMP at midnight 6/12", zh: "提前 60 天 · LLMP 6/12 零点抢" }, channel: "disneyland.com",
        note: { en: "$32 LLMP + $25-30 LL Single for Rise of the Resistance — both required. LLMP only goes on sale at midnight day-of.", zh: "$32 LLMP + $25-30 LL Single（Rise of the Resistance）——两个都买。LLMP 只在当日零点开卖。" } },
      { stars: 3, title: { en: "La Jolla Kayak Sea Cave Tour · 6/14 noon", zh: "La Jolla Kayak 海洞团 · 6/14 中午" },
        when: { en: "2 weeks ahead", zh: "提前 2 周" }, channel: "lajollakayak.com",
        note: { en: "Pick the noon slot (12:30) — calmer water + better light for the cave entry shot.", zh: "选中午场（12:30）——水更平，海洞入口光线更好。" } },
      { stars: 3, title: { en: "Safari Park admission + Balloon Safari · 6/15 AM", zh: "Safari Park 门票 + Balloon Safari · 6/15 上午" },
        when: { en: "1+ week ahead", zh: "提前 1 周以上" }, channel: "sdzwa.org",
        note: { en: "Balloon cancels for wind. Book first valid date but have backup plan: tram + Cheetah Run show.", zh: "气球大风会取消。订第一个可选日期，备选方案：缆车 + 猎豹奔跑表演。" } },
      { stars: 3, title: { en: "Inn at the Cove · Pismo Beach · 6/10 night", zh: "Inn at the Cove · Pismo Beach · 6/10 夜" },
        when: { en: "2-3 weeks ahead", zh: "提前 2-3 周" }, channel: "innatthecove.com",
        note: { en: "v3 confirmed pick. Cliffside on Pismo cove. Sells out for weekend-adjacent nights.", zh: "v3 确认首选。Pismo cove 崖边。靠近周末的夜晚易售罄。" } },
      { stars: 3, title: { en: "Sheraton Park Anaheim · 2 nights 6/11 + 6/12", zh: "Sheraton Park Anaheim · 6/11 + 6/12 两晚" },
        when: { en: "2-4 weeks ahead", zh: "提前 2-4 周" }, channel: "Marriott.com",
        note: { en: "v4 confirmed pick. 5–10 min walk to Disneyland gate via Harbor Blvd. Bonvoy points apply.", zh: "v4 确认首选。Harbor Blvd 步行 5-10 分钟入园。可用 Bonvoy 积分。" } },
      { stars: 2, title: { en: "Cassia / Élephante / Pasjoli · Santa Monica 6/11", zh: "Cassia / Élephante / Pasjoli · Santa Monica 6/11" },
        when: { en: "1-2 weeks ahead", zh: "提前 1-2 周" }, channel: "Resy",
        note: { en: "Day 3 early dinner before Santa Monica Pier sunset coaster. Cassia (Cal-Asian Bib Gourmand) recommended.", zh: "Day 3 Santa Monica 码头日落过山车前的早晚餐。推荐 Cassia（米其林必比登加州亚洲菜）。" } },
      { stars: 2, title: { en: "False Idol SD · 6/14 night", zh: "False Idol SD · 6/14 夜" },
        when: { en: "2 weeks", zh: "提前 2 周" }, channel: "OpenTable",
        note: { en: "Speakeasy entry through Craft & Commerce. Without reservation = walk-in standing room only.", zh: "从 Craft & Commerce 进入 speakeasy。没预约只能站着喝。" } },
      { stars: 2, title: { en: "The Getty Center · 6/13 timed entry", zh: "Getty Center · 6/13 时段入园" },
        when: { en: "1 week", zh: "提前 1 周" }, channel: "getty.edu",
        note: { en: "Free admission, $25 parking. Time slot required at peak hours.", zh: "免费入园，$25 停车。高峰时段需预约时间段。" } },
      { stars: 2, title: { en: "Born and Raised SD · 6/14 dinner", zh: "Born and Raised SD · 6/14 晚餐" },
        when: { en: "3 weeks", zh: "提前 3 周" }, channel: "Resy",
        note: { en: "Negroni cart at table-side. Request main dining room (not bar).", zh: "桌边 Negroni 推车。备注要主餐厅（不要 bar）。" } },
      { stars: 1, title: { en: "Rental car · SJC pickup, SAN drop", zh: "租车 · SJC 取 · SAN 还" },
        when: { en: "60 days for best rate", zh: "提前 60 天最便宜" }, channel: "Costco / direct rental",
        note: { en: "One-way fee $50–150. SUV recommended for highway 1 + Big Sur unmarked turnouts.", zh: "异地还车费 $50–150。Hwy 1 + Big Sur 没标识的观景点，建议 SUV。" } }
    ]
  },
  safety: {
    eyebrow: { en: "STAY SAFE", zh: "安全提示" },
    title: { en: "What can go wrong, and what to do.", zh: "可能出问题的事，和应对方法。" },
    items: [
      { tag: { en: "BIG SUR DRIVING", zh: "Big Sur 驾驶" },
        text: { en: "Check Caltrans QuickMap the night before — Hwy 1 closes after rain or rockfall. Drive south-bound for cliff-side views; northbound puts you against the wall.", zh: "出发前一晚查 Caltrans QuickMap — Hwy 1 雨后或落石会关闭。南向行驶看悬崖景；北向贴山壁。" } },
      { tag: { en: "POTATO CHIP ROCK HIKE", zh: "薯片岩徒步" },
        text: { en: "Start before sunrise (06:00). Bring 2L water/person. Lot fills by 07:00 weekends — backup parking on the road shoulder. Don't queue more than 30 min for the slab pose; come back another day.", zh: "日出前出发（06:00）。每人带 2 升水。周末 07:00 停车场即满 — 备选路边停车。岩板拍照不要排队超过 30 分钟，下次再来。" } },
      { tag: { en: "LA JOLLA RIP CURRENTS", zh: "La Jolla 离岸流" },
        text: { en: "Cove looks calm; the channel between Children's Pool and the sea-caves has strong currents. Stay with the kayak guide. Don't swim out without a flotation device.", zh: "Cove 看起来平静；Children's Pool 到海洞之间的水道有强流。跟着皮划艇向导。不要无浮具游远。" } },
      { tag: { en: "DISNEYLAND HEAT", zh: "迪士尼热浪" },
        text: { en: "May LA can hit 80°F+. Carry 1L water, refill at Mickey & Friends fountain. AC rides (Pirates, Haunted Mansion, Soarin') for noon heat.", zh: "LA 五月可达 80°F+。带 1 升水，Mickey & Friends 处接水。中午躲 AC 项目（Pirates、Haunted Mansion、Soarin'）。" } },
      { tag: { en: "PFEIFFER BEACH ACCESS", zh: "Pfeiffer Beach 通路" },
        text: { en: "Sycamore Canyon Rd is unmarked from Hwy 1 (between mile markers 45 and 46). Width-tight; if oncoming car, one of you reverses. Lot fills by 16:00 on weekends.", zh: "Sycamore Canyon Rd 在 Hwy 1 上没有路牌（mile marker 45-46 之间）。路窄，对向来车需有一方倒车。周末 16:00 即满。" } },
      { tag: { en: "BALLOON SAFARI WEATHER", zh: "气球安全" },
        text: { en: "Cancels at sustained wind > 8 mph. Have backup: tram + Cheetah Run + Lion Camp. Refunds processed automatically.", zh: "持续风速 > 8 mph 即取消。备选：缆车 + 猎豹奔跑 + Lion Camp。退款自动处理。" } },
      { tag: { en: "SUR HOUSE FOG", zh: "Sur House 起雾" },
        text: { en: "Big Sur fog rolls in around 18:00 in May. The 270° view may be 270° of grey. Backup: candle-lit interior is also gorgeous.", zh: "五月 Big Sur 18:00 起雾。270° 海景可能变成 270° 灰。备选：烛光室内一样美。" } }
    ]
  },
  dress: {
    eyebrow: { en: "WHAT TO WEAR", zh: "穿搭" },
    title: { en: "Eight days, six microclimates, one suitcase.", zh: "八天，六种小气候，一个行李箱。" },
    items: [
      { day: "Day 0 · SJC arrival",
        text: { en: "Loose travel clothes, slip-on shoes for the airport. Spring evening = light layer.", zh: "宽松旅行装，机场穿易脱鞋。春夜带一件薄外套。" } },
      { day: "Day 1 · Apple Park · Stanford · SF",
        text: { en: "SF is COLD even in June (55–65°F). Bring a windproof shell + light scarf. Apple Park rooftop is windy. Comfortable walking shoes — Stanford is huge.", zh: "SF 六月也冷（55–65°F）。带防风外套 + 薄围巾。Apple Park 屋顶风大。Stanford 校园很大，穿舒适走路鞋。" } },
      { day: "Day 2 · Big Sur → Pismo",
        text: { en: "Layered: t-shirt + light jacket. Sur House dinner = smart casual (no shorts, no flip-flops, collared preferred). Light hoodie for Pismo arrival — coast nights are cool.", zh: "分层：T 恤 + 薄外套。Sur House 晚餐 = smart casual（不要短裤、人字拖，最好有领）。Pismo 抵达带件薄连帽——海岸夜凉。" } },
      { day: "Day 3 · Pismo → LA → Santa Monica → Anaheim",
        text: { en: "Long drive day. Layered for AC + sun. Santa Monica evening = light jacket (coastal cool after sunset). Avoid white near pier (sea spray + bird).", zh: "长途驾驶日。空调和阳光要分层。Santa Monica 夜晚带薄外套（落日后海岸凉）。码头边别穿白色（海浪 + 鸟）。" } },
      { day: "Day 4 · Disneyland (the long one)",
        text: { en: "Comfortable shoes are non-negotiable (10–12 mi walked). Crossbody bag, hat, sunscreen reapplied at noon AND 16:00. $5 poncho for Tiana's Bayou. Long sleeve for evening — Anaheim drops to 60°F by parade time.", zh: "舒适鞋是底线（一天走 10–12 英里）。斜挎包、帽子、正午 + 16:00 都补防晒。$5 雨披应对 Tiana's Bayou。晚上带长袖——巡游时 Anaheim 降到 60°F。" } },
      { day: "Day 5 · LA → La Jolla",
        text: { en: "Drive day = comfortable. George's at the Cove Ocean Terrace at sunset = smart casual at minimum.", zh: "驾驶日 = 舒适。George's at the Cove 日落餐 = 至少 smart casual。" } },
      { day: "Day 6 · Mt. Woodson + La Jolla",
        text: { en: "Hike: trail runners, moisture-wicking shirt, sun hat. Kayak: swimsuit under quick-dry. Born and Raised: jacket recommended (no sneakers).", zh: "徒步：越野跑鞋、速干衣、防晒帽。皮划艇：泳装内穿速干。Born and Raised：建议穿外套（不要运动鞋）。" } },
      { day: "Day 7 · Safari Park",
        text: { en: "Earth tones (don't wear bright colors near the animals). Closed-toe shoes, hat, light scarf for the open-air tram dust.", zh: "大地色系（动物附近不要穿亮色）。包脚鞋、帽子、为开放式缆车防尘准备一条薄围巾。" } }
    ]
  },
  packing: {
    eyebrow: { en: "PACK SMART", zh: "打包清单" },
    title: { en: "What goes in the bag.", zh: "包里要装的。" },
    cols: [
      { head: { en: "Always", zh: "总是" }, items: [
        { en: "Passport (Korean friends)", zh: "护照（韩国朋友）" },
        { en: "ESTA / I-94 confirmation", zh: "ESTA / I-94 确认" },
        { en: "Driver's license + IDP", zh: "驾照 + 国际驾照" },
        { en: "2 credit cards (Visa + Amex)", zh: "2 张信用卡（Visa + Amex）" },
        { en: "Phone charger + 20K mAh battery pack", zh: "手机充电器 + 20K mAh 充电宝" },
        { en: "US 110V plug adapter (Korea is 220V)", zh: "美国 110V 转换插头（韩国 220V）" },
        { en: "Reef-safe SPF 50 sunscreen", zh: "珊瑚礁友好 SPF 50 防晒霜" }
      ]},
      { head: { en: "Clothes", zh: "衣服" }, items: [
        { en: "1 windproof shell (SF + Big Sur cold)", zh: "1 件防风外套（SF + Big Sur 冷）" },
        { en: "2 light layers / cardigans", zh: "2 件薄外套 / 开衫" },
        { en: "5 t-shirts + 2 dressier tops", zh: "5 件 T 恤 + 2 件正式上衣" },
        { en: "1 swimsuit + cover-up", zh: "1 件泳装 + 罩衫" },
        { en: "Comfortable walking shoes (Disney 12mi)", zh: "舒适走路鞋（迪士尼 12 英里）" },
        { en: "Sandals + 1 nicer pair (Sur House)", zh: "凉鞋 + 1 双正式鞋（Sur House）" },
        { en: "Trail runners (Potato Chip Rock)", zh: "越野跑鞋（薯片岩）" }
      ]},
      { head: { en: "Photo + extras", zh: "拍照 + 其他" }, items: [
        { en: "Camera + spare battery + 64GB SD", zh: "相机 + 备用电池 + 64GB SD" },
        { en: "Phone tripod (for slab pose)", zh: "手机三脚架（薯片岩拍照）" },
        { en: "Dry bag (kayak + Pfeiffer Beach)", zh: "防水袋（皮划艇 + Pfeiffer Beach）" },
        { en: "Hat (Safari + Disney sun)", zh: "帽子（Safari + 迪士尼防晒）" },
        { en: "Lip balm with SPF", zh: "带 SPF 唇膏" },
        { en: "Reusable water bottle (1L)", zh: "1 升水瓶（可重复使用）" },
        { en: "Small first-aid (band-aids, ibuprofen)", zh: "小药盒（创可贴、布洛芬）" }
      ]}
    ]
  },
  tips: {
    eyebrow: { en: "FIELD NOTES", zh: "实地建议" },
    title: { en: "Things you only learn after the trip.", zh: "走完之后才学到的事。" },
    items: [
      { en: "Buy a Disneyland Magic Key only if you'll go 3+ days. For 1-day trip, just LLMP + LL Single.", zh: "只有去 3 天以上才买 Magic Key 年票。1 日游就 LLMP + LL Single。" },
      { en: "Tip in cash for valet parking — $5 per car drop, $5 per car return. Always at hotels + airport.", zh: "Valet 给现金小费——取车 $5，还车 $5。酒店和机场都给。" },
      { en: "Use Costco gas stations for fill-ups. Save $0.30–0.50/gal vs Chevron/Shell on the highway.", zh: "在 Costco 加油站加油。比公路上的 Chevron/Shell 便宜 $0.30–0.50/加仑。" },
      { en: "Cell coverage drops on Hwy 1 between Big Sur and Cambria. Download offline Google Maps for that stretch.", zh: "Hwy 1 在 Big Sur 到 Cambria 一段没信号。提前下离线 Google Maps。" },
      { en: "Disney Concert Hall + The Broad are both closed Mondays. Day 5 is Wednesday so we're fine.", zh: "Disney Concert Hall + The Broad 周一都关。Day 5 是周三所以没问题。" },
      { en: "La Jolla seal smell is real and intense. Children's Pool is downwind — approach from the north.", zh: "La Jolla 海狮味道是真的且浓。Children's Pool 是下风口——从北侧靠近。" },
      { en: "False Idol entrance is INSIDE Craft & Commerce restaurant. Tell the host you have a False Idol res.", zh: "False Idol 入口在 Craft & Commerce 餐厅里面。告诉接待你订了 False Idol。" },
      { en: "Sunscreen + reapply at noon, then again at 16:00. May SoCal sun is brutal even on cloudy days.", zh: "防晒，正午补一次，下午 16:00 再补一次。五月南加州的太阳即使阴天也很狠。" }
    ]
  }
};
