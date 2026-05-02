// Twelve Days West · v10 Day-by-Day Plan
// Source: CA_Trip_June8-15_v4.md
// Disney = Friday 6/12 · Day 3 = Pismo→Hollywood Sign→Santa Monica sunset coaster→Sheraton
// Day 7 ends with NYC departure
// CRITICAL: every image URL appears EXACTLY ONCE across all 8 days × all activities × all hotels.
// (Restaurants in /restaurants are separate registry — see restaurants.js)
window.DAYS = [
  {
    num: 0, date: "06.08", dow: { en: "Monday", zh: "周一" },
    place: { en: "SJC → Sunnyvale", zh: "SJC → 森尼维尔" },
    title: { en: "Touchdown", zh: "着陆" },
    hero_image: 'https://images.pexels.com/photos/35120558/pexels-photo-35120558.jpeg?auto=compress&cs=tinysrgb&w=2400',
    overlay: 'arrival',
    activities: [
      { time: "21:00", title: { en: "SJC wheels-down · pickup rental SUV", zh: "SJC 落地 · 取租车 SUV" },
        desc: { en: "SUV preferred for Day 2 mixed-terrain (Big Sur turnouts) + Day 7 hike. Costco Travel for best rates.", zh: "Day 2 Big Sur 多地形 + Day 7 徒步建议 SUV。Costco Travel 价格最好。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Historic_Murphy_Avenue%2C_Sunnyvale_%28May_2025%29_%28cropped%29.jpg',
        link: { url: 'https://www.costcotravel.com/Rental-Cars', label: 'Book rental →' },
        parking: { en: "On-airport rental return free", zh: "机场租车点免费停车" } },
      { time: "22:30", title: { en: "In-N-Out · Mountain View OR 椒盐蟹 · Saigon Seafood Harbor", zh: "In-N-Out · Mountain View 或 Saigon Seafood Harbor 椒盐蟹" },
        desc: { en: "Late-night Animal Style or salt-and-pepper crab. The valley's ritual welcome — Mountain View's quiet streets at midnight.", zh: "深夜 Animal Style 或椒盐蟹。硅谷的固定欢迎仪式——Mountain View 子夜的安静街道。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/95/City_Hall_of_Mountain_View_-_panoramio_-_Aleh_Haiko_%281%29.jpg',
        link: { url: 'https://www.in-n-out.com/locations/mountain-view', label: 'Open Map →' },
        parking: { en: "Free lot, drive-thru open till 1am", zh: "免费停车 · 得来速到凌晨 1 点" } }
    ],
    meals: [{ id: 1, time: "22:30" }],
    hotels: [
      { name: "Hyatt Regency Santa Clara", price: "$280–340", tag: "PICK", url: "https://www.hyatt.com/en-US/hotel/california/hyatt-regency-santa-clara/sccrs",
        image: 'https://images.pexels.com/photos/9400920/pexels-photo-9400920.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "Tower views, 8 EV charge stations, 49ers Stadium adjacent.", zh: "塔楼景观，8 个 EV 充电桩，紧邻 49ers 球场。" },
        parking: { en: "Self-park $25/night · valet $35", zh: "自停 $25/晚 · valet $35" } },
      { name: "Aloft Sunnyvale", price: "$180–220", tag: "VALUE", url: "https://www.marriott.com/en-us/hotels/sjcsl-aloft-sunnyvale/",
        image: 'https://images.pexels.com/photos/33778904/pexels-photo-33778904.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "Modern boutique, walk to Murphy Ave bars. Marriott Bonvoy points.", zh: "现代精品，步行至 Murphy Ave 酒吧街。Marriott Bonvoy 积分。" },
        parking: { en: "Self-park $20/night", zh: "自停 $20/晚" } },
      { name: "AC Hotel Sunnyvale Moffett Park", price: "$220–280", tag: "MARRIOTT", url: "https://www.marriott.com/en-us/hotels/sjcas-ac-hotel-sunnyvale-moffett-park/",
        image: 'https://images.pexels.com/photos/3124079/pexels-photo-3124079.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "Marriott Bonvoy points, near Moffett Field.", zh: "Marriott Bonvoy 积分，靠近 Moffett Field。" },
        parking: { en: "Free self-park", zh: "免费自助停车" } }
    ]
  },
  {
    num: 1, date: "06.09", dow: { en: "Tuesday", zh: "周二" },
    place: { en: "Apple Park · Stanford · SF", zh: "Apple Park · Stanford · SF" },
    title: { en: "A Ring, an Arch, a Bridge", zh: "一只环 · 一道拱 · 一座桥" },
    hero_image: 'https://images.pexels.com/photos/13633184/pexels-photo-13633184.jpeg?auto=compress&cs=tinysrgb&w=2400',
    overlay: 'warm',
    activities: [
      { time: "09:30", title: { en: "Apple Park Visitor Center", zh: "Apple Park 访客中心" },
        desc: { en: "AR sandbox + Apple Store. From the rooftop, the ring is too big to fit one frame. Café Macs is upstairs.", zh: "AR 沙盘 + 苹果零售店。从屋顶，那只环太大，一帧装不下。Café Macs 在楼上。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Aerial_view_of_Apple_Park_dllu.jpg/3840px-Aerial_view_of_Apple_Park_dllu.jpg',
        link: { url: 'https://www.apple.com/retail/appleparkvisitorcenter/', label: 'Apple visit page →' },
        parking: { en: "Free underground garage at the Visitor Center", zh: "访客中心免费地下车库" } },
      { time: "10:30", title: { en: "Stanford Main Quad + Hoover Tower + Memorial Church + Cantor", zh: "Stanford 主校园 + Hoover Tower + 教堂 + Cantor 雕塑园" },
        desc: { en: "Terra-cotta arches, a Rodin garden, the fountain children walk through. Cantor Arts Center is free. Hoover Tower viewing platform $4.", zh: "红瓦拱廊、罗丹雕塑园、孩子们照样走过的喷泉。Cantor Arts Center 免费。Hoover Tower 观景平台 $4。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Stanford_University_Main_Quad_-_7_June_2009.jpg/3840px-Stanford_University_Main_Quad_-_7_June_2009.jpg',
        link: { url: 'https://visit.stanford.edu', label: 'Stanford visit →' },
        parking: { en: "Visitor lot at Tresidder Union, $5/hr; free Sundays", zh: "Tresidder Union 访客停车场 $5/小时，周日免费" } },
      { time: "14:45", title: { en: "Battery Spencer · Golden Gate (one photo)", zh: "Battery Spencer · 金门桥（就一张）" },
        desc: { en: "The one-shot location. East side overlook, towers go orange. Wind takes hats — hold yours.", zh: "拍一张就走的机位。东侧观景台，桥塔变橘。风很大——压住帽子。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Golden_Gate_Bridge_as_seen_from_Battery_East.jpg/3840px-Golden_Gate_Bridge_as_seen_from_Battery_East.jpg',
        link: { url: 'https://goo.gl/maps/jzMYJ6LjLkr', label: 'Open Map →' },
        parking: { en: "Free roadside lot · arrive before 16:30 on weekends", zh: "免费路边停车 · 周末 16:30 前到达" } },
      { time: "15:30", title: { en: "Palace of Fine Arts + Crissy Field walk", zh: "Palace of Fine Arts + Crissy Field" },
        desc: { en: "Greek dome on a lagoon. Walk Crissy Field for the bridge from the south shore.", zh: "希腊穹顶 + 池塘。沿 Crissy Field 走，从南岸看金门桥。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Palace_of_Fine_Arts_%2816794p%29.jpg/3840px-Palace_of_Fine_Arts_%2816794p%29.jpg',
        link: { url: 'https://palaceoffinearts.org/', label: 'Site →' },
        parking: { en: "Crissy Field east lot · free 4hr", zh: "Crissy Field 东侧停车 · 免费 4 小时" } },
      { time: "16:30", title: { en: "Lombard Street drive-down + Mission District murals", zh: "Lombard 九曲花街 + Mission 区壁画" },
        desc: { en: "Drive Lombard top-down once. Then Balmy Alley + Clarion Alley murals. Early dinner Mission.", zh: "Lombard 从上往下开一次。然后 Balmy Alley + Clarion Alley 壁画。Mission 早晚餐。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Mission_High_School_%28cropped%29.jpg/3840px-Mission_High_School_%28cropped%29.jpg',
        link: { url: 'https://www.atlasobscura.com/places/balmy-alley', label: 'Atlas Obscura →' },
        parking: { en: "Mission/24th St garage $20 flat night · meters end 18:00", zh: "Mission/24th St 车库夜间统一 $20" } }
    ],
    meals: [
      { id: 5, time: "08:00" },
      { id: 7, time: "18:00" },
      { id: 3, time: "20:30" }
    ],
    hotels: [
      { name: "Hyatt Regency Santa Clara · 2nd night", price: "$280–340", tag: "STAY", url: "https://www.hyatt.com/en-US/hotel/california/hyatt-regency-santa-clara/sccrs",
        image: 'https://images.pexels.com/photos/36354489/pexels-photo-36354489.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "Same as Day 0 — keep the base, don't move.", zh: "与 Day 0 同 · 守住南湾基地，不要移动。" },
        parking: { en: "Self-park $25/night", zh: "自停 $25/晚" } }
    ]
  },
  {
    num: 2, date: "06.10", dow: { en: "Wednesday", zh: "周三" },
    place: { en: "South Bay → Big Sur → Pismo Beach", zh: "南湾 → Big Sur → Pismo Beach" },
    title: { en: "South to the Cove", zh: "向南 · 抵达海湾" },
    hero_image: 'https://images.unsplash.com/photo-1677743786062-66a6a705c1bb?w=2400&auto=format&fit=crop&q=80',
    overlay: 'coastal',
    activities: [
      { time: "11:00", title: { en: "Monterey · clam chowder bowl @ Old Fisherman's Grotto", zh: "Monterey · 蛤蜊汤碗 @ Old Fisherman's Grotto" },
        desc: { en: "Quick lunch only — bread bowl on Cannery Row. Don't dawdle, Big Sur calls.", zh: "速战速决 — Cannery Row 上酸面包碗。别耽搁，Big Sur 在等。" },
        image: 'https://images.pexels.com/photos/8147174/pexels-photo-8147174.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://oldfishermansgrotto.com/', label: 'Site →' },
        parking: { en: "Cannery Row garage $3/hr · validate at restaurant", zh: "Cannery Row 车库 $3/小时 · 餐厅可盖章" } },
      { time: "12:30", title: { en: "17-Mile Drive · Spanish Bay → Bird Rock → Lone Cypress", zh: "17-Mile · Spanish Bay → Bird Rock → Lone Cypress" },
        desc: { en: "$11.75/car gate. Three pulls is enough. Lone Cypress at 12-13:00 is the postcard.", zh: "$11.75/车 入园。三个观景点就够。Lone Cypress 12-13:00 是明信片。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/The_Lone_Cypress.jpg/1920px-The_Lone_Cypress.jpg',
        link: { url: 'https://www.pebblebeach.com/17-mile-drive', label: '17-Mile site →' },
        parking: { en: "$11.75/car covers all 17-Mile pullouts", zh: "$11.75/车 含所有 17-Mile 观景点" } },
      { time: "15:30", title: { en: "Bixby Creek Bridge · north overlook", zh: "Bixby Creek Bridge · 北侧机位" },
        desc: { en: "Park at the small dirt pullout north of the bridge. Step over the chain (everyone does).", zh: "停在桥北的小型土路停车带。跨过链条（每个人都跨）。" },
        image: 'https://images.pexels.com/photos/36853904/pexels-photo-36853904.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://goo.gl/maps/9rXMSTYV8wp', label: 'Open Map →' },
        parking: { en: "Dirt pullout on Hwy 1 north of bridge · 6–8 cars max", zh: "桥北 Hwy 1 土路停车带 · 最多 6–8 辆车" } },
      { time: "16:30", title: { en: "McWay Falls overlook · 10 min", zh: "McWay Falls 观景 · 10 分钟" },
        desc: { en: "Park at Julia Pfeiffer Burns SP, walk the 0.3 mi loop. Waterfall drops onto the beach.", zh: "停在 Julia Pfeiffer Burns 州立公园，走 0.3 英里小环。瀑布直落沙滩。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/72/McWay_Falls_Big_Sur_September_2012_002.jpg',
        link: { url: 'https://www.parks.ca.gov/?page_id=578', label: 'CA State Parks →' },
        parking: { en: "$10/car at SP entry · busy 11–14:00", zh: "州立公园入园 $10/车 · 11–14:00 拥挤" } },
      { time: "17:00", title: { en: "Cliff meal · Nepenthe (casual) OR Sur House @ Alila ⭐ (sunset)", zh: "崖边一餐 · Nepenthe（休闲）或 Sur House @ Alila ⭐（落日）" },
        desc: { en: "A — Nepenthe Ambrosia Burger, casual terrace, walk-in. B — Sur House sunset, upscale, 3-week reservation 831-667-2331.", zh: "A — Nepenthe Ambrosia 汉堡，休闲露台，walk-in。B — Sur House 落日，高端，提前 3 周预约 831-667-2331。" },
        image: 'https://images.pexels.com/photos/6698237/pexels-photo-6698237.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://www.opentable.com/sur-house', label: 'OpenTable →' },
        parking: { en: "Nepenthe free lot · Sur House valet free for diners", zh: "Nepenthe 免费停车 · Sur House valet 免费" } },
      { time: "19:30", title: { en: "Drive south to Pismo Beach · ~2.5 hr", zh: "南下 Pismo Beach · 约 2.5 小时" },
        desc: { en: "Hwy 1 night driving — fog possible. Cell drops between Big Sur and Cambria. Download offline maps.", zh: "Hwy 1 夜驾——可能有雾。Big Sur 到 Cambria 段没信号。下载离线地图。" },
        image: 'https://images.pexels.com/photos/8147178/pexels-photo-8147178.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://quickmap.dot.ca.gov/', label: 'Caltrans QuickMap →' },
        parking: { en: "Inn at the Cove on-site free", zh: "Inn at the Cove 现场免费" } }
    ],
    meals: [
      { id: 13, time: "11:00" },
      { id: 14, time: "17:00" }
    ],
    hotels: [
      { name: "Inn at the Cove · Pismo Beach", price: "$320–420", tag: "PICK", url: "https://innatthecove.com",
        image: 'https://images.unsplash.com/photo-1677743786279-d69e464a4cb4?w=1200&auto=format&fit=crop&q=80',
        note: { en: "v4 confirmed pick. Cliffside on Pismo cove. Walk to pier in the morning.", zh: "v4 确认首选。Pismo cove 崖边。早晨步行到码头。" },
        parking: { en: "Free on-site lot", zh: "免费现场停车" } },
      { name: "Pismo Lighthouse Suites", price: "$240–340", tag: "VALUE", url: "https://www.pismolighthousesuites.com",
        image: 'https://images.pexels.com/photos/13641595/pexels-photo-13641595.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "All-suite oceanview backup. Outdoor checker board.", zh: "全套房海景备选。户外象棋盘。" },
        parking: { en: "Free on-site lot", zh: "免费现场停车" } },
      { name: "Vespera Resort on Pismo Beach (Marriott)", price: "$420–620", tag: "MARRIOTT", url: "https://www.marriott.com/en-us/hotels/sbpau-vespera-resort-on-pismo-beach-autograph-collection/",
        image: 'https://images.pexels.com/photos/14036440/pexels-photo-14036440.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "Marriott Autograph Collection. Beach-front 2024 build.", zh: "Marriott Autograph Collection。2024 新建海滨。" },
        parking: { en: "Self-park $35 · valet $50", zh: "自停 $35 · valet $50" } }
    ]
  },
  {
    num: 3, date: "06.11", dow: { en: "Thursday", zh: "周四" },
    place: { en: "Pismo → LA → Anaheim", zh: "Pismo → 洛杉矶 → Anaheim" },
    title: { en: "Sign and Coaster", zh: "招牌与过山车" },
    hero_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Hollywood_Sign_%28Zuschnitt%29.jpg/3840px-Hollywood_Sign_%28Zuschnitt%29.jpg',
    overlay: 'haze',
    activities: [
      { time: "08:30", title: { en: "Pismo Beach morning walk · sea lions at the pier", zh: "Pismo Beach 晨海散步 · 码头海狮" },
        desc: { en: "Sea lions sometimes haul out near the pier. Twenty minutes, then on the road.", zh: "码头附近有时有海狮上岸。二十分钟，然后上路。" },
        image: 'https://images.unsplash.com/photo-1653819164599-2bc6a800990b?w=1200&auto=format&fit=crop&q=80',
        link: { url: 'https://www.classiccalifornia.com/', label: 'Pismo guide →' },
        parking: { en: "Pier free 3hr meters · early arrival = best chance", zh: "码头免费 3 小时计时" } },
      { time: "12:00", title: { en: "Lunch · Santa Barbara (La Super-Rica) or Solvang (Mad & Vin)", zh: "午餐 · Santa Barbara（La Super-Rica）或 Solvang（Mad & Vin）" },
        desc: { en: "Julia Child loved La Super-Rica tacos. Mad & Vin = Hotel Landsby Nordic-Cal at Solvang Inn.", zh: "Julia Child 钟爱 La Super-Rica。Mad & Vin = Solvang Hotel Landsby 北欧加州融合。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Stearns_Wharf_by_Don_Ramey_Logan.jpg',
        link: { url: 'https://www.lasuperricataqueria.com/', label: 'La Super-Rica →' },
        parking: { en: "Solvang street free 2hr · SB lot $2/hr", zh: "Solvang 街边免费 2 小时 · SB 停车场 $2/小时" } },
      { time: "15:30", title: { en: "Hollywood Sign · Lake Hollywood Park ⭐", zh: "Hollywood Sign · Lake Hollywood Park ⭐" },
        desc: { en: "Iconic close-up shot. Free street parking. Skip the actual hike to the sign — too far for today.", zh: "经典近景机位。免费街边停车。今天行程太赶，不徒步到 Sign。" },
        image: 'https://images.unsplash.com/photo-1632146112193-f4f3cee9e791?w=1200&auto=format&fit=crop&q=80',
        link: { url: 'https://goo.gl/maps/8sKJzL36DpJ2', label: 'Open Map → 3160 Canyon Lake Dr' },
        parking: { en: "Free street · arrive before 16:30 on weekends", zh: "免费路边 · 周末 16:30 前到" } },
      { time: "18:00", title: { en: "Early dinner · Cassia (Cal-Asian) or Élephante rooftop · Santa Monica", zh: "早晚餐 · Cassia（加州亚洲菜）或 Élephante 屋顶 · Santa Monica" },
        desc: { en: "Cassia: Bryant Ng's Bib Gourmand Singaporean. Élephante: rooftop Italian Ocean Ave. Pasjoli for French if available.", zh: "Cassia：Bryant Ng 米其林必比登新加坡菜。Élephante：屋顶意餐 Ocean Ave。Pasjoli 法餐备选。" },
        image: 'https://images.pexels.com/photos/32599776/pexels-photo-32599776.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://resy.com/cities/los-angeles/cassia', label: 'Resy · Cassia →' },
        parking: { en: "Civic Center $9 flat eve · or hotel valet", zh: "Civic Center 晚间 $9 统一 · 或酒店 valet" } },
      { time: "19:30", title: { en: "Santa Monica Pier · West Coaster + Pacific Wheel ⭐", zh: "Santa Monica 码头 · West Coaster + 摩天轮 ⭐" },
        desc: { en: "Sunset 6/11 ≈ 20:05 PDT; blue hour 20:30–21:00. Coaster + ferris wheel between 19:45 and 20:45 = best photos.", zh: "6/11 落日约 20:05；蓝调时刻 20:30–21:00。19:45–20:45 之间过山车 + 摩天轮 = 最佳拍照。" },
        image: 'https://images.pexels.com/photos/30694514/pexels-photo-30694514.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://pacpark.com/', label: 'Pacific Park →' },
        parking: { en: "Pier deck lot $20 flat · Civic Center $9", zh: "码头停车场 $20 统一 · Civic Center $9" } },
      { time: "21:30", title: { en: "Drive to Anaheim · ~1 hr night I-405 → 5", zh: "驱车 Anaheim · 约 1 小时 走 I-405 → 5" },
        desc: { en: "Late but easy. Sheraton Park entrance via Harbor Blvd. 5-10 min walk to Disneyland gate tomorrow.", zh: "晚但好开。Sheraton Park 入口走 Harbor Blvd。明天 5-10 分钟步行到迪士尼门口。" },
        image: 'https://images.unsplash.com/photo-1592784562063-0fa59fa437da?w=1200&auto=format&fit=crop&q=80',
        link: { url: 'https://goo.gl/maps/Z4QqBz7VV', label: 'Open Map →' },
        parking: { en: "Sheraton self-park $30/night", zh: "Sheraton 自停 $30/晚" } }
    ],
    meals: [
      { id: 16, time: "12:00" }
    ],
    hotels: [
      { name: "Sheraton Park Hotel at The Anaheim Resort ⭐", price: "$220–320", tag: "PICK", url: "https://www.marriott.com/en-us/hotels/snape-sheraton-park-hotel-at-the-anaheim-resort/",
        image: 'https://images.pexels.com/photos/7878682/pexels-photo-7878682.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "v4 confirmed pick. 5–10 min walk to Disneyland gate via Harbor Blvd. Marriott Bonvoy points.", zh: "v4 确认首选。Harbor Blvd 步行 5-10 分钟到迪士尼门口。Marriott Bonvoy 积分。" },
        parking: { en: "Self-park $30/night", zh: "自停 $30/晚" } },
      { name: "JW Marriott Anaheim Resort", price: "$380–520", tag: "MARRIOTT", url: "https://www.marriott.com/en-us/hotels/anajw-jw-marriott-anaheim-resort/",
        image: 'https://images.pexels.com/photos/751266/pexels-photo-751266.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "More upscale. 5 min walk via Garden Walk. Best value-luxury.", zh: "更高端。经 Garden Walk 5 分钟步行入园。性价比之选。" },
        parking: { en: "Self-park $35 · valet $50", zh: "自停 $35 · valet $50" } },
      { name: "Disney's Grand Californian", price: "$700–900", tag: "MAGIC", url: "https://disneyland.disney.go.com/grand-californian-hotel/",
        image: 'https://images.pexels.com/photos/27259302/pexels-photo-27259302.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "In-park access via DCA. Craftsman lobby is itself a destination.", zh: "DCA 园内直通。Craftsman 大堂本身就是景点。" },
        parking: { en: "Valet $60 · self-park $50", zh: "Valet $60 · 自停 $50" } }
    ]
  },
  {
    num: 4, date: "06.12", dow: { en: "Friday", zh: "周五" },
    place: { en: "Disneyland Park · Anaheim", zh: "迪士尼乐园 · Anaheim" },
    title: { en: "A Castle Day · 1 Park, 1 Day, 7+ Rides", zh: "城堡的一天 · 一园 · 一日 · 7+ 项目" },
    hero_image: 'https://images.pexels.com/photos/30545312/pexels-photo-30545312.jpeg?auto=compress&cs=tinysrgb&w=2400',
    overlay: 'haze',
    activities: [
      { time: "07:30", title: { en: "Sheraton breakfast + walk to gate · 8:00 rope-drop", zh: "Sheraton 早餐 + 步行入园 · 8:00 开园" },
        desc: { en: "Park officially opens 8:00 (sometimes 7:30 for Magic Morning). Be at the security gate by 7:30. Buy LLMP at midnight 6/12 (~$32/p) + LL Single for Rise of the Resistance ($25-30) when sold.", zh: "园区 8:00 正式开门（有时 7:30 Magic Morning）。安检门 7:30 到。LLMP 6/12 零点抢购（约 $32/人）+ Rise of the Resistance LL Single（$25-30）。" },
        image: 'https://images.pexels.com/photos/12154312/pexels-photo-12154312.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://disneyland.disney.go.com/passes/lightning-lane-multi-pass/', label: 'LLMP info →' },
        parking: { en: "Walk from Sheraton · skip $35 garage", zh: "Sheraton 步行 · 省 $35 停车" } },
      { time: "08:00", title: { en: "ROPE DROP · Galaxy's Edge · Rise of the Resistance ⭐", zh: "开园 · Galaxy's Edge · Rise of the Resistance ⭐" },
        desc: { en: "Hardest LL to get. Run to Star Wars-land first. Rise is the BEST ride at Disneyland — 18 min, four ride systems.  Smugglers Run after.", zh: "最难抢的 LL。一开门冲 Star Wars-land。Rise 是迪士尼最棒的项目——18 分钟，四种载具系统。然后 Smugglers Run。" },
        image: 'https://images.pexels.com/photos/30691849/pexels-photo-30691849.png?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://disneyland.disney.go.com/attractions/disneyland/star-wars-rise-of-the-resistance/', label: 'Rise of the Resistance →' },
        parking: { en: "—", zh: "—" } },
      { time: "10:00", title: { en: "Indiana Jones Adventure + Pirates of the Caribbean", zh: "Indiana Jones Adventure + 加勒比海盗" },
        desc: { en: "Adventureland → New Orleans Square. Indy uses LL slot ~10am. Pirates is the original 1967 Walt-built ride — boats through 14 minutes of darkness + treasure caves.", zh: "Adventureland → New Orleans Square。Indy 用 10:00 LL。Pirates 是 1967 Walt 时期建的原版——14 分钟黑暗 + 宝藏洞穴的小船。" },
        image: 'https://images.pexels.com/photos/28505405/pexels-photo-28505405.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://disneyland.disney.go.com/attractions/disneyland/indiana-jones-adventure/', label: 'Indiana Jones →' },
        parking: { en: "—", zh: "—" } },
      { time: "12:30", title: { en: "Lunch · Bengal BBQ + Plaza Inn fried chicken + Dole Whip", zh: "午餐 · Bengal BBQ + Plaza Inn 炸鸡 + Dole Whip" },
        desc: { en: "Bengal BBQ skewers Adventureland (cheap, fast). Plaza Inn fried chicken (Walt's favorite, all-you-care-to-eat). Dole Whip at Tiki Juice Bar.", zh: "Bengal BBQ 烤串 Adventureland（便宜快）。Plaza Inn 炸鸡（Walt 的最爱，吃到饱）。Dole Whip 在 Tiki Juice Bar。" },
        image: 'https://images.unsplash.com/photo-1633945488458-f8cc1f3a0144?w=1200&auto=format&fit=crop&q=80',
        link: { url: 'https://disneyland.disney.go.com/dining/disneyland/plaza-inn/', label: 'Plaza Inn →' },
        parking: { en: "—", zh: "—" } },
      { time: "14:00", title: { en: "Haunted Mansion + Tiana's Bayou Adventure", zh: "Haunted Mansion + Tiana's Bayou Adventure" },
        desc: { en: "Haunted Mansion in New Orleans Square is air-conditioned (heat refuge — 999 happy haunts). Tiana's Bayou Adventure 2024 reno of Splash Mountain — bring poncho, the front row gets soaked.", zh: "New Orleans Square 的 Haunted Mansion 有空调（热浪避难所，999 位欢乐幽灵）。Tiana's Bayou 是 2024 重做的 Splash Mountain——带雨披，第一排会湿透。" },
        image: 'https://images.pexels.com/photos/29951514/pexels-photo-29951514.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://disneyland.disney.go.com/attractions/disneyland/haunted-mansion/', label: 'Haunted Mansion →' },
        parking: { en: "—", zh: "—" } },
      { time: "15:30", title: { en: "Big Thunder Mountain Railroad ⭐ · 沙漠飞车", zh: "Big Thunder Mountain Railroad ⭐ · 沙漠飞车" },
        desc: { en: "The wildest little mine train in the West. Three lifts, two dives, one corkscrew through painted hoodoo deserts. Front row for the wind-in-the-hair shot. Use LL slot here.", zh: "西部最野的小矿车。三段爬升、两段俯冲、一段穿过红土峡谷的螺旋。坐第一排拍风吹过头发。这里用一格 LL。" },
        image: 'https://images.unsplash.com/photo-1657927915186-9b54739dc33d?w=1200&auto=format&fit=crop&q=80',
        link: { url: 'https://disneyland.disney.go.com/attractions/disneyland/big-thunder-mountain-railroad/', label: 'Big Thunder →' },
        parking: { en: "—", zh: "—" } },
      { time: "16:30", title: { en: "Space Mountain + Star Tours + Buzz Lightyear", zh: "Space Mountain + Star Tours + Buzz Lightyear" },
        desc: { en: "Tomorrowland sweep. Space Mountain is dark indoor coaster (drop in for AC). Star Tours has 50+ ride variations. Buzz Lightyear is the leaderboard one.", zh: "Tomorrowland 一气连刷。Space Mountain 是室内黑暗过山车（顺便躲空调）。Star Tours 有 50+ 种剧情。Buzz Lightyear 是拼分数那个。" },
        image: 'https://images.pexels.com/photos/29951468/pexels-photo-29951468.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://disneyland.disney.go.com/attractions/disneyland/space-mountain/', label: 'Space Mountain →' },
        parking: { en: "—", zh: "—" } },
      { time: "17:30", title: { en: "Park Hop → DCA · the Collector's surprise ⭐", zh: "Park Hop → DCA · 收藏家的惊喜 ⭐" },
        desc: { en: "Buy Park Hopper add-on at the gate ($75/p) or from your phone. Walk through Disneyland esplanade to Disney California Adventure. Head straight to the abandoned Collector's tower at Hollywood Land — 13 stories of surprise, do not look at the queue, the first drop is the moment. *Don't read the ride name on the sign — half the fun is not knowing.*", zh: "在门口或手机加 Park Hopper（$75/人）。穿过 Disneyland 广场到 Disney California Adventure。直接去 Hollywood Land 的「废弃收藏家高塔」——13 层的惊喜，不要看排队，第一次下坠就是 THE 时刻。*别看招牌上的名字——一半乐趣在于不知道是什么。*" },
        image: 'https://images.pexels.com/photos/34505668/pexels-photo-34505668.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://disneyland.disney.go.com/attractions/disney-california-adventure/guardians-of-the-galaxy-mission-breakout/', label: 'Park Hopper →' },
        parking: { en: "—", zh: "—" } },
      { time: "18:30", title: { en: "Dinner · Carthay Circle (DCA, sit-down) OR Ronto Wraps (Galaxy's Edge)", zh: "晚餐 · Carthay Circle（DCA · 正餐）或 Ronto Wraps（Galaxy's Edge）" },
        desc: { en: "Carthay Circle = 1920s Hollywood ambiance + table service (reserve via Disney app). Ronto Wraps = quick Star Wars-themed pita. Pym Test Kitchen at Avengers Campus is also fun.", zh: "Carthay Circle = 1920s 好莱坞氛围 + 桌边服务（Disney app 预约）。Ronto Wraps = 星战主题快餐。Avengers Campus 的 Pym Test Kitchen 也好玩。" },
        image: 'https://images.pexels.com/photos/28505407/pexels-photo-28505407.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://disneyland.disney.go.com/dining/disney-california-adventure/carthay-circle-restaurant/', label: 'Carthay Circle →' },
        parking: { en: "—", zh: "—" } },
      { time: "21:00", title: { en: "Main Street Electrical Parade · best view from train station", zh: "Main Street Electrical Parade · 最佳机位是火车站" },
        desc: { en: "Stake out 30 min before. Train station angle gives parade + castle in one frame. Parade route ends at It's a Small World.", zh: "提前 30 分钟占位。火车站机位能同框 parade + 城堡。游行终点是 It's a Small World。" },
        image: 'https://images.pexels.com/photos/36101159/pexels-photo-36101159.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://disneyland.disney.go.com/entertainment/disneyland/main-street-electrical-parade/', label: 'Parade times →' },
        parking: { en: "—", zh: "—" } },
      { time: "22:30", title: { en: "Wondrous Journeys fireworks · Castle finale", zh: "Wondrous Journeys 烟花 · 城堡 finale" },
        desc: { en: "Best view: Main Street USA looking back at the castle, NOT in front. Walk back to Sheraton 22:50 (5-10 min via Harbor Blvd).", zh: "最佳机位：Main Street USA 回看城堡，不要在城堡正前方。22:50 步行回 Sheraton（Harbor Blvd 5-10 分钟）。" },
        image: 'https://images.pexels.com/photos/5688650/pexels-photo-5688650.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://disneyland.disney.go.com/entertainment/disneyland/wondrous-journeys/', label: 'Fireworks times →' },
        parking: { en: "—", zh: "—" } }
    ],
    meals: [],
    hotels: [
      { name: "Sheraton Park Anaheim · 2nd night", price: "$220–320", tag: "STAY", url: "https://www.marriott.com/en-us/hotels/snape-sheraton-park-hotel-at-the-anaheim-resort/",
        image: 'https://images.pexels.com/photos/9119724/pexels-photo-9119724.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "Same as Day 3 — keep the base. Walk back at 22:50.", zh: "与 Day 3 同 · 守住基地。22:50 步行回酒店。" },
        parking: { en: "Self-park $30/night", zh: "自停 $30/晚" } }
    ]
  },
  {
    num: 5, date: "06.13", dow: { en: "Saturday", zh: "周六" },
    place: { en: "Anaheim → DTLA → La Jolla", zh: "Anaheim → DTLA → La Jolla" },
    title: { en: "Glass and Bunker Hill", zh: "玻璃与 Bunker Hill" },
    hero_image: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Grand_central_market.jpg',
    overlay: 'golden',
    activities: [
      { time: "08:30", title: { en: "Sheraton check-out · drive to DTLA", zh: "Sheraton 退房 · 驱车 DTLA" },
        desc: { en: "Sheraton → Grand Central Market = ~40 min via I-5 N. Park at Joe's Auto Parks ($4/2hr).", zh: "Sheraton → Grand Central Market 约 40 分钟（I-5 北）。停 Joe's Auto Parks（$4/2 小时）。" },
        image: 'https://images.pexels.com/photos/30171525/pexels-photo-30171525.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://goo.gl/maps/qDMpVzL3hhdH', label: 'Open Map →' },
        parking: { en: "Joe's Auto Parks $4/2hr · validate", zh: "Joe's Auto Parks 2 小时 $4 · 盖章" } },
      { time: "09:30", title: { en: "Eggslut + Sticky Rice · Grand Central Market", zh: "Eggslut + Sticky Rice · Grand Central Market" },
        desc: { en: "Walk Angels Flight + market combo. Eggslut: order The Slut (egg poached in glass jar). Sticky Rice for Thai. Take Angels Flight $1 funicular up Bunker Hill.", zh: "Angels Flight + 市场组合。Eggslut 点 The Slut（玻璃罐水煮蛋）。Sticky Rice 泰国菜。Angels Flight $1 缆车上 Bunker Hill。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Angels_Flight_after_reopening_in_September_2017.jpg',
        link: { url: 'https://eggslut.com/', label: 'Eggslut →' },
        parking: { en: "—", zh: "—" } },
      { time: "10:30", title: { en: "Angels Flight + Disney Concert Hall + The Broad", zh: "Angels Flight + Disney Concert Hall + The Broad" },
        desc: { en: "$1 funicular up Bunker Hill. Frank Gehry's silver sails next door + The Broad's white-perforated facade.", zh: "$1 缆车上 Bunker Hill。Frank Gehry 的银帆 + The Broad 白色穿孔幕墙。" },
        image: 'https://images.pexels.com/photos/9989680/pexels-photo-9989680.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://www.angelsflight.org/', label: 'Angels Flight →' },
        parking: { en: "Walt Disney Concert Hall garage $9 flat after 16:00", zh: "Concert Hall 车库 16:00 后统一 $9" } },
      { time: "11:15", title: { en: "Drive south on I-5 · ~2 hr 20 min", zh: "I-5 南下 · 约 2 小时 20 分" },
        desc: { en: "Direct via I-5. PCH adds 30 min for ocean views. Skip — saving energy for La Jolla.", zh: "I-5 直行。PCH 多花 30 分看海景——这次跳过。" },
        image: 'https://images.pexels.com/photos/24405882/pexels-photo-24405882.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://goo.gl/maps/SLjbhgYVR', label: 'I-5 to La Jolla →' },
        parking: { en: "Lodge at Torrey Pines valet on arrival", zh: "Lodge at Torrey Pines 抵达后 valet" } },
      { time: "15:00", title: { en: "Lodge at Torrey Pines check-in · La Jolla orientation walk", zh: "Lodge at Torrey Pines 入住 · La Jolla 入门散步" },
        desc: { en: "Drop bags. Walk Cove → Children's Pool → Sunny Jim's. Tomorrow's water sports + Balboa start here.", zh: "放行李。沿 Cove → Children's Pool → Sunny Jim's 走一段。明天的水上活动 + Balboa 都从这里出发。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/LaJolla-2_%2845716612345%29.jpg',
        link: { url: 'https://www.lodgetorreypines.com/', label: 'Lodge site →' },
        parking: { en: "Coast Blvd street free 2hr · arrive before 15:00", zh: "Coast Blvd 街边免费 2 小时 · 15:00 前到" } },
      { time: "18:30", title: { en: "George's at the Cove · Ocean Terrace sunset ⭐", zh: "George's at the Cove · Ocean Terrace 日落 ⭐" },
        desc: { en: "Ocean Terrace (mid-floor) is the price-to-view sweet spot. Reserve 2 weeks ahead via OpenTable for sunset window seating. The cove turns gold at 19:50.", zh: "Ocean Terrace（中层）是性价比甜点。日落时段需提前 2 周 OpenTable 订窗边位。Cove 19:50 变金色。" },
        image: 'https://images.pexels.com/photos/28921723/pexels-photo-28921723.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://www.opentable.com/r/georges-at-the-cove-la-jolla', label: 'OpenTable · George\'s →' },
        parking: { en: "Valet $20 · La Jolla Cove free 2hr street", zh: "Valet $20 · La Jolla Cove 街边免费 2 小时" } }
    ],
    meals: [
      { id: 17, time: "09:30" },
      { id: 29, time: "18:30" }
    ],
    hotels: [
      { name: "The Lodge at Torrey Pines", price: "$700–900", tag: "PICK", url: "https://www.lodgetorreypines.com",
        image: 'https://images.pexels.com/photos/34607320/pexels-photo-34607320.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "AAA Five Diamond. Craftsman timber + Pacific view from Torrey Pines Golf Course. Top breakfast.", zh: "AAA 五钻。Craftsman 木结构 + Torrey Pines 球场太平洋景。早餐顶尖。" },
        parking: { en: "Valet $48/night · self-park $35", zh: "Valet $48/晚 · 自停 $35" } },
      { name: "La Valencia Hotel", price: "$500–700", tag: "ICON", url: "https://www.lavalencia.com",
        image: 'https://images.pexels.com/photos/33803739/pexels-photo-33803739.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "Pink stucco landmark on La Jolla Cove since 1926. Rooftop bar.", zh: "1926 至今 La Jolla Cove 标志性粉色酒店。屋顶酒吧。" },
        parking: { en: "Valet $52/night", zh: "Valet $52/晚" } },
      { name: "Hotel La Jolla, Curio Collection by Hilton", price: "$340–460", tag: "VALUE", url: "https://www.hilton.com/en/hotels/sanljqq-hotel-la-jolla/",
        image: 'https://images.pexels.com/photos/18117651/pexels-photo-18117651.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "Best value + rooftop bar Cusp. Hilton Honors points.", zh: "性价比之选 + 屋顶酒吧 Cusp。Hilton Honors 积分。" },
        parking: { en: "Valet $40/night", zh: "Valet $40/晚" } }
    ]
  },
  {
    num: 6, date: "06.14", dow: { en: "Sunday", zh: "周日" },
    place: { en: "La Jolla water + Balboa Park", zh: "La Jolla 水上 + Balboa 公园" },
    title: { en: "Caves and a Spanish Plaza", zh: "海洞与西班牙广场" },
    hero_image: 'https://upload.wikimedia.org/wikipedia/commons/5/59/El_Prado_Balboa_Park_2.jpg',
    overlay: 'cyan',
    activities: [
      { time: "09:00", title: { en: "La Jolla water sports · Kayak / SUP / Snorkel ⭐", zh: "La Jolla 水上 · 皮划艇 / SUP / 浮潜 ⭐" },
        desc: { en: "Pick ONE: 90-min Kayak Sea Cave Tour ($60-90, 7 caves + sea lions); SUP for chill flat-water; or snorkel for Garibaldi + leopard sharks (June = season start).", zh: "选 ONE：90 分钟皮划艇七海洞团（$60-90，海狮 + 七洞）；SUP 平水休闲；或浮潜看 Garibaldi + 豹纹鲨（6 月豹纹鲨季开始）。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/La_Jolla_Shores_view.jpg',
        link: { url: 'https://lajollakayak.com/', label: 'La Jolla Kayak →' },
        parking: { en: "La Jolla Shores beach lot · $0–10 depending on time", zh: "La Jolla Shores 海滩停车 · 按时段 $0–10" } },
      { time: "11:00", title: { en: "Brunch · The Cottage La Jolla", zh: "Brunch · The Cottage La Jolla" },
        desc: { en: "30-45 min wait on Sundays. Order Crab Cake Eggs Benedict. They take the wait-list at the door — the actual cottage with garden patio is the photo.", zh: "周日要等 30-45 分钟。点 Crab Cake Eggs Benedict。门口排队登记——白色 cottage + 院落露台就是照片。" },
        image: 'https://images.pexels.com/photos/31673270/pexels-photo-31673270.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://cottagelajolla.com/', label: 'Cottage site →' },
        parking: { en: "Street 2-hr free meters", zh: "街边 2 小时免费计时" } },
      { time: "12:30", title: { en: "MCASD La Jolla · cliff-edge gallery", zh: "MCASD La Jolla · 崖边画廊" },
        desc: { en: "2022 renovation. Floor-to-ceiling glass walls face the Pacific. ~1 hour. Free for under-25. The galleries open onto the cliff with no railing in sight.", zh: "2022 重新开放。落地玻璃幕墙面朝太平洋。约 1 小时。25 岁以下免费。画廊直接开向悬崖，看不见护栏。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Museum_Contemporary_Art_San_Diego_2024.jpg',
        link: { url: 'https://www.mcasd.org/', label: 'MCASD site →' },
        parking: { en: "Coast Blvd street free 2hr", zh: "Coast Blvd 街边免费 2 小时" } },
      { time: "14:00", title: { en: "Balboa Park · Spanish Village + Botanical Building + Plaza de Panama ⭐", zh: "Balboa Park · Spanish Village + 植物馆 + Plaza de Panama ⭐" },
        desc: { en: "Free entry. Spanish Village = colorful artist studios. Botanical Building lattice over Lily Pond. Pick 1-2 museums (Timken free, Mingei, Air & Space, SDMA).", zh: "免费入园。Spanish Village = 彩色艺术家工作室。Botanical Building 格栅 + Lily Pond。选 1-2 个博物馆（Timken 免费，Mingei，Air & Space，SDMA）。" },
        image: 'https://images.unsplash.com/photo-1623408859815-22534357b3db?w=1200&auto=format&fit=crop&q=80',
        link: { url: 'https://balboapark.org/', label: 'Balboa Park site →' },
        parking: { en: "Free in Inspiration Point lot · paid Plaza de Panama lot $20", zh: "Inspiration Point 免费停车 · Plaza de Panama 付费 $20" } },
      { time: "18:00", title: { en: "Sunset · Sunny Jim's Sea Cave + Coast Walk Trail", zh: "落日 · Sunny Jim's Sea Cave + Coast Walk Trail" },
        desc: { en: "Sunny Jim's $10. Wooden stairs into a land-access sea cave (only one in California). Coast Walk Trail = 30 min cliff path with sunset views.", zh: "Sunny Jim's $10。木楼梯下到陆地连接的海洞（加州唯一一个）。Coast Walk Trail = 30 分钟崖上小路看落日。" },
        image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Sunny_Jim_Cave_in_La_Jolla_-_1.jpg',
        link: { url: 'https://cavestore.com/', label: 'Cave Store →' },
        parking: { en: "Coast Blvd street free 2hr · arrive before 16:00", zh: "Coast Blvd 街边免费 2 小时 · 16:00 前到" } },
      { time: "19:30", title: { en: "Born and Raised · tableside steak ⭐", zh: "Born and Raised · 桌边切牛排 ⭐" },
        desc: { en: "Art Deco steakhouse. Negroni cart at table-side. Reservation required — 3 weeks ahead via Resy. Or Cesarina (Point Loma handmade pasta) as alt.", zh: "Art Deco 牛排馆。桌边 Negroni 推车。需 Resy 提前 3 周预约。备选 Cesarina（Point Loma 手作意面）。" },
        image: 'https://images.unsplash.com/photo-1728042359930-c0145f0fd442?w=1200&auto=format&fit=crop&q=80',
        link: { url: 'https://resy.com/cities/sd/born-and-raised', label: 'Resy · Born and Raised →' },
        parking: { en: "Valet $20 · Little Italy structures $4 evenings", zh: "Valet $20 · Little Italy 立体车库晚间 $4" } }
    ],
    meals: [
      { id: 28, time: "11:00" },
      { id: 31, time: "19:30" }
    ],
    hotels: [
      { name: "Lodge at Torrey Pines · 2nd night", price: "$700–900", tag: "STAY", url: "https://www.lodgetorreypines.com",
        image: 'https://images.pexels.com/photos/9119738/pexels-photo-9119738.jpeg?auto=compress&cs=tinysrgb&w=1200',
        note: { en: "Same as Day 5 — settle in for two nights.", zh: "与 Day 5 同 · 安顿两晚。" },
        parking: { en: "Valet $48/night", zh: "Valet $48/晚" } }
    ]
  },
  {
    num: 7, date: "06.15", dow: { en: "Monday", zh: "周一" },
    place: { en: "Mt. Woodson → SAN → NYC", zh: "Mt. Woodson → SAN → 纽约" },
    title: { en: "Last Slab, Last Light", zh: "最后的岩板 · 最后的光" },
    hero_image: 'images/heroes/potato-chip-rock.png',
    overlay: 'farewell',
    activities: [
      { time: "05:30", title: { en: "Drive to Mt. Woodson trailhead · 16310 CA-67, Ramona", zh: "驱车 Mt. Woodson 起点 · 16310 CA-67, Ramona" },
        desc: { en: "Free roadside parking. Sunday-rush avoided since today is Monday. Bring 2L water + grippy shoes.", zh: "免费路边停车。周一不会像周日那么挤。带 2 升水 + 防滑鞋。" },
        image: 'https://images.pexels.com/photos/34163721/pexels-photo-34163721.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://goo.gl/maps/dYQGjCwG6ZA2', label: 'Open Map →' },
        parking: { en: "Free roadside · arrive before 06:00 weekdays", zh: "免费路边停车 · 工作日 06:00 前到" } },
      { time: "06:30", title: { en: "Potato Chip Rock hike · 3.5 mi RT, 1100 ft, ~3 hrs", zh: "Potato Chip Rock 徒步 · 3.5 英里往返，爬升 1100 英尺，约 3 小时" },
        desc: { en: "The slab pose is THE photo. Bring tripod for the timer-shot. Be back by 09:30 to catch flight.", zh: "岩板上的姿势就是 THE 照片。带三脚架定时拍。9:30 回到车，赶飞机。" },
        image: 'https://images.pexels.com/photos/14918318/pexels-photo-14918318.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://www.alltrails.com/trail/us/california/mount-woodson-trail', label: 'AllTrails →' },
        parking: { en: "—", zh: "—" } },
      { time: "11:00", title: { en: "Brunch · Whisknladle (La Jolla) or quick bite", zh: "Brunch · Whisknladle（La Jolla）或快餐" },
        desc: { en: "Modern Cal in-park. Or Liberty Public Market Point Loma for 30+ vendors. Both have ocean view tables — last meal before NYC red-eye.", zh: "现代加州菜。或 Liberty Public Market Point Loma 30+ 摊位。两家都有海景桌——飞纽约前最后一餐。" },
        image: 'https://images.pexels.com/photos/13440209/pexels-photo-13440209.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://whisknladle.com/', label: 'Whisknladle →' },
        parking: { en: "La Jolla street parking 2-hr free meters", zh: "La Jolla 街边免费 2 小时停车计时" } },
      { time: "12:30", title: { en: "Pickup luggage → SAN → NYC", zh: "取行李 → SAN → 纽约" },
        desc: { en: "Drop rental at SAN. 8 days fit in a window seat. New York that night — different ocean, same window.", zh: "SAN 还车。八天装在一个靠窗座位里。当晚到纽约——另一片海洋，同一个窗。" },
        image: 'https://images.pexels.com/photos/16757985/pexels-photo-16757985.jpeg?auto=compress&cs=tinysrgb&w=1200',
        link: { url: 'https://www.flysan.com/', label: 'SAN airport →' },
        parking: { en: "On-airport rental return free", zh: "机场租车点免费停车" } }
    ],
    meals: [],
    hotels: [
      { name: "Wing-down · → NYC", price: "—", tag: "OUT", url: "#",
        image: '',
        note: { en: "No hotel — fly out from SAN to NYC. Eight days fit in a window-seat.", zh: "无住宿 — SAN 飞纽约。八天装在一个靠窗座位里。" },
        parking: { en: "—", zh: "—" } }
    ]
  }
];

// v11 image dedup self-check — INCLUDING cross-registry (activity vs meal-card same restaurant)
(function(){
  const seen = {}; let dups = 0; const all = [];
  // Days own images
  window.DAYS.forEach(d => {
    if (d.hero_image) all.push({src: d.hero_image, where: 'day' + d.num + ' hero'});
    (d.activities||[]).forEach((a,i) => { if (a.image) all.push({src: a.image, where: 'day' + d.num + ' act' + i}); });
    (d.hotels||[]).forEach((h,i) => { if (h.image) all.push({src: h.image, where: 'day' + d.num + ' hotel' + i}); });
  });
  // Pull restaurant images for any restaurant referenced by a meal in DAYS
  if (window.RESTAURANTS) {
    const restById = {};
    window.RESTAURANTS.forEach(r => restById[r.id] = r);
    window.DAYS.forEach(d => {
      (d.meals||[]).forEach((m,i) => {
        const r = restById[m.id];
        if (r && r.img) all.push({src: r.img, where: 'day' + d.num + ' meal' + i + ' (' + r.name.en + ')'});
      });
    });
  }
  all.forEach(x => {
    if (seen[x.src]) { console.warn('TDW v11 dup', x.src.substring(0,80), 'at', x.where, 'and', seen[x.src]); dups++; }
    else seen[x.src] = x.where;
  });
  if (dups === 0) console.log('TDW v11 · ' + all.length + ' image slots (incl. meal cards), 0 duplicates ✓');
  else console.warn('TDW v11 · ' + dups + ' image dups detected — see warnings above');
})();
