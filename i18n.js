/* ============================================================
   Wealth Compass — i18n.js
   Translation dictionary (English ↔ Traditional Chinese 繁體中文)
   Loaded BEFORE script.js so the t() helper is available globally.
   ============================================================ */

const I18N = {
  en: {
    // ---- Page meta ----
    "page.title": "Wealth Compass — Feng Shui Annual Forecast",
    "page.description": "Interactive Feng Shui wealth compass with annual flying stars for any year. Find your personal wealth sectors and place your Money Frog, Wealth Ship, and zodiac figurine with confidence.",

    // ---- Header ----
    "brand.name": "Wealth Compass",
    "brand.sub": "旺財羅盤",
    "nav.zodiac": "Zodiac",
    "nav.kua": "Kua",
    "nav.compass": "Compass",
    "nav.placements": "Placements",
    "lang.toggle": "中文",
    "lang.toggle.aria": "Switch to Traditional Chinese",

    // ---- Hero (dynamic templates) ----
    "hero.eyebrow.tpl": "Forecast · {year} {ganzhiPinyin} {ganzhi} · Year of the {yearElement} {yearAnimal} · LNY {lny}",
    "hero.eyebrow.noLny": "Forecast · {year} {ganzhiPinyin} {ganzhi} · Year of the {yearElement} {yearAnimal}",
    "hero.title.line1": "Your wealth corners,",
    "hero.title.yearTpl": "tuned for <em>{year} · {yearElement} {yearAnimal}</em>.",
    "hero.lede.tpl": "A precision Luo Pan that reads any of the twelve zodiac signs — your fixed direction, your triangle of affinity, your personal best wealth corner, and how <b>{year} ({yearTitle})</b> affects you. Select any upcoming year (or any year from 1900–2199) to prepare ahead for Lunar New Year.",
    "hero.meta.taisui": "<b>{dir} ({range})</b> · {year} Tai Sui ({yearAnimal})",
    "hero.meta.star9": "<b>{dir}</b> · Star 9 Purple (Primary Wealth)",
    "hero.meta.star8": "<b>{dir}</b> · Star 8 White (Steady Wealth)",
    "hero.meta.star5": "<b>{dir}</b> · Star 5 Yellow (Cure Required)",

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
    "calc.label.year": "Forecast year",
    "calc.hint.year": "(annual stars & Tai Sui)",
    "calc.year.nextTag": "Upcoming LNY",
    "calc.year.currentTag": "Current",
    "calc.year.customOption": "Any year (1900–2199)…",
    "calc.year.customPlaceholder": "Enter year (1900–2199)",
    "calc.btn.submit": "Reveal my sign",
    "calc.btn.example": "Try 1982",
    "calc.privacy": "Privacy: nothing you enter is saved. Your details live only in this open page — reloading or closing it, or pressing “Clear my data”, wipes everything.",
    "calc.alert.noDate": "Please enter your birth date.",
    "calc.alert.outOfRange": "Birth year is outside the supported range (1900–2099).",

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
    "compass.toggle.dog": "Zodiac wealth sectors",
    "compass.toggle.dog.tpl": "{animal} wealth sectors",
    "compass.toggle.kua": "My Kua directions",
    "compass.toggle.stars.tpl": "{year} Flying Stars",
    "compass.btn.pdf": "Print cheat sheet",
    "compass.btn.clear": "Clear my data",
    "compass.btn.clear.aria": "Clear all entered birth data and reset the page",
    "compass.clear.confirm": "Clear your birth data and reset the page? This removes everything you entered so the next person sees a blank form.",
    "compass.heading.label": "Compass heading",
    "compass.facing": "FACING",
    "compass.legend.title": "Sector legend",
    "compass.legend.sub": "Until you enter your birth date, the Luo Pan shows only the <b>universal Southeast wealth corner</b>. Once you do, gold and green arcs mark <b>your</b> sign’s primary corner and trine allies, and vermilion marks your clash sector.",
    "compass.legend.primary.title": "Primary corner",
    "compass.legend.primary.desc": "Your own zodiac’s 30° sector — anchor your wealth enhancers here.",
    "compass.legend.allies.title": "Trine allies (san he)",
    "compass.legend.allies.desc": "The two signs four positions away from yours. Reinforce the primary corner.",
    "compass.legend.se.title": "Southeast · 112.5°–157.5°",
    "compass.legend.se.desc": "Universal wealth corner. Active for everyone, every year.",
    "compass.legend.clash.title": "Clash sector (chong)",
    "compass.legend.clash.desc": "The sign 180° opposite yours. Keep tidy, avoid heavy activation.",
    "compass.legend.note": "The Luo Pan is divided into 24 mountains of 15° each. Each animal owns 30° (two mountains).",

    // ---- Year switcher bar ----
    "yearbar.title": "{year} · Year of the {yearElement} {yearAnimal} ({ganzhi})",
    "yearbar.meta": "Lunar New Year: {lny} · Period {period} · Tai Sui: {taiSuiDir} · Three Killings: {sanShaDir}",
    "yearbar.meta.noLny": "Period {period} · Tai Sui: {taiSuiDir} · Three Killings: {sanShaDir}",
    "yearbar.reset": "Back to {year}",
    "yearbar.prev.aria": "Previous year",
    "yearbar.next.aria": "Next year",

    // ---- Flying Stars panel (dynamic templates) ----
    "stars.step": "04",
    "stars.heading.tpl": "{year} Flying Stars · Year of the {yearElement} {yearAnimal}",
    "stars.intro.tpl": "The annual stars (流年飛星) shift each Lunar New Year (<b>{lny}</b> for {year}, Period {period}). {year} is governed by <b>Star {centerNum} {centerName}</b> at center. Boost the wealth stars (9, 8, 1) and cure the misfortune stars (5, 2, 7).",
    "stars.intro.noLny.tpl": "The annual stars (流年飛星) shift each Lunar New Year (Period {period}). {year} is governed by <b>Star {centerNum} {centerName}</b> at center. Boost the wealth stars (9, 8, 1) and cure the misfortune stars (5, 2, 7).",
    "stars.legend.title": "Reading the stars",
    "stars.cell.center": "Center",
    "stars.name.9": "Purple",
    "stars.desc.9": "Period 9's reigning primary wealth and joy star. Activate with warm lighting, red accents, or gentle movement.",
    "stars.name.8": "White",
    "stars.desc.8": "Steady wealth, assets, and prosperity. Activate with citrine, gold ingots, or the Money Frog.",
    "stars.name.1": "White",
    "stars.desc.1": "Career growth, travel, and nobleman luck. Pair with a small water feature or clean metal accent.",
    "stars.name.4": "Green",
    "stars.desc.4": "Academic, creative, and romance star. Wood element — place four lucky bamboo stalks or a study desk.",
    "stars.name.6": "White",
    "stars.desc.6": "Heavenly help, authority, and mentor luck. Keep calm with subtle metal accents; avoid heavy fire.",
    "stars.name.3": "Jade",
    "stars.desc.3": "Quarrel and dispute star. Keep this palace calm — use soft warm light or a subtle red accent to exhaust Wood.",
    "stars.name.2": "Black",
    "stars.desc.2": "Illness and fatigue star. Cure with metal — a brass wu lou (gourd) or six-rod metal windchime.",
    "stars.name.5": "Yellow",
    "stars.desc.5": "Strongest annual misfortune star. Cure heavily with a six-rod metal windchime; avoid renovation, drilling, or red.",
    "stars.name.7": "Red",
    "stars.desc.7": "Robbery, gossip, and betrayal star. Place a still water bowl with three brass coins; avoid sharp metal.",
    "stars.tag.yourSector": "Your sector",
    "stars.tag.taiSui": "Tai Sui",
    "stars.tag.universalSE": "Universal SE",
    "stars.ctx.goodYourSector": " Doubly powered — lands in your primary {animal} sector in {year}!",
    "stars.ctx.badYourSector": " Caution — afflicts your primary {animal} sector in {year}; cure first before activating.",
    "stars.ctx.badSE": " Caution — afflicts the universal SE wealth corner in {year}; place a metal cure here.",
    "stars.ctx.goodSE": " Doubly auspicious — boosts the universal SE wealth corner in {year}!",

    // ---- Placements panel ----
    "placements.step": "05",
    "placements.heading": "Activating the sectors",
    "placements.intro": "Three classic enhancers, placed with intent. Each card includes the heading range and the cure's correct orientation.",
    "placements.frog.title": "Three-Legged Money Frog",
    "placements.frog.tag": "金蟾 · Chan Chu",
    "placements.frog.list": [
      "<b>Place at:</b> diagonal corner from the front door, inside the home looking <em>inward</em>.",
      "<b>For your sign:</b> enter your birth date in step 01 and this card will name your exact primary sector — place the frog there, facing inward into the room.",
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
      "<b>For your sign:</b> dock it in one of your two trine-ally sectors so the bow points toward your own primary corner. Enter your birth date to see the exact degrees.",
      "<b>Load the deck</b> with gold ingots, coins tied in red string, and a small citrine cluster.",
      "<b>Best timing:</b> activate on the 1st and 15th of the lunar month with a clean cloth."
    ],
    "placements.ship.list.personal": [
      "<b>Bow points inward</b> — never out of the door or window. Wealth must arrive, not depart.",
      "<b>For {animal} people:</b> dock it in your <b>{ally1} ally sector ({ally1Fixed}, {ally1Range})</b> so the bow points toward your {fixed} {animal} seat.",
      "<b>Load the deck</b> with gold ingots, coins tied in red string, and a small citrine cluster.",
      "<b>Best timing:</b> activate on the 1st and 15th of the lunar month with a clean cloth."
    ],
    "placements.dog.title": "Zodiac Figurine",
    "placements.dog.tag": "本命 · the self star",
    "placements.dog.list": [
      "<b>Primary placement:</b> your own zodiac sign’s 30° sector of the living room or office — enter your birth date to see it.",
      "Choose <b>metal or earth-toned ceramic</b> — grounding finishes for steady wealth chi.",
      "Pair with a small <b>quartz cluster</b> or a pendant of one of your trine allies to seal the triangle of affinity.",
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
    // Year-aware placement bullets (depend on the selected forecast year; figurine also on the user's sign)
    "placements.frog.year.tpl": "<b>{year} boost:</b> this year the 8 White wealth star visits the <b>{star8Dir}</b> and the 9 Purple prosperity star the <b>{star9Dir}</b> — a second frog or a citrine cluster there amplifies the year’s wealth luck.",
    "placements.ship.year.tpl": "<b>{year} caution:</b> don’t dock the ship in the <b>{star5Dir}</b> (5 Yellow), and don’t point its bow toward the Three Killings in the <b>{sanShaDir}</b>.",
    "placements.figurine.year.cure": "<b>{year} Tai Sui · {standingLabel}:</b> set a Tai Sui amulet beside your {animal} figurine and keep the <b>{taiSuiDir}</b> (Tai Sui sector) quiet — no digging or renovation there.",
    "placements.figurine.year.boost": "<b>{year} Tai Sui · {standingLabel}:</b> a supportive year — add a small {yearAnimal} charm beside your {animal} figurine to borrow the year’s energy.",
    "placements.figurine.year.steady": "<b>{year} Tai Sui · {standingLabel}:</b> a steady year — keep the <b>{taiSuiDir}</b> (Tai Sui sector) calm and refresh your {animal} figurine before Lunar New Year.",

    // ---- Tips panel ----
    "tips.step": "06",
    "tips.heading": "Reading the compass correctly",
    "tips.list": [
      "<b>Find true center.</b> Stand in the geometric middle of the home. Apartments use the floor's centroid; irregular shapes use the largest enclosed rectangle.",
      "<b>Use a real compass.</b> Phone compass apps work — calibrate by drawing a figure-8 first. Hold flat, away from laptops and speakers.",
      "<b>Face away from a wall.</b> Sight along your home's longest axis. The reading on the front of the compass is your facing direction.",
      "<b>Map the sectors.</b> The wheel above is fixed to magnetic north. Rotate the dial above so 0° lines up with your reading; the highlighted arcs now show where in your room to place each cure.",
      "<b>Avoid your clash zone.</b> The sign directly opposite yours (marked in vermilion once you enter your birth date) is a low-friction conflict sector — keep it tidy, don't load it with metal."
    ],
    "tips.clash.personal": "<b>Avoid the {clash} clash zone.</b> {clashRange} ({clashFixed}) sits directly opposite your {animal} sector — keep it tidy, don't load it with metal.",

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
    "result.standing.pill.tpl": "{year} · {ganzhi} Year of the {yearElement} {yearAnimal}",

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

    // ---- Dynamic Tai Sui standing templates (works for any year) ----
    "standing.benming.label": "Ben Ming Nian (Zhi Tai Sui — your year)",
    "standing.benming.note": "{year} is your own zodiac year ({yearAnimal}). Wear red accents, place a Tai Sui plaque facing {yearFixed}, stay measured on major risks, and anchor steady wealth in your {userFixed} corner.",
    "standing.clash.label": "Sui Po · Direct clash with Tai Sui",
    "standing.clash.note": "{userAnimal} directly clashes the {year} {yearAnimal} year (180° opposite). Expect movement and change — keep {userFixed} and {yearFixed} tidy, carry a {ally1} or {userLiuHe} amulet, and avoid major renovations in the {yearFixed} sector.",
    "standing.ally.label": "San He · Trine ally with Tai Sui",
    "standing.ally.note": "{userAnimal} and {yearAnimal} join with {thirdAlly} to form the {yearTrine} triangle. {year} brings strong backing and momentum — activate your {userFixed} corner together with {yearFixed}.",
    "standing.liu.label": "Liu He · Six Harmony with Tai Sui",
    "standing.liu.note": "{userAnimal} forms a Six Harmony pair with the {year} {yearAnimal} year. Expect quiet, supportive relationships and steady progress — activate your {userFixed} corner and lean on your {userWealthDir} personal wealth direction.",
    "standing.xing.label": "Xing Tai Sui · Punishment tension",
    "standing.xing.note": "{userAnimal} meets punishment friction with the {year} {yearAnimal} year. Watch paperwork, impatience, and interpersonal misunderstandings — stay low-key on high-stakes commitments and keep {userFixed} uncluttered.",
    "standing.hai.label": "Hai Tai Sui · Six-Harm friction",
    "standing.hai.note": "{userAnimal} forms a Six Harm with the {year} {yearAnimal} year. Minor distractions or miscommunication can surface — verify details twice, keep {userFixed} tidy, and lean on your {userWealthDir} personal wealth direction.",
    "standing.po.label": "Po Tai Sui · Break tension",
    "standing.po.note": "{userAnimal} forms a Break relation with the {year} {yearAnimal} year. Plans may shift unexpectedly — keep buffers in finances and schedules, avoid over-activating {yearFixed}, and strengthen {star9Dir} (Star 9).",
    "standing.neutral.label": "Harmonious / Neutral with Tai Sui",
    "standing.neutral.note": "No direct Tai Sui clash or affliction for {userAnimal} in {year}. Focus steadily on your {userFixed} sector, your {userWealthDir} personal wealth direction, and the universal Southeast corner.",

    "standing.starNote.good": "In {year}, auspicious <b>Star {starNum} ({starName})</b> visits your {palace} sector — a strong year to activate it.",
    "standing.starNote.bad": "In {year}, <b>Star {starNum} ({starName})</b> visits your {palace} sector — place its metal/water cure before adding wealth enhancers.",
    "standing.starNote.warn": "In {year}, <b>Star {starNum} ({starName})</b> visits your {palace} sector — balance it gently while leaning on {star9Dir} (Star 9) and {star8Dir} (Star 8).",

    // ---- Print cheat sheet ----
    "print.title": "Wealth Compass · Personal Cheat Sheet",
    "print.subtitle.tpl": "{year} Year of the {yearElement} {yearAnimal} · Your Feng Shui Blueprint",
    "print.generated": "Generated: {date}",
    "print.section.identity": "01 · Your Identity",
    "print.section.kua": "02 · Eight Mansions Kua",
    "print.section.sectors": "03 · Your Wealth Sectors",
    "print.section.stars.tpl": "04 · {year} Flying Stars",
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
    "print.sectors.clash.note.tpl": "Keep tidy. Avoid heavy activation in {year}.",
    "print.standing.title.tpl": "{year} Tai Sui standing",
    "print.stars.title": "Nine Palace Star positions",
    "print.stars.actions": "Key actions",
    "print.stars.action.9": "<b>{dir} (9 Purple)</b> — primary wealth: warm light, red accent, or movement.",
    "print.stars.action.8": "<b>{dir} (8 White)</b> — steady wealth: money frog, citrine, gold ingots.",
    "print.stars.action.1": "<b>{dir} (1 White)</b> — career & nobleman: small water feature or clean metal.",
    "print.stars.action.5": "<b>{dir} (5 Yellow)</b> — critical cure: six-rod metal wind chime; avoid digging, drilling, red.",
    "print.stars.action.2": "<b>{dir} (2 Black)</b> — illness star: cure with brass wu lou or metal chime.",
    "print.stars.action.7": "<b>{dir} (7 Red)</b> — robbery star: still water bowl with three brass coins; avoid sharp metal.",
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
    "page.title": "旺財羅盤 · 流年風水",
    "page.description": "互動式風水旺財羅盤,可推算任何年份的流年飛星。找出你的個人財位,精準擺放金蟾、招財船與本命生肖擺設。",

    // ---- Header ----
    "brand.name": "旺財羅盤",
    "brand.sub": "Wealth Compass",
    "nav.zodiac": "生肖",
    "nav.kua": "卦命",
    "nav.compass": "羅盤",
    "nav.placements": "擺設",
    "lang.toggle": "EN",
    "lang.toggle.aria": "切換至英文",

    // ---- Hero (dynamic templates) ----
    "hero.eyebrow.tpl": "流年推算 · {year} {ganzhi}{yearElement}{yearAnimal}年 · 春節 {lny}",
    "hero.eyebrow.noLny": "流年推算 · {year} {ganzhi}{yearElement}{yearAnimal}年",
    "hero.title.line1": "你的旺財方位,",
    "hero.title.yearTpl": "為 <em>{year} {ganzhi}{yearElement}{yearAnimal}年</em> 而調校。",
    "hero.lede.tpl": "精準羅盤適用十二生肖每一位 — 你的本命方位、三合貴人、個人最佳財位，以及 <b>{year}（{yearTitle}）</b>對你的流年影響。可隨時切換未來 20 年或任意年份（1900–2199），提早為農曆新年佈局。",
    "hero.meta.taisui": "<b>{dir}（{range}）</b> · {year} 太歲（{yearAnimal}）",
    "hero.meta.star9": "<b>{dir}</b> · 九紫右弼（當運主財星）",
    "hero.meta.star8": "<b>{dir}</b> · 八白左輔（正財星）",
    "hero.meta.star5": "<b>{dir}</b> · 五黃廉貞（重點化煞）",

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
    "calc.label.year": "流年年份",
    "calc.hint.year": "(推算流年飛星與太歲)",
    "calc.year.nextTag": "下個農曆年",
    "calc.year.currentTag": "今年",
    "calc.year.customOption": "自訂任意年份（1900–2199）…",
    "calc.year.customPlaceholder": "輸入年份（1900–2199）",
    "calc.btn.submit": "顯示我的生肖",
    "calc.btn.example": "示例 1982",
    "calc.privacy": "私隱:你輸入的資料不會被儲存。資料只存在於目前開啟的頁面 — 重新載入、關閉頁面或按「清除我的資料」即會全部清除。",
    "calc.alert.noDate": "請輸入你的出生日期。",
    "calc.alert.outOfRange": "出生年份超出可支援範圍（1900–2099）。",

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
    "compass.toggle.dog": "生肖財位",
    "compass.toggle.dog.tpl": "本命{animal}財位",
    "compass.toggle.kua": "我的卦位",
    "compass.toggle.stars.tpl": "{year} 流年飛星",
    "compass.btn.pdf": "列印速查單",
    "compass.btn.clear": "清除我的資料",
    "compass.btn.clear.aria": "清除所有已輸入的出生資料並重設頁面",
    "compass.clear.confirm": "要清除你的出生資料並重設頁面嗎？這會刪除你輸入的一切，讓下一個使用者看到乾淨的表單。",
    "compass.heading.label": "羅盤朝向",
    "compass.facing": "朝向",
    "compass.legend.title": "盤位圖例",
    "compass.legend.sub": "輸入出生日期前,羅盤只顯示<b>通用東南財位</b>。輸入後,金色與綠色弧段會標示<b>你本命</b>的主位與三合貴人位,朱紅色則標示沖位。",
    "compass.legend.primary.title": "本命主位",
    "compass.legend.primary.desc": "你本命生肖的 30° 區段 — 將旺財擺設集中於此。",
    "compass.legend.allies.title": "三合貴人(三合)",
    "compass.legend.allies.desc": "與你相隔四位的兩個生肖,可加強本命主位。",
    "compass.legend.se.title": "東南 · 112.5°–157.5°",
    "compass.legend.se.desc": "通用財位。每人每年皆生效。",
    "compass.legend.clash.title": "沖位(六沖)",
    "compass.legend.clash.desc": "與本命相對 180° 的生肖位。保持整潔,避免重力催動。",
    "compass.legend.note": "羅盤分為 24 山,每山 15°。每個生肖佔 30°(兩山)。",

    // ---- Year switcher bar ----
    "yearbar.title": "{year} · {ganzhi}{yearElement}{yearAnimal}年",
    "yearbar.meta": "春節：{lny} · {periodCn} · 太歲：{taiSuiDir} · 三煞：{sanShaDir}",
    "yearbar.meta.noLny": "{periodCn} · 太歲：{taiSuiDir} · 三煞：{sanShaDir}",
    "yearbar.reset": "返回 {year} 年",
    "yearbar.prev.aria": "前一年",
    "yearbar.next.aria": "後一年",

    // ---- Flying Stars panel (dynamic templates) ----
    "stars.step": "04",
    "stars.heading.tpl": "{year} 流年飛星 · {ganzhi}{yearElement}{yearAnimal}年",
    "stars.intro.tpl": "流年飛星每逢春節更替（{year} 年春節為 <b>{lny}</b>，屬<b>{periodCn}</b>）。{year} 年由<b>{centerCn}</b>入中宮主事。旺位（九紫、八白、一白）宜催財，凶位（五黃、二黑、七赤）宜化煞。",
    "stars.intro.noLny.tpl": "流年飛星每逢春節更替（屬<b>{periodCn}</b>）。{year} 年由<b>{centerCn}</b>入中宮主事。旺位（九紫、八白、一白）宜催財，凶位（五黃、二黑、七赤）宜化煞。",
    "stars.legend.title": "看星訣要",
    "stars.cell.center": "中宮",
    "stars.name.9": "九紫",
    "stars.desc.9": "九運當運主財與喜慶星。可增添暖光、紅色點綴或動態擺設以催旺。",
    "stars.name.8": "八白",
    "stars.desc.8": "正財、置產與興旺之星。可放黃水晶、金元寶或金蟾催動。",
    "stars.name.1": "一白",
    "stars.desc.1": "事業、出行與貴人桃花星。搭配小型水景或簡潔金屬飾物尤佳。",
    "stars.name.4": "四綠",
    "stars.desc.4": "文昌與人緣桃花星，五行屬木 — 可放四支富貴竹或作為書桌位。",
    "stars.name.6": "六白",
    "stars.desc.6": "武曲偏財與天乙貴人星。宜以雅緻金屬點綴，保持整潔安靜。",
    "stars.name.3": "三碧",
    "stars.desc.3": "是非口舌爭執星。此宮宜清靜 — 可用柔和暖光或少量紅色洩木氣。",
    "stars.name.2": "二黑",
    "stars.desc.2": "病符與疲勞之星。宜以金化解：銅葫蘆或六柱金屬風鈴。",
    "stars.name.5": "五黃",
    "stars.desc.5": "流年最凶災煞星。須重點以六柱金屬風鈴化解；忌動土、鑽牆及大面積紅色。",
    "stars.name.7": "七赤",
    "stars.desc.7": "破財與口舌失竊星。可放靜水盤加三枚銅錢，忌尖銳金屬。",
    "stars.tag.yourSector": "你的本命位",
    "stars.tag.taiSui": "太歲位",
    "stars.tag.universalSE": "通用東南財位",
    "stars.ctx.goodYourSector": " 雙倍加持 — {year} 年正值你的本命{animal}位！",
    "stars.ctx.badYourSector": " 注意 — {year} 年沖犯你的本命{animal}位，先化煞再催旺。",
    "stars.ctx.badSE": " 注意 — {year} 年沖犯通用東南財位，宜先放金屬化煞。",
    "stars.ctx.goodSE": " 喜上加喜 — {year} 年旺星飛臨通用東南財位！",

    // ---- Placements panel ----
    "placements.step": "05",
    "placements.heading": "啟動財位",
    "placements.intro": "三件經典催財法器,擺設講究。每張卡列明方位範圍與正確朝向。",
    "placements.frog.title": "三足金蟾",
    "placements.frog.tag": "金蟾 · Chan Chu",
    "placements.frog.list": [
      "<b>擺放位置:</b>大門對角的家中財位,面向<em>屋內</em>。",
      "<b>按你的生肖:</b>於第 01 步輸入出生日期,此卡會列出你的本命主位 — 將金蟾放於該處,面向屋內。",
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
      "<b>按你的生肖:</b>停泊於你兩個三合貴人位之一,船頭直指你的本命主位。輸入出生日期即可查看準確度數。",
      "<b>船載</b>金元寶、紅繩串錢、小黃水晶簇。",
      "<b>催動時機:</b>農曆初一、十五,以乾淨布拭抹啟動。"
    ],
    "placements.ship.list.personal": [
      "<b>船頭朝內</b> — 切勿出門出窗。財只可入,不可出。",
      "<b>{animal}本命者:</b>停泊於你的<b>{ally1}合位({ally1Fixed},{ally1Range})</b>,船頭直指{fixed}{animal}主位。",
      "<b>船載</b>金元寶、紅繩串錢、小黃水晶簇。",
      "<b>催動時機:</b>農曆初一、十五,以乾淨布拭抹啟動。"
    ],
    "placements.dog.title": "本命生肖擺設",
    "placements.dog.tag": "本命 · 自身之星",
    "placements.dog.list": [
      "<b>主擺位置:</b>客廳或辦公室中你本命生肖的 30° 方位 — 輸入出生日期即可查看。",
      "宜選<b>金屬或大地色陶瓷</b> — 穩重質感助財氣久長。",
      "搭配小型<b>水晶簇</b>或三合貴人生肖掛飾,以鎖三合之氣。",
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
    // 流年擺設提示(隨所選流年變化;本命擺設亦按用戶生肖)
    "placements.frog.year.tpl": "<b>{year} 年加持:</b>今年八白財星飛臨<b>{star8Dir}</b>、九紫喜慶星飛臨<b>{star9Dir}</b> — 於該處加放金蟾或黃水晶簇,可催旺當年財運。",
    "placements.ship.year.tpl": "<b>{year} 年注意:</b>招財船勿停泊於<b>{star5Dir}</b>(五黃煞),船頭亦勿指向<b>{sanShaDir}</b>三煞方。",
    "placements.figurine.year.cure": "<b>{year} 年太歲 · {standingLabel}:</b>宜於本命{animal}擺設旁供奉太歲符,並保持<b>{taiSuiDir}</b>(太歲方)安靜,忌動土裝修。",
    "placements.figurine.year.boost": "<b>{year} 年太歲 · {standingLabel}:</b>貴人之年 — 可於本命{animal}擺設旁加放小型{yearAnimal}飾物,借流年之氣。",
    "placements.figurine.year.steady": "<b>{year} 年太歲 · {standingLabel}:</b>平穩之年 — 保持<b>{taiSuiDir}</b>(太歲方)安靜,並於春節前擦拭本命{animal}擺設。",

    // ---- Tips panel ----
    "tips.step": "06",
    "tips.heading": "正確使用羅盤",
    "tips.list": [
      "<b>找出真中心。</b>站在屋宅幾何中心。公寓以樓面重心為準;不規則間隔取最大內接矩形。",
      "<b>使用真正的羅盤。</b>手機羅盤 App 可用 — 先以 8 字形動作校準。平放,遠離筆電與喇叭。",
      "<b>背牆而立。</b>沿屋宅最長軸線觀察。羅盤前方所讀數值即為朝向。",
      "<b>對應方位。</b>上方羅盤固定於磁北。轉動表盤令 0° 對齊你讀到的方位;亮起的弧段即顯示室內各擺設應放之處。",
      "<b>避開你的沖位。</b>與你生肖正對的方位(輸入出生日期後以朱紅色標示)為輕度沖煞 — 保持整潔,勿放重金屬器物。"
    ],
    "tips.clash.personal": "<b>避開{clash}沖位。</b>{clashRange}({clashFixed})與你的{animal}位正對 — 保持整潔,勿放重金屬器物。",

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
    "result.standing.pill.tpl": "{year} · {ganzhi}{yearElement}{yearAnimal}年",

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

    // ---- Dynamic Tai Sui standing templates (works for any year) ----
    "standing.benming.label": "本命年（值太歲）",
    "standing.benming.note": "{year} 年是你的本命年（{yearAnimal}）。宜添置紅色點綴、於{yearFixed}安奉太歲牌，重大風險宜穩健保守，並鞏固{userFixed}本命財位。",
    "standing.clash.label": "歲破 · 直沖太歲",
    "standing.clash.note": "{userAnimal}與 {year} {yearAnimal}年對沖（相隔 180°）。本年變動較多 — 保持{userFixed}與{yearFixed}整潔，可隨身佩戴{ally1}或{userLiuHe}護符，並避免在{yearFixed}方位大動工程。",
    "standing.ally.label": "三合太歲 · 貴人相助",
    "standing.ally.note": "{userAnimal}與{yearAnimal}、{thirdAlly}組成{yearTrine}三合局。{year} 年貴人助力強勁 — 可同時催旺{userFixed}本命位與{yearFixed}流年太歲位。",
    "standing.liu.label": "六合太歲 · 貴人相合",
    "standing.liu.note": "{userAnimal}與 {year} {yearAnimal}年形成六合貴人 — 氣氛柔和、利合作與穩進。宜催旺{userFixed}本命位，並善用個人財位（{userWealthDir}）。",
    "standing.xing.label": "刑太歲 · 留意磨合",
    "standing.xing.note": "{userAnimal}與 {year} {yearAnimal}年相刑。須留心文件合約、情緒急躁及人際誤會 — 重大承諾宜低調審慎，保持{userFixed}位整潔通暢。",
    "standing.hai.label": "害太歲 · 防範小人",
    "standing.hai.note": "{userAnimal}與 {year} {yearAnimal}年相害。容易出現溝通偏差或小波折 — 重要細節宜再三覆核，保持{userFixed}位乾淨，並善用{userWealthDir}個人財位。",
    "standing.po.label": "破太歲 · 計畫調整",
    "standing.po.note": "{userAnimal}與 {year} {yearAnimal}年相破。計畫或財務安排偶有變動 — 預留彈性緩衝，勿過度催動{yearFixed}位，並優先催旺{star9Dir}（九紫主財星）。",
    "standing.neutral.label": "與太歲平穩相安",
    "standing.neutral.note": "{userAnimal}在 {year} 年與太歲無直接沖犯。可穩步催旺你的{userFixed}本命位、{userWealthDir}個人財位與通用東南財位。",

    "standing.starNote.good": "{year} 年吉星<b>{starCn}</b>飛臨你的{palace}位，宜重點催旺。",
    "standing.starNote.bad": "{year} 年<b>{starCn}</b>飛臨你的{palace}位，建議先擺放化煞物再催旺。",
    "standing.starNote.warn": "{year} 年<b>{starCn}</b>飛臨你的{palace}位，宜保持平穩，並兼顧{star9Dir}（九紫）與{star8Dir}（八白）。",

    // ---- Print cheat sheet ----
    "print.title": "旺財羅盤 · 個人速查單",
    "print.subtitle.tpl": "{year} {ganzhi}{yearElement}{yearAnimal}年 · 你的風水藍圖",
    "print.generated": "製作日期:{date}",
    "print.section.identity": "01 · 本命身份",
    "print.section.kua": "02 · 八宅卦命",
    "print.section.sectors": "03 · 你的財位區段",
    "print.section.stars.tpl": "04 · {year} 流年飛星",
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
    "print.sectors.clash.note.tpl": "保持整潔。{year} 年忌重力催動。",
    "print.standing.title.tpl": "{year} 太歲關係",
    "print.stars.title": "九宮飛星位",
    "print.stars.actions": "關鍵動作",
    "print.stars.action.9": "<b>{dir}（九紫）</b> — 當運主財：以燈光、暖色或動態催動。",
    "print.stars.action.8": "<b>{dir}（八白）</b> — 正財穩健：金蟾、黃水晶、金元寶。",
    "print.stars.action.1": "<b>{dir}（一白）</b> — 事業貴人：小型水景或簡潔金屬。",
    "print.stars.action.5": "<b>{dir}（五黃）</b> — 重點化煞：六柱金屬風鈴；忌動土、鑽牆、紅色。",
    "print.stars.action.2": "<b>{dir}（二黑）</b> — 病符入位：以銅葫蘆或金屬風鈴化解。",
    "print.stars.action.7": "<b>{dir}（七赤）</b> — 破財口舌：靜水盤加三枚銅錢；忌尖銳金屬。",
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
