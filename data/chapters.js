// Twelve Days West · v10 Chapter Data
// Source: CA_Trip_June8-15_v4.md
// Disney moved to Friday 6/12 · Day 3 = Pismo→Hollywood Sign→Santa Monica sunset coaster→Sheraton
// Day 7 ends with NYC departure (was SAN local)
// CRITICAL: every image URL is unique sitewide (no chapter / activity / hotel reuses)
window.CHAPTERS = [
  {
    id: 0, num: '00', date: '06.08', dow: { en: 'MON', zh: '周一' },
    place: { en: 'Sunnyvale', zh: '森尼维尔' },
    headline: { en: 'Touchdown', zh: '着陆' },
    day: { en: 'Day Zero', zh: '第零日' },
    overlay: 'arrival',
    prose: {
      en: [
        'A flight east, a clock turned back. SJC opens at dusk: warm tarmac, palm shadows, and the soft hum of a valley already winding down for the night.',
        'A rental SUV waits. Twenty minutes north on 101, into a hotel that smells of jasmine. Tomorrow has its own hours.'
      ],
      zh: [
        '向东的飞行，把时钟拨回。SJC 在黄昏打开：温热的停机坪、棕榈影子、一座硅谷已经入夜的低嗡。',
        '一辆租来的 SUV 在等。北上 101 二十分钟，住进一间散着茉莉气味的酒店。明天有它自己的时辰。'
      ]
    },
    card: {
      hotel: { en: 'Hyatt Regency Santa Clara', zh: 'Hyatt Regency Santa Clara' },
      meal: { en: 'In-N-Out / Saigon Seafood Harbor', zh: 'In-N-Out / Saigon Seafood Harbor' },
      moment: { en: 'Late-night drive on 101', zh: '夜驶 101' },
      url: 'https://www.hyatt.com/en-US/hotel/california/hyatt-regency-santa-clara/sccrs'
    },
    image: {
      src: 'https://images.pexels.com/photos/35120558/pexels-photo-35120558.jpeg?auto=compress&cs=tinysrgb&w=2400',
      credit: 'Bay Area illuminated skyline at night · Pexels'
    },
    pos: 'left'
  },
  {
    id: 1, num: '01', date: '06.09', dow: { en: 'TUE', zh: '周二' },
    place: { en: 'Apple Park · Stanford · SF', zh: 'Apple Park · Stanford · SF' },
    headline: { en: 'A Ring, an Arch, a Bridge', zh: '一只环 · 一道拱 · 一座桥' },
    day: { en: 'Day One', zh: '第一日' },
    overlay: 'warm',
    prose: {
      en: [
        'A morning at Apple Park, a noon at Stanford — terra-cotta arches, a Rodin garden, the fountain children walk through anyway. By the time the espresso machine at Coupa is awake, ten companies have started in the booths around us.',
        'Up to the Battery in golden hour, the towers go orange. Down through the Palace of Fine Arts and Lombard. Mission for murals + dinner. Back south to the base by 8.'
      ],
      zh: [
        '早晨在 Apple Park，正午在 Stanford——红瓦拱廊、罗丹雕塑园、孩子们照样走过的喷泉。当 Coupa 的咖啡机醒来时，周围卡座里已经诞生了十家公司。',
        '金光时分上 Battery 看桥塔变橘。下来穿过 Palace of Fine Arts 和 Lombard。Mission 看壁画 + 晚餐。八点前回到南湾基地。'
      ]
    },
    card: {
      hotel: { en: 'Hyatt Regency Santa Clara · 2nd night', zh: 'Hyatt Regency Santa Clara · 第二晚' },
      meal: { en: 'La Taquería · Mission burrito', zh: 'La Taquería · Mission 卷饼' },
      moment: { en: 'Battery Spencer · 14:45', zh: 'Battery Spencer · 14:45' },
      url: 'https://stanford.edu'
    },
    image: {
      src: 'https://images.pexels.com/photos/13633184/pexels-photo-13633184.jpeg?auto=compress&cs=tinysrgb&w=2400',
      credit: 'Apple Park aerial · Pexels'
    },
    pos: 'right'
  },
  {
    id: 2, num: '02', date: '06.10', dow: { en: 'WED', zh: '周三' },
    place: { en: 'Big Sur → Pismo Beach', zh: 'Big Sur → Pismo Beach' },
    headline: { en: 'South to the Cove', zh: '向南 · 抵达海湾' },
    day: { en: 'Day Two', zh: '第二日' },
    overlay: 'coastal',
    prose: {
      en: [
        'Highway One does not move you — it slows you. Lone Cypress, then Bixby, then McWay. The cliff meal is either Nepenthe burger or Sur House sunset. Pick one, accept the trade-off.',
        'After dark, drive south. Fog possible, signal drops. Pismo Beach by ten — the cove on one side, a wooden pier on the other, the ocean breathing through both.'
      ],
      zh: [
        '一号公路不是带你前进，是把你放慢。Lone Cypress、Bixby、McWay。崖边一餐：Nepenthe 汉堡或 Sur House 落日，二选一。',
        '入夜南下。可能有雾，信号会断。十点到 Pismo Beach——一边是海湾，一边是木码头，海洋在两侧呼吸。'
      ]
    },
    card: {
      hotel: { en: 'Inn at the Cove · Pismo Beach', zh: 'Inn at the Cove · Pismo Beach' },
      meal: { en: 'Sur House @ Alila Ventana ⭐', zh: 'Sur House @ Alila Ventana ⭐' },
      moment: { en: 'Pismo Pier under stars', zh: '星空下的 Pismo 码头' },
      url: 'https://innatthecove.com'
    },
    image: {
      src: 'https://images.unsplash.com/photo-1677743786062-66a6a705c1bb?w=2400&auto=format&fit=crop&q=80',
      credit: 'Pismo Beach pier at sunset (landscape 1.96:1) · Unsplash'
    },
    pos: 'left'
  },
  {
    id: 3, num: '03', date: '06.11', dow: { en: 'THU', zh: '周四' },
    place: { en: 'Pismo → LA → Anaheim', zh: 'Pismo → 洛杉矶 → Anaheim' },
    headline: { en: 'Sign and Coaster', zh: '招牌与过山车' },
    day: { en: 'Day Three', zh: '第三日' },
    overlay: 'haze',
    prose: {
      en: [
        'A morning walk on Pismo before the road. Lunch in Santa Barbara or Solvang. Then the city reveals itself in pieces — the Hollywood Sign at Lake Hollywood Park, the silhouette photograph everyone has but yours.',
        'By dusk, Santa Monica Pier. The West Coaster lifts at 19:45; the sun drops at 20:05; blue hour holds until 21:00. Three rides, two photographs, one ferris wheel. Then south, to the Sheraton — twelve minutes from the Disneyland gate.'
      ],
      zh: [
        '上路前在 Pismo 走一段晨海。中午 Santa Barbara 或 Solvang。城市分段揭幕——Lake Hollywood Park 的 Hollywood Sign，每个人都拥有但属于你的那张剪影。',
        '黄昏到 Santa Monica 码头。West Coaster 19:45 起步；落日 20:05；蓝调持续到 21:00。三次过山车、两张照片、一座摩天轮。然后南下 Sheraton——离迪士尼门口十二分钟。'
      ]
    },
    card: {
      hotel: { en: 'Sheraton Park Anaheim Resort', zh: 'Sheraton Park Anaheim Resort' },
      meal: { en: 'Cassia · Santa Monica · early dinner', zh: 'Cassia · Santa Monica · 早晚餐' },
      moment: { en: 'West Coaster · 20:30 blue hour', zh: 'West Coaster · 20:30 蓝调' },
      url: 'https://www.marriott.com/en-us/hotels/snape-sheraton-park-hotel-at-the-anaheim-resort/'
    },
    image: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Hollywood_Sign_%28Zuschnitt%29.jpg/3840px-Hollywood_Sign_%28Zuschnitt%29.jpg',
      credit: 'Hollywood Sign · Wikipedia 4K'
    },
    pos: 'right'
  },
  {
    id: 4, num: '04', date: '06.12', dow: { en: 'FRI', zh: '周五' },
    place: { en: 'Disneyland Park · Anaheim', zh: '迪士尼乐园 · Anaheim' },
    headline: { en: 'A Castle Day', zh: '城堡的一天' },
    day: { en: 'Day Four', zh: '第四日' },
    overlay: 'haze',
    prose: {
      en: [
        'Eight at the gate. Rope drop sends you straight to Galaxy\'s Edge — Rise of the Resistance before the line learns the day. Pirates at noon for the AC. Indiana Jones because Walt liked it. Dole Whip whenever you can.',
        'By twenty-one the parade lights up Main Street; by twenty-two the fireworks come. From the train-station angle, looking back, the castle has eight sides.'
      ],
      zh: [
        '八点到门口。开园直冲 Galaxy\'s Edge — Rise of the Resistance 在排队学会今天之前。中午 Pirates 躲空调。Indiana Jones 因为 Walt 喜欢。Dole Whip 看见就吃。',
        '二十一点 Main Street Electrical Parade；二十二点烟花。从火车站机位回看，城堡有八面。'
      ]
    },
    card: {
      hotel: { en: 'Sheraton Park Anaheim · 2nd night', zh: 'Sheraton Park · 第二晚' },
      meal: { en: 'Carthay Circle (DCA, sit-down)', zh: 'Carthay Circle（DCA · 正餐）' },
      moment: { en: 'Wondrous Journeys · 22:30', zh: 'Wondrous Journeys · 22:30' },
      url: 'https://disneyland.disney.go.com/'
    },
    image: {
      src: 'https://images.pexels.com/photos/30545312/pexels-photo-30545312.jpeg?auto=compress&cs=tinysrgb&w=2400',
      credit: 'Sleeping Beauty Castle · fireworks · Pexels'
    },
    pos: 'left'
  },
  {
    id: 5, num: '05', date: '06.13', dow: { en: 'SAT', zh: '周六' },
    place: { en: 'Anaheim → LA → La Jolla', zh: 'Anaheim → LA → La Jolla' },
    headline: { en: 'Glass and Bunker Hill', zh: '玻璃与 Bunker Hill' },
    day: { en: 'Day Five', zh: '第五日' },
    overlay: 'golden',
    prose: {
      en: [
        'A leisurely Sheraton breakfast, then DTLA. Eggslut at Grand Central Market — order The Slut. Up Angels Flight for one dollar. Frank Gehry\'s silver sails next door, blinding at noon.',
        'Then south on the I-5. Two hours, twenty minutes. The Lodge at Torrey Pines smells of pine and ocean — they meet on the back patio. Tonight: George\'s at the Cove, Ocean Terrace, the sun setting straight into the Pacific.'
      ],
      zh: [
        'Sheraton 从容早餐，然后 DTLA。Grand Central Market 吃 Eggslut——点 The Slut。Angels Flight 上行 1 美元。隔壁 Frank Gehry 的银帆中午刺眼。',
        '然后 I-5 南下。两小时二十分。Lodge at Torrey Pines 闻起来是松和海——两者在后院汇合。今晚：George\'s at the Cove，Ocean Terrace，落日直插太平洋。'
      ]
    },
    card: {
      hotel: { en: 'The Lodge at Torrey Pines', zh: 'The Lodge at Torrey Pines' },
      meal: { en: "George's at the Cove · Ocean Terrace", zh: "George's at the Cove · Ocean Terrace" },
      moment: { en: 'Disney Concert Hall · noon glare', zh: 'Disney Concert Hall · 正午刺眼' },
      url: 'https://www.lodgetorreypines.com'
    },
    image: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Grand_central_market.jpg',
      credit: 'Grand Central Market · Wikipedia (DTLA)'
    },
    pos: 'right'
  },
  {
    id: 6, num: '06', date: '06.14', dow: { en: 'SUN', zh: '周日' },
    place: { en: 'La Jolla + Balboa', zh: 'La Jolla + Balboa' },
    headline: { en: 'Caves and a Spanish Plaza', zh: '海洞与西班牙广场' },
    day: { en: 'Day Six', zh: '第六日' },
    overlay: 'cyan',
    prose: {
      en: [
        'Orange kayaks at nine, water clear enough to count fish. Through the seven caves, past a sea-lion that looks bored of being photographed. The Cottage at eleven — crab cake eggs Benedict, a forty-minute wait, worth it.',
        'Afternoon at Balboa Park. Spanish Village colors, Botanical Building lattice shadow on the lily pond, a museum walk. Sunny Jim\'s after dark for the wooden staircase down. Steak at Born and Raised.'
      ],
      zh: [
        '九点橘色皮划艇，水清得能数鱼。穿过七个海洞，路过一只看起来对被拍腻了的海狮。十一点 The Cottage——crab cake eggs benedict，等四十分钟，值。',
        '下午 Balboa Park。Spanish Village 的颜色、Botanical Building 在莲花池上的格栅阴影、一段博物馆漫步。Sunny Jim\'s 入夜走木楼梯下海洞。Born and Raised 牛排。'
      ]
    },
    card: {
      hotel: { en: 'Lodge at Torrey Pines · 2nd night', zh: 'Lodge at Torrey Pines · 第二晚' },
      meal: { en: 'Born and Raised · tableside steak', zh: 'Born and Raised · 桌边切牛排' },
      moment: { en: 'Botanical Building · lattice + lilies', zh: 'Botanical Building · 格栅 + 莲花' },
      url: 'https://everydaycalifornia.com'
    },
    image: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/5/59/El_Prado_Balboa_Park_2.jpg',
      credit: 'El Prado · Balboa Park · Wikipedia'
    },
    pos: 'left'
  },
  {
    id: 7, num: '07', date: '06.15', dow: { en: 'MON', zh: '周一' },
    place: { en: 'Mt. Woodson → SAN → NYC', zh: 'Mt. Woodson → SAN → NYC' },
    headline: { en: 'Last Slab, Last Light', zh: '最后的岩板 · 最后的光' },
    day: { en: 'Day Seven', zh: '第七日' },
    overlay: 'farewell',
    prose: {
      en: [
        'Wake at five-thirty. Drive to Mt. Woodson before the sun finds the ridge. The slab pose at the top is THE photo. Three hours up and back.',
        'Brunch in La Jolla, then SAN by one. New York that night — different ocean, different time-zone, same window seat. Eight days fit in it perfectly.'
      ],
      zh: [
        '五点半起。日出之前到 Mt. Woodson。岩板上的姿势就是 THE 照片。三小时往返。',
        'La Jolla brunch，然后一点到 SAN。当晚到纽约——另一片海洋、另一个时区，同一个靠窗座位。八天装得正好。'
      ]
    },
    card: {
      hotel: { en: 'Wing-down · → NYC', zh: '降落 · → 纽约' },
      meal: { en: 'Whisknladle · La Jolla brunch', zh: 'Whisknladle · La Jolla brunch' },
      moment: { en: 'Slab pose · 08:30', zh: '岩板留影 · 08:30' },
      url: '#'
    },
    image: {
      src: 'images/heroes/potato-chip-rock.png',
      credit: 'Potato Chip Rock · 用户私藏 (小红书审美)'
    },
    pos: 'right'
  }
];
