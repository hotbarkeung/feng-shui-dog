/* ============================================================
   Wealth Compass — i18n.js
   Translation dictionary (English ↔ Traditional Chinese 繁體中文)
   Loaded BEFORE script.js so the t() helper is available globally.
   ============================================================ */

const I18N = {
  en: {
    // ---- Page meta ----
    "page.title": "Wealth Compass — Year of the Dog",
    "page.description": "Interactive Feng Shui wealth compass tuned for Year of the Dog people. Find your personal wealth sectors and place your Money Frog, Wealth Ship, and Dog figurine with confidence.",

    // ---- Header ----
    "brand.name": "Wealth Compass",
    "brand.sub": "旺財羅盤",
    "nav.zodiac": "Zodiac",
    "nav.kua": "Kua",
    "nav.compass": "Compass",
    "nav.placements": "Placements",
    "lang.toggle": "中文",
    "lang.toggle.aria": "Switch to Traditional Chinese",

    // ---- Hero ----
    "hero.eyebrow": "Year of the Dog · 戌 · Earth Dog · Yang",
    "hero.title.line1": "Your wealth corners,",
    "hero.title.line2_a": "tuned to the ",
    "hero.title.line2_em": "Year of the Dog",
    "hero.title.line2_b": ".",
    "hero.lede": "A precision Luo Pan that reads any of the twelve zodiac signs — your fixed direction, your triangle of affinity, your personal best wealth corner, and how 2026 (Year of the Dog) affects you. Dog natives get a primary spotlight; everyone else gets a personalized overlay.",
    "hero.meta.dog": "<b>307.5°–337.5°</b> · Primary Dog sector (NW)",
    "hero.meta.horse": "<b>157.5°–187.5°</b> · Horse ally (S)",
    "hero.meta.tiger": "<b>37.5°–67.5°</b> · Tiger ally (NE)",
    "hero.meta.se": "<b>112.5°–157.5°</b> · Southeast wealth",

    // ---- Calculator panel ----
    "calc.step": "01",
    "calc.heading": "Confirm your zodiac",
    "calc.intro": "The Chinese zodiac year changes on the Lunar New Year, not January 1. Enter your birth date and local time so we resolve borderline cases correctly.",
    "calc.label.date": "Birth date",
    "calc.label.time": "Birth time",
    "calc.hint.time": "(local, sharpens hour pillar)",
    "calc.label.gender": "Gender",
    "calc.hint.gender": "(needed for Kua)",
    "calc.gender.male": "Male",
    "calc.gender.female": "Female",
    "calc.btn.submit": "Reveal my sign",
    "calc.btn.example": "Try 1982",
    "calc.alert.noDate": "Please enter your birth date.",
    "calc.alert.outOfRange": "Birth year is outside the supported range (1900–2050).",

    // ---- Kua panel ----
    "kua.step": "02",
    "kua.heading": "Your Kua number",
    "kua.intro": "The Kua (八宅 / Eight Mansions) splits people into two groups — East and West — each with four auspicious and four inauspicious directions. We compute it from the same birth date you entered above. Sit, work, and sleep facing your <em>Sheng Chi</em> direction whenever possible.",
    "kua.empty": "Enter your birth date in step 01 to compute your Kua number.",
    "kua.youAre": "You are Kua",
    "kua.group.east": "East group",
    "kua.group.west": "West group",
    "kua.group.east.label": "East",
    "kua.group.west.label": "West",
    "kua.note.east": "East-group homes face N, S, E, or SE. Sleep with your head pointed toward your <em>Tian Yi</em> direction; sit at work facing your <em>Sheng Chi</em>.",
    "kua.note.west": "West-group homes face NE, NW, SW, or W. Sleep with your head pointed toward your <em>Tian Yi</em> direction; sit at work facing your <em>Sheng Chi</em>.",
    "kua.computedFor.male": "Computed for <b>male</b> born in Chinese year",
    "kua.computedFor.female": "Computed for <b>female</b> born in Chinese year",
    "kua.computedTail": ". Toggle <em>My Kua directions</em> on the compass above to see them overlaid on the dial.",
    "kua.col.good": "Four auspicious directions",
    "kua.col.bad": "Four inauspicious directions",

    // ---- Compass panel ----
    "compass.step": "03",
    "compass.heading": "Your wealth Luo Pan",
    "compass.intro": "Stand at the center of your home or office, face away from the wall, and align <b>0° / North</b> with your actual north (use any phone compass app). The highlighted rings are where to channel wealth chi.",
    "compass.toggle.dog": "Dog wealth sectors",
    "compass.toggle.kua": "My Kua directions",
    "compass.toggle.stars": "2026 Flying Stars",
    "compass.btn.pdf": "Print cheat sheet",
    "compass.btn.clear": "Clear my data",
    "compass.btn.clear.aria": "Clear all entered birth data and reset the page",
    "compass.clear.confirm": "Clear your birth data and reset the page? This removes everything you entered so the next person sees a blank form.",
    "compass.heading.label": "Compass heading",
    "compass.facing": "FACING",
    "compass.legend.title": "Sector legend",
    "compass.legend.sub": "By default the Luo Pan shows the <b>Dog-year reference set</b>. Once you enter your birth date above, the gold and green arcs re-tune to <b>your</b> sign’s primary corner and trine allies.",
    "compass.legend.primary.title": "Primary corner",
    "compass.legend.primary.desc": "Your own zodiac’s 30° sector — anchor your wealth enhancers here.",
    "compass.legend.allies.title": "Trine allies (san he)",
    "compass.legend.allies.desc": "The two signs four positions away from yours. Reinforce the primary corner.",
    "compass.legend.se.title": "Southeast · 112.5°–157.5°",
    "compass.legend.se.desc": "Universal wealth corner. Active for everyone, every year.",
    "compass.legend.clash.title": "Clash sector (chong)",
    "compass.legend.clash.desc": "The sign 180° opposite yours. Keep tidy, avoid heavy activation.",
    "compass.legend.note": "The Luo Pan is divided into 24 mountains of 15° each. Each animal owns 30° (two mountains).",

    // ---- Flying Stars panel ----
    "stars.step": "04",
    "stars.heading": "2026 Flying Stars · Year of the Fire Horse",
    "stars.intro": "The annual stars (流年飛星) move each Lunar New Year, energising and afflicting the eight palaces of your home. 2026 is governed by Star <b>3 Jade</b> at center. The grid below maps every star to its compass palace — boost the wealth stars, cure the misfortune ones.",
    "stars.legend.title": "Reading the stars",
    "stars.cell.center": "Center",
    "stars.row.8": ["<b>White · NW (Dog)</b>", "Wealth, prosperity, fortune. <em>Activate this palace</em> — your primary Dog sector is <b>doubly powered</b> in 2026. Place gold ingots, citrine, and the Money Frog here."],
    "stars.row.9": ["<b>Purple · W</b>", "Future wealth and joy. Add red, light, or movement — a salt-water lamp works well."],
    "stars.row.1": ["<b>White · NE (Tiger)</b>", "Career and scholarship. Your Tiger ally palace; pair with a small water feature for promotion luck."],
    "stars.row.4": ["<b>Green · E</b>", "Romance and academic. Wood element — four bamboo stalks or a writing desk."],
    "stars.row.6": ["<b>White · N</b>", "Heavenly help. Useful but quiet — don’t over-stimulate."],
    "stars.row.2": ["<b>Black · SE</b>", "Illness star. <em>Caution</em> — the universal SE wealth area is afflicted in 2026. Cure with metal: a six-rod metal windchime or copper wulou."],
    "stars.row.5": ["<b>Yellow · S (Horse)</b>", "Misfortune star — the worst of the year. Your Horse ally palace is afflicted. <em>Cure heavily</em> with a metal six-rod chime; avoid renovation, drilling, or red."],
    "stars.row.7": ["<b>Red · SW</b>", "Robbery and betrayal. Place a still water bowl with three coins. Avoid sharp metals here."],
    "stars.row.3": ["<b>Jade · Center</b>", "Quarrel star at center this year. Keep the heart of the home calm — burn red candles only briefly, prefer warm light."],

    // ---- Placements panel ----
    "placements.step": "05",
    "placements.heading": "Activating the sectors",
    "placements.intro": "Three classic enhancers, placed with intent. Each card includes the heading range and the cure's correct orientation.",
    "placements.frog.title": "Three-Legged Money Frog",
    "placements.frog.tag": "金蟾 · Chan Chu",
    "placements.frog.list": [
      "<b>Place at:</b> diagonal corner from the front door, inside the home looking <em>inward</em>.",
      "<b>For Dog people:</b> activate the <b>NW Dog sector (307.5°–337.5°)</b> by placing the frog facing southeast into the room.",
      "<b>Coin in mouth</b> by day; remove at night so wealth \"rests\" inside the home.",
      "<b>Avoid:</b> bathrooms, kitchens, bedrooms, and pointing it directly at the front door."
    ],
    "placements.frog.list.personal": [
      "<b>Place at:</b> diagonal corner from the front door, inside the home looking <em>inward</em>.",
      "<b>For {animal} people:</b> activate your <b>{fixed} {animal} sector ({range})</b> by placing the frog there, facing inward into the room.",
      "<b>Coin in mouth</b> by day; remove at night so wealth \"rests\" inside the home.",
      "<b>Avoid:</b> bathrooms, kitchens, bedrooms, and pointing it directly at the front door."
    ],
    "placements.ship.title": "Wealth Ship",
    "placements.ship.tag": "招財船 · sailing inward",
    "placements.ship.list": [
      "<b>Bow points inward</b> — never out of the door or window. Wealth must arrive, not depart.",
      "<b>For Dog people:</b> dock it in the <b>Tiger ally sector (NE, 37.5°–67.5°)</b> so the bow points toward your NW Dog seat.",
      "<b>Load the deck</b> with gold ingots, coins tied in red string, and a small citrine cluster.",
      "<b>Best timing:</b> activate on the 1st and 15th of the lunar month with a clean cloth."
    ],
    "placements.ship.list.personal": [
      "<b>Bow points inward</b> — never out of the door or window. Wealth must arrive, not depart.",
      "<b>For {animal} people:</b> dock it in your <b>{ally1} ally sector ({ally1Fixed}, {ally1Range})</b> so the bow points toward your {fixed} {animal} seat.",
      "<b>Load the deck</b> with gold ingots, coins tied in red string, and a small citrine cluster.",
      "<b>Best timing:</b> activate on the 1st and 15th of the lunar month with a clean cloth."
    ],
    "placements.dog.title": "Dog Figurine",
    "placements.dog.tag": "本命戌 · the self star",
    "placements.dog.list": [
      "<b>Primary placement:</b> the <b>NW Dog sector (307.5°–337.5°)</b> of your living room or office.",
      "Choose <b>metal or earth-toned ceramic</b> — both elements support the Earth Dog.",
      "Pair with a small <b>quartz cluster</b> or a Tiger pendant to seal the triangle of affinity.",
      "Refresh annually before Lunar New Year with a wipe of pomelo leaf water."
    ],
    "placements.figurine.title": "{animal} Figurine",
    "placements.figurine.tag": "本命{branch} · the self star",
    "placements.figurine.list.personal": [
      "<b>Primary placement:</b> the <b>{fixed} {animal} sector ({range})</b> of your living room or office.",
      "Choose <b>metal or earth-toned ceramic</b> — grounding finishes for steady wealth chi.",
      "Pair with a small <b>quartz cluster</b> or a {ally1} or {ally2} pendant to seal your {trine} triangle of affinity.",
      "Refresh annually before Lunar New Year with a wipe of pomelo leaf water."
    ],

    // ---- Tips panel ----
    "tips.step": "06",
    "tips.heading": "Reading the compass correctly",
    "tips.list": [
      "<b>Find true center.</b> Stand in the geometric middle of the home. Apartments use the floor's centroid; irregular shapes use the largest enclosed rectangle.",
      "<b>Use a real compass.</b> Phone compass apps work — calibrate by drawing a figure-8 first. Hold flat, away from laptops and speakers.",
      "<b>Face away from a wall.</b> Sight along your home's longest axis. The reading on the front of the compass is your facing direction.",
      "<b>Map the sectors.</b> The wheel above is fixed to magnetic north. Rotate the dial above so 0° lines up with your reading; the highlighted arcs now show where in your room to place each cure.",
      "<b>Avoid the Dragon clash zone.</b> 112.5°–127.5° (the first slice of SE) is a low-friction conflict for Dog natives — keep it tidy, don't load it with metal."
    ],

    // ---- Footer ----
    "footer.disclaimer": "Built as a guided Luo Pan. Feng Shui is an interpretive practice — use this tool as a structured starting point, not a guarantee.",
    "footer.copy": "© Wealth Compass · 旺財羅盤",

    // ---- Zodiac result (dynamic) ----
    "result.lny.crossed": "Your birth date falls <b>before</b> Lunar New Year ({lny}), so your Chinese year is <b>{year}</b>, not the Gregorian birth year.",
    "result.lny.normal": "Lunar New Year for {year}: {lny}.",
    "result.row.branch": "Earthly Branch",
    "result.row.stem": "Heavenly Stem",
    "result.row.hour": "Hour Pillar",
    "result.row.fixed": "Fixed Direction",
    "result.row.personal": "Personal Wealth",
    "result.row.universal": "Universal Wealth",
    "result.row.universal.value": "Southeast (112.5°–157.5°)",
    "result.youAre": "You are",
    "result.primarySector": "Your <b>primary sector</b> is the <b>{fixed} {animal} corner</b> at <b>{range}</b>. Place your wealth enhancers here, with the universal SE corner (112.5°–157.5°) as a second anchor.",
    "result.trineLine": "Your <b>{trine} triangle of affinity</b> joins <b>{self}</b> with <b>{a1}</b> ({a1Fixed} · {a1Deg}°) and <b>{a2}</b> ({a2Fixed} · {a2Deg}°). Activate all three corners plus the universal Southeast for compounding wealth.",
    "result.standing.pill": "2026 · Year of the Dog",

    // ---- Animal names ----
    "animal.Rat": "Rat",
    "animal.Ox": "Ox",
    "animal.Tiger": "Tiger",
    "animal.Rabbit": "Rabbit",
    "animal.Dragon": "Dragon",
    "animal.Snake": "Snake",
    "animal.Horse": "Horse",
    "animal.Goat": "Goat",
    "animal.Monkey": "Monkey",
    "animal.Rooster": "Rooster",
    "animal.Dog": "Dog",
    "animal.Pig": "Pig",

    // ---- Direction names ----
    // Short-code keys (for KUA/Flying Stars: "NE", "NW", etc.)
    "dir.N": "North", "dir.NE": "Northeast", "dir.E": "East", "dir.SE": "Southeast",
    "dir.S": "South", "dir.SW": "Southwest", "dir.W": "West", "dir.NW": "Northwest",
    "dir.NNE": "NNE", "dir.ENE": "ENE", "dir.ESE": "ESE", "dir.SSE": "SSE",
    "dir.SSW": "SSW", "dir.WSW": "WSW", "dir.WNW": "WNW", "dir.NNW": "NNW",
    // Full-name keys (used by zodiac data fixed/wealthDir which spells them out)
    "dir.North": "North", "dir.Northeast": "Northeast", "dir.East": "East", "dir.Southeast": "Southeast",
    "dir.South": "South", "dir.Southwest": "Southwest", "dir.West": "West", "dir.Northwest": "Northwest",
    "dir.short.N": "N", "dir.short.NE": "NE", "dir.short.E": "E", "dir.short.SE": "SE",
    "dir.short.S": "S", "dir.short.SW": "SW", "dir.short.W": "W", "dir.short.NW": "NW",

    // ---- Element / Yin-Yang / Trine names ----
    "elem.Wood": "Wood", "elem.Fire": "Fire", "elem.Earth": "Earth", "elem.Metal": "Metal", "elem.Water": "Water",
    "yy.Yang": "Yang", "yy.Yin": "Yin",

    // ---- Hour branches (12) ----
    "hour.Zi":   "Zi 子 — Rat",
    "hour.Chou": "Chou 丑 — Ox",
    "hour.Yin":  "Yin 寅 — Tiger",
    "hour.Mao":  "Mao 卯 — Rabbit",
    "hour.Chen": "Chen 辰 — Dragon",
    "hour.Si":   "Si 巳 — Snake",
    "hour.Wu":   "Wu 午 — Horse",
    "hour.Wei":  "Wei 未 — Goat",
    "hour.Shen": "Shen 申 — Monkey",
    "hour.You":  "You 酉 — Rooster",
    "hour.Xu":   "Xu 戌 — Dog",
    "hour.Hai":  "Hai 亥 — Pig",

    // ---- Earthly branch labels (per animal, used in result panel) ----
    "branch.Rat":     "Zi 子",
    "branch.Ox":      "Chou 丑",
    "branch.Tiger":   "Yin 寅",
    "branch.Rabbit":  "Mao 卯",
    "branch.Dragon":  "Chen 辰",
    "branch.Snake":   "Si 巳",
    "branch.Horse":   "Wu 午",
    "branch.Goat":    "Wei 未",
    "branch.Monkey":  "Shen 申",
    "branch.Rooster": "You 酉",
    "branch.Dog":     "Xu 戌",
    "branch.Pig":     "Hai 亥",

    // ---- 24-Mountain ring labels on the compass (English mode shows pinyin) ----
    "mountain.rat":     "鼠 Zi",
    "mountain.ox":      "丑 Chou",
    "mountain.tiger":   "寅 Yin",
    "mountain.rabbit":  "卯 Mao",
    "mountain.dragon":  "辰 Chen",
    "mountain.snake":   "巳 Si",
    "mountain.horse":   "午 Wu",
    "mountain.goat":    "未 Wei",
    "mountain.monkey":  "申 Shen",
    "mountain.rooster": "酉 You",
    "mountain.dog":     "戌 Xu",
    "mountain.pig":     "亥 Hai",

    // ---- Compass cardinal labels (rotated dial) ----
    "cardinal.N":  "N",   "cardinal.NE": "NE",
    "cardinal.E":  "E",   "cardinal.SE": "SE",
    "cardinal.S":  "S",   "cardinal.SW": "SW",
    "cardinal.W":  "W",   "cardinal.NW": "NW",

    // ---- Kua direction labels (good/bad) ----
    "kua.ShengChi.name": "Sheng Chi",
    "kua.ShengChi.desc": "Success, prosperity, vitality. Best for wealth.",
    "kua.TianYi.name":   "Tian Yi",
    "kua.TianYi.desc":   "Health, healing, mentor luck. Bed headboard here.",
    "kua.YanNian.name":  "Yan Nian",
    "kua.YanNian.desc":  "Love, longevity, family harmony.",
    "kua.FuWei.name":    "Fu Wei",
    "kua.FuWei.desc":    "Stability, personal growth, good for study.",
    "kua.HuoHai.name":   "Huo Hai",
    "kua.HuoHai.desc":   "Misfortune, accidents, lawsuits.",
    "kua.WuGui.name":    "Wu Gui",
    "kua.WuGui.desc":    "Five Ghosts — quarrels, theft, fire.",
    "kua.LiuSha.name":   "Liu Sha",
    "kua.LiuSha.desc":   "Six Killings — lost income, scandal.",
    "kua.JueMing.name":  "Jue Ming",
    "kua.JueMing.desc":  "Total Loss — worst direction. Avoid sleeping facing here.",

    // ---- Kua trigrams ----
    "kua.trigram.1": "Kan 坎 (Water)",
    "kua.trigram.2": "Kun 坤 (Earth)",
    "kua.trigram.3": "Zhen 震 (Wood)",
    "kua.trigram.4": "Xun 巽 (Wood)",
    "kua.trigram.6": "Qian 乾 (Metal)",
    "kua.trigram.7": "Dui 兌 (Metal)",
    "kua.trigram.8": "Gen 艮 (Earth)",
    "kua.trigram.9": "Li 離 (Fire)",

    // ---- Dog-year standing labels + notes ----
    "standing.Dog.label":     "Ben Ming Nian (your year)",
    "standing.Dog.note":      "This is your zodiac year — wear red, place a Tai Sui plaque facing NW, and double-down on the NW wealth corner.",
    "standing.Tiger.label":   "Trine ally with Tai Sui",
    "standing.Tiger.note":    "Tiger · Horse · Dog form the Fire triangle. 2026 is a strong wealth year for you — activate your NE corner and the NW Dog corner together.",
    "standing.Horse.label":   "Trine ally with Tai Sui",
    "standing.Horse.note":    "Tiger · Horse · Dog form the Fire triangle. 2026 favours fame, recognition, and partnership wealth — activate your South corner.",
    "standing.Rabbit.label":  "Liu He (six harmony) with Dog",
    "standing.Rabbit.note":   "Rabbit and Dog form a six-harmony pair this year — a quiet, supportive year. Activate your East corner for steady gains.",
    "standing.Dragon.label":  "Sui Po · Direct clash with Tai Sui",
    "standing.Dragon.note":   "Dragon directly clashes the Dog year. Expect movement and pressure — keep the SE corner tidy, carry a Tiger or Rooster amulet, avoid heavy renovations in the NW of your home.",
    "standing.Goat.label":    "Po (break/punishment) with Dog",
    "standing.Goat.note":     "Goat-Dog forms a Three Punishment with Ox. Watch interpersonal conflict — place a Pi Xiu in your SW, refresh enhancers monthly.",
    "standing.Ox.label":      "Three Punishment (with Goat & Dog)",
    "standing.Ox.note":       "Part of the Ox-Goat-Dog three-punishment triangle in 2026. Stay low-key on big commitments; keep your NNE corner clean and uncluttered.",
    "standing.Rat.label":     "Neutral with the Dog year",
    "standing.Rat.note":      "No special Tai Sui interaction. Lean on your North fixed direction and the universal SE wealth corner.",
    "standing.Snake.label":   "Neutral with the Dog year",
    "standing.Snake.note":    "No special Tai Sui interaction. Activate your SSE corner and pair with the SE universal wealth area.",
    "standing.Monkey.label":  "Neutral with the Dog year",
    "standing.Monkey.note":   "No special Tai Sui interaction. Your Water-trine allies (Rat, Dragon) are mixed in 2026 — lean on the universal SE corner.",
    "standing.Rooster.label": "Neutral with the Dog year",
    "standing.Rooster.note":  "No special Tai Sui interaction. Activate your West corner; Star 9 sits there in 2026, supporting future-wealth.",
    "standing.Pig.label":     "Adjacent to Tai Sui",
    "standing.Pig.note":      "Pig sits next to Dog on the wheel — expect minor turbulence followed by smooth fortune. Activate your NNW corner.",

    // ---- Print cheat sheet ----
    "print.title": "Wealth Compass · Personal Cheat Sheet",
    "print.subtitle": "2026 Year of the Fire Horse · Your Feng Shui Blueprint",
    "print.generated": "Generated: {date}",
    "print.section.identity": "01 · Your Identity",
    "print.section.kua": "02 · Eight Mansions Kua",
    "print.section.sectors": "03 · Your Wealth Sectors",
    "print.section.stars": "04 · 2026 Flying Stars",
    "print.section.placements": "05 · Placement Rules",
    "print.section.howto": "06 · Using the Compass Correctly",
    "print.label.branch": "Earthly Branch",
    "print.label.stem": "Heavenly Stem",
    "print.label.hour": "Hour Pillar",
    "print.label.year": "Lunar Year",
    "print.label.fixed": "Fixed Direction",
    "print.label.personal": "Personal Wealth",
    "print.label.universal": "Universal SE Wealth",
    "print.kua.good": "Four Auspicious",
    "print.kua.bad": "Four Inauspicious",
    "print.kua.title": "Kua {n} · {trigram} · {group} Group",
    "print.sectors.primary": "Primary corner — {animal}",
    "print.sectors.primary.note": "Anchor your wealth enhancers here.",
    "print.sectors.ally": "Trine ally — {animal}",
    "print.sectors.ally.note": "{trine} trine reinforces the primary corner.",
    "print.sectors.universalSE": "Universal SE wealth corner",
    "print.sectors.universalSE.note": "Money frog, jade, citrine cluster.",
    "print.sectors.clash": "Clash sector — {animal}",
    "print.sectors.clash.note": "Keep tidy. Avoid heavy activation in 2026.",
    "print.standing.title": "2026 Tai Sui standing",
    "print.stars.title": "Nine Palace Star positions",
    "print.stars.actions": "Key actions",
    "print.stars.action.NW": "<b>NW (8 White)</b> — main activation: money frog, citrine, gold ingots.",
    "print.stars.action.W":  "<b>W (9 Purple)</b> — activate with light or movement.",
    "print.stars.action.NE": "<b>NE (1 White)</b> — career water; small fountain.",
    "print.stars.action.S":  "<b>S (5 Yellow)</b> — critical cure: six-rod metal wind chime; avoid digging, drilling, red.",
    "print.stars.action.SE": "<b>SE (2 Black)</b> — illness star; cure with brass wu lou or metal chime.",
    "print.stars.action.SW": "<b>SW (7 Red)</b> — still water bowl with three brass coins; avoid sharp metal.",
    "print.placements.frog": "<b>Money frog</b> — diagonally opposite the front door, facing into the room. Coin in mouth by day, removed at night.",
    "print.placements.frog.personal": "<b>Money frog</b> — in your <b>{fixed} {animal} sector ({range})</b>, diagonal corner from the front door, facing inward. Coin in mouth by day, removed at night.",
    "print.placements.ship": "<b>Wealth ship</b> — bow facing inward. Load with gold ingots, red-string coins, small citrine. Wipe clean on the 1st and 15th of each lunar month.",
    "print.placements.ship.personal": "<b>Wealth ship</b> — docked in your <b>{ally1} ally sector ({ally1Fixed}, {ally1Range})</b>, bow pointing toward your {fixed} {animal} seat. Load with gold ingots, red-string coins, citrine. Refresh on the 1st and 15th of each lunar month.",
    "print.placements.figurine": "<b>Zodiac figurine</b> — placed at your fixed direction. Wipe with pomelo-leaf water before each Lunar New Year.",
    "print.placements.figurine.personal": "<b>{animal} figurine</b> — placed in your <b>{fixed} {animal} sector ({range})</b>. Pair with a {ally1} or {ally2} pendant to seal the {trine} trine. Wipe with pomelo-leaf water before each Lunar New Year.",
    "print.howto.tips": [
      "Stand at the geometric center of your home.",
      "Use a phone compass app, calibrate with a figure-8 motion first.",
      "Sight along the longest axis of the room and read the heading.",
      "Rotate the dial above so 0° aligns with that reading."
    ],
    "print.footer": "This sheet is interpretive guidance, not a guarantee. Re-activate placements every Lunar New Year.",
    "print.btn": "Print cheat sheet",
    "print.btn.aria": "Print or save your personal feng shui cheat sheet as PDF",

    // ---- PDF library not loaded fallback ----
    "pdf.notLoaded": "PDF library not loaded yet — please retry in a moment."
  },

  zh: {
    // ---- Page meta ----
    "page.title": "旺財羅盤 · 戌狗之年",
    "page.description": "為戌狗年量身打造的互動式風水旺財羅盤。找出你的個人財位,精準擺放金蟾、招財船與本命狗擺設。",

    // ---- Header ----
    "brand.name": "旺財羅盤",
    "brand.sub": "Wealth Compass",
    "nav.zodiac": "生肖",
    "nav.kua": "卦命",
    "nav.compass": "羅盤",
    "nav.placements": "擺設",
    "lang.toggle": "EN",
    "lang.toggle.aria": "切換至英文",

    // ---- Hero ----
    "hero.eyebrow": "戌狗之年 · 戌 · 土狗 · 陽",
    "hero.title.line1": "你的旺財方位,",
    "hero.title.line2_a": "為",
    "hero.title.line2_em": "戌狗之年",
    "hero.title.line2_b": "而調校。",
    "hero.lede": "一個精準的羅盤,適用於十二生肖每一位 — 你的本命方位、三合貴人、個人最佳財位,以及 2026 戌狗年對你的影響。狗年本命者享有主場光環;其他生肖也能獲得專屬的財位疊加。",
    "hero.meta.dog": "<b>307.5°–337.5°</b> · 戌狗本命位(西北)",
    "hero.meta.horse": "<b>157.5°–187.5°</b> · 午馬合位(南)",
    "hero.meta.tiger": "<b>37.5°–67.5°</b> · 寅虎合位(東北)",
    "hero.meta.se": "<b>112.5°–157.5°</b> · 東南財位",

    // ---- Calculator panel ----
    "calc.step": "01",
    "calc.heading": "確認你的生肖",
    "calc.intro": "農曆生肖年從春節起算,而非元旦。請輸入你的出生日期及當地時間,以便正確判斷臨界個案。",
    "calc.label.date": "出生日期",
    "calc.label.time": "出生時間",
    "calc.hint.time": "(當地時間,用於推算時柱)",
    "calc.label.gender": "性別",
    "calc.hint.gender": "(計算卦命所需)",
    "calc.gender.male": "男",
    "calc.gender.female": "女",
    "calc.btn.submit": "顯示我的生肖",
    "calc.btn.example": "示例 1982",
    "calc.alert.noDate": "請輸入你的出生日期。",
    "calc.alert.outOfRange": "出生年份超出可支援範圍(1900–2050)。",

    // ---- Kua panel ----
    "kua.step": "02",
    "kua.heading": "你的卦命數",
    "kua.intro": "卦命(八宅)將人分為兩組 — 東四命與西四命 — 各有四個吉位與四個凶位。系統會根據你上面輸入的出生日期計算。盡量讓座位、書桌與睡眠頭向朝向你的<em>生氣</em>位。",
    "kua.empty": "在第 01 步輸入出生日期,即可計算你的卦命數。",
    "kua.youAre": "你是",
    "kua.group.east": "東四命",
    "kua.group.west": "西四命",
    "kua.group.east.label": "東",
    "kua.group.west.label": "西",
    "kua.note.east": "東四命適合住宅坐向為北、南、東、東南。睡眠頭朝<em>天醫</em>位,工作座位面向<em>生氣</em>位。",
    "kua.note.west": "西四命適合住宅坐向為東北、西北、西南、西。睡眠頭朝<em>天醫</em>位,工作座位面向<em>生氣</em>位。",
    "kua.computedFor.male": "依<b>男性</b>農曆出生年計算 ·",
    "kua.computedFor.female": "依<b>女性</b>農曆出生年計算 ·",
    "kua.computedTail": "。開啟上方羅盤的<em>我的卦位</em>切換,即可在盤面看到對應方位。",
    "kua.col.good": "四吉方位",
    "kua.col.bad": "四凶方位",

    // ---- Compass panel ----
    "compass.step": "03",
    "compass.heading": "你的旺財羅盤",
    "compass.intro": "站在家居或辦公室的中心,背向牆面,將<b>0° / 北</b>對齊真正的北方(可使用任何手機指南針 App)。亮起的環段就是你應集中財氣的位置。",
    "compass.toggle.dog": "狗年財位",
    "compass.toggle.kua": "我的卦位",
    "compass.toggle.stars": "2026 流年飛星",
    "compass.btn.pdf": "列印速查單",
    "compass.btn.clear": "清除我的資料",
    "compass.btn.clear.aria": "清除所有已輸入的出生資料並重設頁面",
    "compass.clear.confirm": "要清除你的出生資料並重設頁面嗎？這會刪除你輸入的一切，讓下一個使用者看到乾淨的表單。",
    "compass.heading.label": "羅盤朝向",
    "compass.facing": "朝向",
    "compass.legend.title": "盤位圖例",
    "compass.legend.sub": "羅盤預設顯示<b>戌狗年參考組合</b>。輸入出生日期後,金色與綠色弧段會自動切換為<b>你本命</b>的主位與三合貴人位。",
    "compass.legend.primary.title": "本命主位",
    "compass.legend.primary.desc": "你本命生肖的 30° 區段 — 將旺財擺設集中於此。",
    "compass.legend.allies.title": "三合貴人(三合)",
    "compass.legend.allies.desc": "與你相隔四位的兩個生肖,可加強本命主位。",
    "compass.legend.se.title": "東南 · 112.5°–157.5°",
    "compass.legend.se.desc": "通用財位。每人每年皆生效。",
    "compass.legend.clash.title": "沖位(六沖)",
    "compass.legend.clash.desc": "與本命相對 180° 的生肖位。保持整潔,避免重力催動。",
    "compass.legend.note": "羅盤分為 24 山,每山 15°。每個生肖佔 30°(兩山)。",

    // ---- Flying Stars panel ----
    "stars.step": "04",
    "stars.heading": "2026 流年飛星 · 丙午火馬年",
    "stars.intro": "流年飛星每逢春節更替,催旺或沖煞家中八宮。2026 年由<b>三碧祿存星</b>入中宮主事。下方九宮格將每顆星對應其方位 — 旺位催財,凶位化煞。",
    "stars.legend.title": "看星訣要",
    "stars.cell.center": "中宮",
    "stars.row.8": ["<b>八白 · 西北(戌狗)</b>", "財富、興旺、福氣。<em>務必催旺此宮</em> — 2026 年你的戌狗本命位<b>雙倍加持</b>。可放金元寶、黃水晶、金蟾。"],
    "stars.row.9": ["<b>九紫 · 西</b>", "未來財與喜慶。增添紅色、燈光或動感 — 鹽燈是不錯選擇。"],
    "stars.row.1": ["<b>一白 · 東北(寅虎)</b>", "事業與功名。你的寅虎合位宮;搭配小型水景以助升遷。"],
    "stars.row.4": ["<b>四綠 · 東</b>", "桃花與功名。屬木 — 可放四支富貴竹或書桌。"],
    "stars.row.6": ["<b>六白 · 北</b>", "天乙貴人。有用但宜靜 — 不宜過度催動。"],
    "stars.row.2": ["<b>二黑 · 東南</b>", "病符星。<em>須注意</em> — 2026 年通用東南財位被沖犯。需以金化解:六柱金屬風鈴或銅葫蘆。"],
    "stars.row.5": ["<b>五黃 · 南(午馬)</b>", "災煞星 — 全年最凶。你的午馬合位被沖犯。<em>須重點化解</em>:六柱金屬風鈴;忌動土、鑽牆、紅色。"],
    "stars.row.7": ["<b>七赤 · 西南</b>", "盜賊與背叛。可放靜水盤加三枚銅錢。忌放尖銳金屬。"],
    "stars.row.3": ["<b>三碧 · 中宮</b>", "今年口舌是非星入中。家中宜清靜 — 點紅燭宜短暫,以暖光為佳。"],

    // ---- Placements panel ----
    "placements.step": "05",
    "placements.heading": "啟動財位",
    "placements.intro": "三件經典催財法器,擺設講究。每張卡列明方位範圍與正確朝向。",
    "placements.frog.title": "三足金蟾",
    "placements.frog.tag": "金蟾 · Chan Chu",
    "placements.frog.list": [
      "<b>擺放位置:</b>大門對角的家中財位,面向<em>屋內</em>。",
      "<b>戌狗本命者:</b>催動<b>西北戌狗位(307.5°–337.5°)</b>,讓金蟾面向東南進屋。",
      "<b>口含銅錢</b>於日間放入,夜間取下,讓財氣「歇」於屋內。",
      "<b>避免:</b>洗手間、廚房、睡房,以及直接面向大門。"
    ],
    "placements.frog.list.personal": [
      "<b>擺放位置:</b>大門對角的家中財位,面向<em>屋內</em>。",
      "<b>{animal}本命者:</b>催動你的<b>{fixed}{animal}位({range})</b>,讓金蟾面向屋內。",
      "<b>口含銅錢</b>於日間放入,夜間取下,讓財氣「歇」於屋內。",
      "<b>避免:</b>洗手間、廚房、睡房,以及直接面向大門。"
    ],
    "placements.ship.title": "招財船",
    "placements.ship.tag": "招財船 · 駛向屋內",
    "placements.ship.list": [
      "<b>船頭朝內</b> — 切勿出門出窗。財只可入,不可出。",
      "<b>戌狗本命者:</b>停泊於<b>寅虎合位(東北 37.5°–67.5°)</b>,船頭直指西北戌狗主位。",
      "<b>船載</b>金元寶、紅繩串錢、小黃水晶簇。",
      "<b>催動時機:</b>農曆初一、十五,以乾淨布拭抹啟動。"
    ],
    "placements.ship.list.personal": [
      "<b>船頭朝內</b> — 切勿出門出窗。財只可入,不可出。",
      "<b>{animal}本命者:</b>停泊於你的<b>{ally1}合位({ally1Fixed},{ally1Range})</b>,船頭直指{fixed}{animal}主位。",
      "<b>船載</b>金元寶、紅繩串錢、小黃水晶簇。",
      "<b>催動時機:</b>農曆初一、十五,以乾淨布拭抹啟動。"
    ],
    "placements.dog.title": "本命狗擺設",
    "placements.dog.tag": "本命戌 · 自身之星",
    "placements.dog.list": [
      "<b>主擺位置:</b>客廳或辦公室之<b>西北戌狗位(307.5°–337.5°)</b>。",
      "宜選<b>金屬或大地色陶瓷</b> — 兩種五行均可助益土狗。",
      "搭配小型<b>水晶簇</b>或寅虎掛飾,以鎖三合之氣。",
      "每年春節前以柚葉水擦拭,以清舊納新。"
    ],
    "placements.figurine.title": "本命{animal}擺設",
    "placements.figurine.tag": "本命{branch} · 自身之星",
    "placements.figurine.list.personal": [
      "<b>主擺位置:</b>客廳或辦公室之<b>{fixed}{animal}位({range})</b>。",
      "宜選<b>金屬或大地色陶瓷</b> — 穩重質感助財氣久長。",
      "搭配小型<b>水晶簇</b>或{ally1}、{ally2}掛飾,以鎖{trine}三合之氣。",
      "每年春節前以柚葉水擦拭,以清舊納新。"
    ],

    // ---- Tips panel ----
    "tips.step": "06",
    "tips.heading": "正確使用羅盤",
    "tips.list": [
      "<b>找出真中心。</b>站在屋宅幾何中心。公寓以樓面重心為準;不規則間隔取最大內接矩形。",
      "<b>使用真正的羅盤。</b>手機羅盤 App 可用 — 先以 8 字形動作校準。平放,遠離筆電與喇叭。",
      "<b>背牆而立。</b>沿屋宅最長軸線觀察。羅盤前方所讀數值即為朝向。",
      "<b>對應方位。</b>上方羅盤固定於磁北。轉動表盤令 0° 對齊你讀到的方位;亮起的弧段即顯示室內各擺設應放之處。",
      "<b>避開辰龍沖位。</b>112.5°–127.5°(東南首段)對戌狗本命者為輕度沖煞 — 保持整潔,勿放重金屬器物。"
    ],

    // ---- Footer ----
    "footer.disclaimer": "本工具為導引式羅盤。風水屬詮釋性實踐 — 請將此工具視為結構化起點,而非保證。",
    "footer.copy": "© 旺財羅盤 · Wealth Compass",

    // ---- Zodiac result (dynamic) ----
    "result.lny.crossed": "你的出生日期在春節(<b>{lny}</b>)之<b>前</b>,故你的農曆年為<b>{year}</b>,而非西曆出生年份。",
    "result.lny.normal": "{year} 年春節:{lny}。",
    "result.row.branch": "地支",
    "result.row.stem": "天干",
    "result.row.hour": "時柱",
    "result.row.fixed": "本命方位",
    "result.row.personal": "個人財位",
    "result.row.universal": "通用財位",
    "result.row.universal.value": "東南(112.5°–157.5°)",
    "result.youAre": "你是",
    "result.primarySector": "你的<b>本命主位</b>是<b>{fixed} {animal} 位</b>,範圍 <b>{range}</b>。將旺財擺設集中於此,並以通用東南財位(112.5°–157.5°)為次主錨。",
    "result.trineLine": "你的<b>{trine}三合貴人</b>由<b>{self}</b>、<b>{a1}</b>({a1Fixed} · {a1Deg}°)及<b>{a2}</b>({a2Fixed} · {a2Deg}°)組成。同時催動三角及通用東南位,財氣疊加。",
    "result.standing.pill": "2026 · 戌狗之年",

    // ---- Animal names (Traditional Chinese) ----
    "animal.Rat":     "鼠",
    "animal.Ox":      "牛",
    "animal.Tiger":   "虎",
    "animal.Rabbit":  "兔",
    "animal.Dragon":  "龍",
    "animal.Snake":   "蛇",
    "animal.Horse":   "馬",
    "animal.Goat":    "羊",
    "animal.Monkey":  "猴",
    "animal.Rooster": "雞",
    "animal.Dog":     "狗",
    "animal.Pig":     "豬",

    // ---- Direction names ----
    // Short-code keys
    "dir.N":  "正北", "dir.NE": "東北", "dir.E":  "正東", "dir.SE": "東南",
    "dir.S":  "正南", "dir.SW": "西南", "dir.W":  "正西", "dir.NW": "西北",
    "dir.NNE":"北北東", "dir.ENE":"東北東", "dir.ESE":"東南東", "dir.SSE":"南南東",
    "dir.SSW":"南南西", "dir.WSW":"西南西", "dir.WNW":"西北西", "dir.NNW":"北北西",
    // Full-name keys (zodiac data spells them out)
    "dir.North":"正北", "dir.Northeast":"東北", "dir.East":"正東", "dir.Southeast":"東南",
    "dir.South":"正南", "dir.Southwest":"西南", "dir.West":"正西", "dir.Northwest":"西北",
    "dir.short.N": "北", "dir.short.NE": "東北", "dir.short.E": "東", "dir.short.SE": "東南",
    "dir.short.S": "南", "dir.short.SW": "西南", "dir.short.W": "西", "dir.short.NW": "西北",

    // ---- Element / Yin-Yang / Trine names ----
    "elem.Wood": "木", "elem.Fire": "火", "elem.Earth": "土", "elem.Metal": "金", "elem.Water": "水",
    "yy.Yang": "陽", "yy.Yin": "陰",

    // ---- Hour branches ----
    "hour.Zi":   "子時 — 鼠",
    "hour.Chou": "丑時 — 牛",
    "hour.Yin":  "寅時 — 虎",
    "hour.Mao":  "卯時 — 兔",
    "hour.Chen": "辰時 — 龍",
    "hour.Si":   "巳時 — 蛇",
    "hour.Wu":   "午時 — 馬",
    "hour.Wei":  "未時 — 羊",
    "hour.Shen": "申時 — 猴",
    "hour.You":  "酉時 — 雞",
    "hour.Xu":   "戌時 — 狗",
    "hour.Hai":  "亥時 — 豬",

    // ---- Earthly branch labels (per animal, used in result panel) ----
    "branch.Rat":     "子",
    "branch.Ox":      "丑",
    "branch.Tiger":   "寅",
    "branch.Rabbit":  "卯",
    "branch.Dragon":  "辰",
    "branch.Snake":   "巳",
    "branch.Horse":   "午",
    "branch.Goat":    "未",
    "branch.Monkey":  "申",
    "branch.Rooster": "酉",
    "branch.Dog":     "戌",
    "branch.Pig":     "亥",

    // ---- 24-Mountain ring labels (Chinese-only in ZH mode) ----
    "mountain.rat":     "子鼠",
    "mountain.ox":      "丑牛",
    "mountain.tiger":   "寅虎",
    "mountain.rabbit":  "卯兔",
    "mountain.dragon":  "辰龍",
    "mountain.snake":   "巳蛇",
    "mountain.horse":   "午馬",
    "mountain.goat":    "未羊",
    "mountain.monkey":  "申猴",
    "mountain.rooster": "酉雞",
    "mountain.dog":     "戌狗",
    "mountain.pig":     "亥豬",

    // ---- Compass cardinal labels (Chinese) ----
    "cardinal.N":  "北",   "cardinal.NE": "東北",
    "cardinal.E":  "東",   "cardinal.SE": "東南",
    "cardinal.S":  "南",   "cardinal.SW": "西南",
    "cardinal.W":  "西",   "cardinal.NW": "西北",

    // ---- Kua direction labels ----
    "kua.ShengChi.name": "生氣",
    "kua.ShengChi.desc": "成功、興旺、活力。最佳財位。",
    "kua.TianYi.name":   "天醫",
    "kua.TianYi.desc":   "健康、療癒、貴人緣。床頭應朝此位。",
    "kua.YanNian.name":  "延年",
    "kua.YanNian.desc":  "情緣、長壽、家庭和睦。",
    "kua.FuWei.name":    "伏位",
    "kua.FuWei.desc":    "穩定、自我成長,利於進修。",
    "kua.HuoHai.name":   "禍害",
    "kua.HuoHai.desc":   "不順、意外、官非。",
    "kua.WuGui.name":    "五鬼",
    "kua.WuGui.desc":    "口舌、失竊、火災。",
    "kua.LiuSha.name":   "六煞",
    "kua.LiuSha.desc":   "破財、緋聞、桃花劫。",
    "kua.JueMing.name":  "絕命",
    "kua.JueMing.desc":  "極凶之位。切忌睡眠頭朝此向。",

    // ---- Kua trigrams ----
    "kua.trigram.1": "坎卦(水)",
    "kua.trigram.2": "坤卦(土)",
    "kua.trigram.3": "震卦(木)",
    "kua.trigram.4": "巽卦(木)",
    "kua.trigram.6": "乾卦(金)",
    "kua.trigram.7": "兌卦(金)",
    "kua.trigram.8": "艮卦(土)",
    "kua.trigram.9": "離卦(火)",

    // ---- Dog-year standing labels + notes ----
    "standing.Dog.label":     "本命年(犯太歲)",
    "standing.Dog.note":      "今年是你的本命年 — 宜穿紅、安奉太歲牌位於西北、加倍催動西北財位。",
    "standing.Tiger.label":   "三合太歲",
    "standing.Tiger.note":    "寅虎 · 午馬 · 戌狗組成火三合。2026 對你而言是強旺財年 — 同時催動東北本命位與西北戌狗位。",
    "standing.Horse.label":   "三合太歲",
    "standing.Horse.note":    "寅虎 · 午馬 · 戌狗組成火三合。2026 利名聲、聲望、合夥之財 — 重點催動南方本命位。",
    "standing.Rabbit.label":  "六合貴人(與戌狗)",
    "standing.Rabbit.note":   "今年卯兔與戌狗形成六合 — 為穩定有助力之年。催動東方本命位以求穩進。",
    "standing.Dragon.label":  "歲破 · 直沖太歲",
    "standing.Dragon.note":   "辰龍直沖戌狗。本年波動壓力較大 — 東南財位宜保持整潔,可佩戴寅虎或酉雞護符,家中西北忌大動工程。",
    "standing.Goat.label":    "破害(與戌狗)",
    "standing.Goat.note":     "未羊與戌狗、丑牛形成三刑。慎防人際衝突 — 西南可放貔貅,每月更新催財擺設。",
    "standing.Ox.label":      "三刑(與未羊、戌狗)",
    "standing.Ox.note":       "2026 年屬於丑牛、未羊、戌狗三刑之一。重大決策宜低調 — 北北東位保持整潔通暢。",
    "standing.Rat.label":     "與戌狗年中性",
    "standing.Rat.note":      "與太歲無特殊牽動。可重點催動北方本命位與通用東南財位。",
    "standing.Snake.label":   "與戌狗年中性",
    "standing.Snake.note":    "與太歲無特殊牽動。催動南南東本命位,搭配東南通用財位。",
    "standing.Monkey.label":  "與戌狗年中性",
    "standing.Monkey.note":   "與太歲無特殊牽動。水三合貴人(子鼠、辰龍)2026 反應參差 — 重點放於通用東南財位。",
    "standing.Rooster.label": "與戌狗年中性",
    "standing.Rooster.note":  "與太歲無特殊牽動。催動西方本命位;2026 九紫星駐西,助未來財。",
    "standing.Pig.label":     "近太歲",
    "standing.Pig.note":      "亥豬鄰戌狗 — 先見小波動,後得順遂。催動北北西本命位。",

    // ---- Print cheat sheet ----
    "print.title": "旺財羅盤 · 個人速查單",
    "print.subtitle": "2026 丙午火馬年 · 你的風水藍圖",
    "print.generated": "製作日期:{date}",
    "print.section.identity": "01 · 本命身份",
    "print.section.kua": "02 · 八宅卦命",
    "print.section.sectors": "03 · 你的財位區段",
    "print.section.stars": "04 · 2026 流年飛星",
    "print.section.placements": "05 · 擺設規則",
    "print.section.howto": "06 · 正確使用羅盤",
    "print.label.branch": "地支",
    "print.label.stem": "天干",
    "print.label.hour": "時柱",
    "print.label.year": "農曆年",
    "print.label.fixed": "本命方位",
    "print.label.personal": "個人財位",
    "print.label.universal": "通用東南財位",
    "print.kua.good": "四吉方位",
    "print.kua.bad": "四凶方位",
    "print.kua.title": "卦命 {n} · {trigram} · {group}四命",
    "print.sectors.primary": "本命主位 — {animal}",
    "print.sectors.primary.note": "將旺財擺設集中於此。",
    "print.sectors.ally": "三合貴人 — {animal}",
    "print.sectors.ally.note": "{trine}三合可加強本命主位。",
    "print.sectors.universalSE": "通用東南財位",
    "print.sectors.universalSE.note": "金蟾、翡翠、黃水晶簇。",
    "print.sectors.clash": "沖位 — {animal}",
    "print.sectors.clash.note": "保持整潔。2026 忌重力催動。",
    "print.standing.title": "2026 太歲關係",
    "print.stars.title": "九宮飛星位",
    "print.stars.actions": "關鍵動作",
    "print.stars.action.NW": "<b>西北(八白)</b> — 重點催旺:金蟾、黃水晶、金元寶。",
    "print.stars.action.W":  "<b>西(九紫)</b> — 以燈光或動態催動。",
    "print.stars.action.NE": "<b>東北(一白)</b> — 事業水景;小型噴泉。",
    "print.stars.action.S":  "<b>南(五黃)</b> — 需重點化煞:六柱金屬風鈴;忌動土、鑽牆、紅色。",
    "print.stars.action.SE": "<b>東南(二黑)</b> — 病符入位;以銅葫蘆或金風鈴化解。",
    "print.stars.action.SW": "<b>西南(七赤)</b> — 靜水盤加三枚銅錢;忌尖銳金屬。",
    "print.placements.frog": "<b>金蟾</b> — 大門對角財位,面向屋內。日間口含銅錢,夜間取下。",
    "print.placements.frog.personal": "<b>金蟾</b> — 置於你的<b>{fixed}{animal}位({range})</b>,大門對角財位面向屋內。日間口含銅錢,夜間取下。",
    "print.placements.ship": "<b>招財船</b> — 船頭朝內。載金元寶、紅繩串錢、小黃水晶。農曆初一、十五以淨布拭抹啟動。",
    "print.placements.ship.personal": "<b>招財船</b> — 停泊於你的<b>{ally1}合位({ally1Fixed},{ally1Range})</b>,船頭直指{fixed}{animal}主位。載金元寶、紅繩串錢、小黃水晶。農曆初一、十五以淨布拭抹啟動。",
    "print.placements.figurine": "<b>本命生肖擺設</b> — 置於本命方位。每年春節前以柚葉水擦拭。",
    "print.placements.figurine.personal": "<b>本命{animal}擺設</b> — 置於你的<b>{fixed}{animal}位({range})</b>。搭配{ally1}、{ally2}掛飾以鎖{trine}三合之氣。每年春節前以柚葉水擦拭。",
    "print.howto.tips": [
      "站於屋宅幾何中心。",
      "使用手機羅盤 App,先以 8 字動作校準。",
      "沿屋宅最長軸線觀察,讀取朝向。",
      "轉動上方表盤令 0° 對齊該讀數。"
    ],
    "print.footer": "本表為詮釋性指引,並非保證。每逢春節重新催動擺設。",
    "print.btn": "列印速查單",
    "print.btn.aria": "列印或以 PDF 儲存個人風水速查單",

    // ---- PDF library not loaded fallback ----
    "pdf.notLoaded": "PDF 程式庫尚未載入,請稍後再試。"
  }
};

// Active language (read from localStorage at startup)
let CURRENT_LANG = (typeof localStorage !== "undefined" && localStorage.getItem("wc-lang")) || "en";
if (CURRENT_LANG !== "en" && CURRENT_LANG !== "zh") CURRENT_LANG = "en";

function t(key, vars) {
  const dict = I18N[CURRENT_LANG] || I18N.en;
  let val = dict[key];
  if (val == null) val = I18N.en[key];
  if (val == null) return key;
  if (vars && typeof val === "string") {
    return val.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ""));
  }
  return val;
}

function setLang(lang) {
  if (lang !== "en" && lang !== "zh") return;
  CURRENT_LANG = lang;
  try { localStorage.setItem("wc-lang", lang); } catch (_) {}
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.documentElement.setAttribute("data-lang", lang);
  applyStaticI18n();
  // Re-render dynamic widgets
  if (typeof rebuildAll === "function") rebuildAll();
}

// Apply translations to every element with [data-i18n] / [data-i18n-html] / [data-i18n-attr]
function applyStaticI18n() {
  // Page title + meta
  const pageTitle = t("page.title");
  if (document.title !== pageTitle) document.title = pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t("page.description"));

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    const val = t(key);
    if (typeof val === "string") el.innerHTML = val;
  });
  document.querySelectorAll("[data-i18n-list]").forEach(el => {
    const key = el.getAttribute("data-i18n-list");
    const items = t(key);
    if (Array.isArray(items)) {
      el.innerHTML = items.map(li => `<li>${li}</li>`).join("");
    }
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(el => {
    // Format: "attr1:key1;attr2:key2"
    const spec = el.getAttribute("data-i18n-attr");
    spec.split(";").forEach(pair => {
      const [attr, key] = pair.split(":").map(s => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}

// Helpers exposed globally
window.t = t;
window.setLang = setLang;
window.applyStaticI18n = applyStaticI18n;
window.getLang = () => CURRENT_LANG;
