// Twelve Days West · v6 Restaurant Data
// Source: CA_Trip_May8-15.md
// Every image is a verified-loading cinematic Unsplash food photo.
// Each photo URL appears EXACTLY ONCE. Console-log dedup self-check on load.
window.RESTAURANTS = [
  // ───── BAY AREA · 12 ─────
  { id: 1, name: { en: "In-N-Out Burger", zh: "In-N-Out Burger" }, city: "Mountain View", region: "sf", price: "$", tag: "hype", per: 12, type: { en: "Animal Style · the icon", zh: "Animal Style · 加州图腾" }, url: "https://www.in-n-out.com",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&auto=format&fit=crop&q=80" },
  { id: 2, name: { en: "Saigon Seafood Harbor", zh: "Saigon Seafood Harbor" }, city: "Sunnyvale", region: "sf", price: "$$", tag: "casual", per: 35, type: { en: "Live-tank Vietnamese seafood", zh: "活水池越南海鲜" }, url: "#",
    img: "https://images.unsplash.com/photo-1666380510734-c81855f0afdb?w=1200&auto=format&fit=crop&q=80" },
  { id: 3, name: { en: "Hong Kong Lounge II", zh: "鸿星海鲜酒家" }, city: "San Francisco", region: "sf", price: "$$", tag: "must", per: 45, type: { en: "Dim sum · Geary St", zh: "粤式点心 · Geary St" }, url: "#",
    img: "https://images.unsplash.com/photo-1523905330026-b8bd1f5f320e?w=1200&auto=format&fit=crop&q=80" },
  { id: 4, name: { en: "Z & Y Bistro", zh: "Z & Y Bistro" }, city: "San Francisco", region: "sf", price: "$$", tag: "must", per: 60, type: { en: "Sichuan · Chinatown", zh: "川菜 · 中国城" }, url: "#",
    img: "https://images.unsplash.com/photo-1559667709-eabb5b50117a?w=1200&auto=format&fit=crop&q=80" },
  { id: 5, name: { en: "Kang Ho Dong Baekjeong", zh: "姜虎东 白丁烤肉" }, city: "Santa Clara", region: "sf", price: "$$$", tag: "must", per: 75, type: { en: "Korean BBQ · destination", zh: "韩式烤肉 · 目的地" }, url: "#",
    img: "https://images.unsplash.com/photo-1586058584825-c1e87ed735b4?w=1200&auto=format&fit=crop&q=80" },
  { id: 6, name: { en: "Chez Panisse", zh: "Chez Panisse" }, city: "Berkeley", region: "sf", price: "$$$", tag: "must", per: 150, type: { en: "Alice Waters · California cuisine", zh: "Alice Waters · 加州料理" }, url: "https://www.chezpanisse.com",
    img: "https://images.unsplash.com/photo-1722252996245-7da018114a7b?w=1200&auto=format&fit=crop&q=80" },
  { id: 7, name: { en: "La Taquería", zh: "La Taquería" }, city: "San Francisco", region: "sf", price: "$", tag: "hype", per: 18, type: { en: "Mission burrito", zh: "Mission 卷饼" }, url: "#",
    img: "https://images.unsplash.com/photo-1707604341704-74abdc25e52a?w=1200&auto=format&fit=crop&q=80" },
  { id: 8, name: { en: "Swan Oyster Depot", zh: "Swan Oyster Depot" }, city: "San Francisco", region: "sf", price: "$$", tag: "hype", per: 50, type: { en: "Counter-only seafood", zh: "吧台海鲜 · 唯坐吧" }, url: "#",
    img: "https://images.unsplash.com/photo-1693687900895-489b2d0d5a84?w=1200&auto=format&fit=crop&q=80" },
  { id: 9, name: { en: "House of Prime Rib", zh: "House of Prime Rib" }, city: "San Francisco", region: "sf", price: "$$$", tag: "must", per: 90, type: { en: "Tableside roast cart", zh: "桌边烤肉车" }, url: "https://www.houseofprimerib.net",
    img: "https://images.unsplash.com/photo-1706650616334-97875fae8521?w=1200&auto=format&fit=crop&q=80" },
  { id: 10, name: { en: "Boichik Bagels", zh: "Boichik Bagels" }, city: "Berkeley", region: "sf", price: "$", tag: "casual", per: 14, type: { en: "NYC-style boil-and-bake", zh: "纽约式煮烤贝果" }, url: "https://boichikbagels.com",
    img: "https://images.unsplash.com/photo-1604632910793-c0601f361b34?w=1200&auto=format&fit=crop&q=80" },
  { id: 11, name: { en: "Cheese Board Pizza", zh: "Cheese Board Pizza" }, city: "Berkeley", region: "sf", price: "$", tag: "casual", per: 20, type: { en: "Daily-change collective slice", zh: "每日一种合作社披萨" }, url: "https://cheeseboardcollective.coop",
    img: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1200&auto=format&fit=crop&q=80" },
  { id: 12, name: { en: "Izakaya Mai", zh: "Izakaya Mai" }, city: "San Mateo", region: "sf", price: "$$", tag: "casual", per: 55, type: { en: "Late-night izakaya", zh: "深夜居酒屋" }, url: "#",
    img: "https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=1200&auto=format&fit=crop&q=80" },

  // ───── COAST · 4 ─────
  { id: 13, name: { en: "Old Fisherman's Grotto", zh: "Old Fisherman's Grotto" }, city: "Monterey", region: "coast", price: "$$", tag: "casual", per: 38, type: { en: "Clam chowder bowl", zh: "酸面包蛤蜊汤碗" }, url: "https://oldfishermansgrotto.com",
    img: "https://images.unsplash.com/photo-1751298467221-bb1b0d298101?w=1200&auto=format&fit=crop&q=80" },
  { id: 14, name: { en: "The Sur House @ Alila Ventana", zh: "Sur House @ Alila Ventana ⭐" }, city: "Big Sur", region: "coast", price: "$$$", tag: "must", per: 180, type: { en: "270° ocean terrace · sunset", zh: "270° 山海露台 · 落日" }, url: "https://www.aubergeresorts.com/ventana/dine",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&auto=format&fit=crop&q=80" },
  { id: 15, name: { en: "Nepenthe", zh: "Nepenthe" }, city: "Big Sur", region: "coast", price: "$$", tag: "casual", per: 60, type: { en: "Cliff-edge view dining", zh: "崖边视角餐厅" }, url: "https://www.nepenthe.com",
    img: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1200&auto=format&fit=crop&q=80" },
  { id: 16, name: { en: "Mad & Vin · Solvang", zh: "Mad & Vin · Solvang" }, city: "Solvang", region: "coast", price: "$$", tag: "casual", per: 50, type: { en: "Nordic-Cal · Hotel Landsby", zh: "北欧加州融合 · Hotel Landsby" }, url: "#",
    img: "https://images.unsplash.com/photo-1622880833523-7cf1c0bd4296?w=1200&auto=format&fit=crop&q=80" },

  // ───── LA · 11 ─────
  { id: 17, name: { en: "Eggslut", zh: "Eggslut" }, city: "Los Angeles", region: "la", price: "$", tag: "hype", per: 16, type: { en: "Grand Central Market · The Slut", zh: "Grand Central Market · The Slut" }, url: "https://eggslut.com",
    img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=1200&auto=format&fit=crop&q=80" },
  { id: 18, name: { en: "Howlin' Ray's", zh: "Howlin' Ray's" }, city: "Los Angeles", region: "la", price: "$", tag: "hype", per: 25, type: { en: "Hot chicken queue · Chinatown", zh: "热鸡排队 · 中国城" }, url: "https://www.howlinrays.com",
    img: "https://images.unsplash.com/photo-1633945488458-f8cc1f3a0144?w=1200&auto=format&fit=crop&q=80" },
  { id: 19, name: { en: "Bestia", zh: "Bestia" }, city: "Los Angeles", region: "la", price: "$$$", tag: "must", per: 110, type: { en: "Italian · Arts District (book ahead)", zh: "意餐 · Arts District（提前订）" }, url: "https://resy.com",
    img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200&auto=format&fit=crop&q=80" },
  { id: 20, name: { en: "République", zh: "République" }, city: "Los Angeles", region: "la", price: "$$", tag: "must", per: 65, type: { en: "French brunch · La Brea", zh: "法式 brunch · La Brea" }, url: "https://resy.com",
    img: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=1200&auto=format&fit=crop&q=80" },
  { id: 21, name: { en: "Park's BBQ", zh: "Park's BBQ" }, city: "Los Angeles", region: "la", price: "$$$", tag: "must", per: 80, type: { en: "Koreatown · prime cuts", zh: "韩国城 · 高级肉" }, url: "#",
    img: "https://images.unsplash.com/photo-1632558610168-8377309e34c7?w=1200&auto=format&fit=crop&q=80" },
  { id: 22, name: { en: "Bottega Louie", zh: "Bottega Louie" }, city: "Los Angeles", region: "la", price: "$$", tag: "hype", per: 55, type: { en: "Macaron tower · DTLA", zh: "马卡龙塔 · DTLA" }, url: "https://bottegalouie.com",
    img: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=1200&auto=format&fit=crop&q=80" },
  { id: 23, name: { en: "Pink's Hot Dogs", zh: "Pink's Hot Dogs" }, city: "Los Angeles", region: "la", price: "$", tag: "hype", per: 12, type: { en: "1939 stand on La Brea", zh: "1939 老牌街边店" }, url: "https://pinkshollywood.com",
    img: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=1200&auto=format&fit=crop&q=80" },
  { id: 24, name: { en: "Roscoe's Chicken & Waffles", zh: "Roscoe's 炸鸡华夫" }, city: "Los Angeles", region: "la", price: "$", tag: "hype", per: 22, type: { en: "Soul-food classic", zh: "Soul-food 经典" }, url: "https://www.roscoeschickenandwaffles.com",
    img: "https://images.unsplash.com/photo-1725210338021-aa5dfff76eae?w=1200&auto=format&fit=crop&q=80" },
  { id: 25, name: { en: "Sushi Gen", zh: "Sushi Gen" }, city: "Los Angeles", region: "la", price: "$$$", tag: "must", per: 90, type: { en: "Little Tokyo · sashimi lunch", zh: "小东京 · 刺身午餐" }, url: "#",
    img: "https://images.unsplash.com/photo-1594326072733-b69353a4bccf?w=1200&auto=format&fit=crop&q=80" },
  { id: 26, name: { en: "The Butcher's Daughter", zh: "The Butcher's Daughter" }, city: "Venice", region: "la", price: "$$", tag: "casual", per: 45, type: { en: "Plant-based · Abbot Kinney", zh: "植物本位 · Abbot Kinney" }, url: "https://thebutchersdaughter.com",
    img: "https://images.unsplash.com/photo-1651014674348-aa5f6fea59de?w=1200&auto=format&fit=crop&q=80" },
  { id: 27, name: { en: "Mama Shelter Rooftop", zh: "Mama Shelter 屋顶酒吧" }, city: "Hollywood", region: "la", price: "$$", tag: "casual", per: 50, type: { en: "Rooftop bar · sunset over LA", zh: "屋顶酒吧 · LA 落日" }, url: "https://mamashelter.com/los-angeles",
    img: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1200&auto=format&fit=crop&q=80" },

  // ───── SAN DIEGO · 11 ─────
  { id: 28, name: { en: "The Cottage La Jolla", zh: "The Cottage La Jolla" }, city: "La Jolla", region: "sd", price: "$$", tag: "casual", per: 35, type: { en: "Brunch · cottage patio · crab cake eggs benedict", zh: "Brunch · 院落露台 · 蟹肉 eggs benedict" }, url: "https://cottagelajolla.com",
    img: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=1200&auto=format&fit=crop&q=80" },
  { id: 29, name: { en: "George's at the Cove", zh: "George's at the Cove" }, city: "La Jolla", region: "sd", price: "$$$", tag: "must", per: 110, type: { en: "Modern Ocean Terrace", zh: "现代 Ocean Terrace 海景" }, url: "https://www.georgesatthecove.com",
    img: "https://images.unsplash.com/photo-1565895405127-481853366cf8?w=1200&auto=format&fit=crop&q=80" },
  { id: 30, name: { en: "The Marine Room", zh: "The Marine Room" }, city: "La Jolla", region: "sd", price: "$$$", tag: "must", per: 130, type: { en: "Surf hits the windows · since 1941", zh: "海浪拍窗 · 1941 至今" }, url: "https://www.marineroom.com",
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&auto=format&fit=crop&q=80" },
  { id: 31, name: { en: "Born and Raised", zh: "Born and Raised" }, city: "San Diego", region: "sd", price: "$$$", tag: "must", per: 150, type: { en: "Art-Deco steak · Little Italy · tableside Negroni cart", zh: "Art Deco 牛排 · Little Italy · 桌边 Negroni 推车" }, url: "https://bornandraisedsteak.com",
    img: "https://images.unsplash.com/photo-1574096079513-d8259312b785?w=1200&auto=format&fit=crop&q=80" },
  { id: 32, name: { en: "Cesarina", zh: "Cesarina" }, city: "San Diego", region: "sd", price: "$$$", tag: "must", per: 80, type: { en: "Roman nonna pasta · Point Loma", zh: "罗马奶奶手作 · Point Loma" }, url: "https://cesarinaristorante.com",
    img: "https://images.unsplash.com/photo-1638866281450-3933540af86a?w=1200&auto=format&fit=crop&q=80" },
  { id: 33, name: { en: "Hodad's Ocean Beach", zh: "Hodad's Ocean Beach" }, city: "San Diego", region: "sd", price: "$", tag: "hype", per: 20, type: { en: "Bourdain-approved burger", zh: "Bourdain 推荐汉堡" }, url: "https://hodadies.com",
    img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1200&auto=format&fit=crop&q=80" },
  { id: 34, name: { en: "Phil's BBQ", zh: "Phil's BBQ" }, city: "San Diego", region: "sd", price: "$$", tag: "hype", per: 30, type: { en: "Largest BBQ in SD · ribs", zh: "SD 最大 BBQ · 烤排骨" }, url: "https://philsbbq.com",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&auto=format&fit=crop&q=80" },
  { id: 35, name: { en: "Tacos El Gordo", zh: "Tacos El Gordo" }, city: "San Diego", region: "sd", price: "$", tag: "hype", per: 15, type: { en: "Tijuana-style adobada", zh: "Tijuana 风 adobada" }, url: "https://tacoselgordobc.com",
    img: "https://images.unsplash.com/photo-1707603571504-86c1ea50903e?w=1200&auto=format&fit=crop&q=80" },
  { id: 36, name: { en: "Las Cuatro Milpas", zh: "Las Cuatro Milpas" }, city: "San Diego", region: "sd", price: "$", tag: "casual", per: 12, type: { en: "Barrio Logan · since 1933", zh: "Barrio Logan · 1933 至今" }, url: "#",
    img: "https://images.unsplash.com/photo-1709433421859-2ecb831b6eb3?w=1200&auto=format&fit=crop&q=80" },
  { id: 37, name: { en: "Stone Brewing", zh: "Stone Brewing" }, city: "Escondido", region: "sd", price: "$$", tag: "casual", per: 40, type: { en: "Original brewery · gardens", zh: "原始酿酒厂 · 庭院" }, url: "https://www.stonebrewing.com",
    img: "https://images.unsplash.com/photo-1623408859815-22534357b3db?w=1200&auto=format&fit=crop&q=80" },
  { id: 38, name: { en: "False Idol Tiki Bar", zh: "False Idol Tiki Bar" }, city: "San Diego", region: "sd", price: "$$", tag: "must", per: 25, type: { en: "Speakeasy · volcano cocktail", zh: "Speakeasy · 火山鸡尾酒" }, url: "https://falseidoltiki.com",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1200&auto=format&fit=crop&q=80" }
];

// Dedup self-check
(function(){
  const seen = {}; let dups = 0;
  window.RESTAURANTS.forEach(r => {
    if (seen[r.img]) { console.warn('TDW dup', r.img, 'on', r.id, 'and', seen[r.img]); dups++; }
    else seen[r.img] = r.id;
  });
  if (dups === 0) console.log('TDW v6 · ' + window.RESTAURANTS.length + ' restaurants, 0 image duplicates ✓');
})();
