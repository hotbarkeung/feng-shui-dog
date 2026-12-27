/* ============================================================
   Wealth Compass — script.js
   - Chinese zodiac resolver with Lunar New Year boundaries
   - SVG Luo Pan compass renderer with rotation control
   ============================================================ */

/* ------------------------------------------------------------
   1. ZODIAC DATA
   Lunar New Year dates (the first day of the lunar year).
   Anyone born BEFORE this date in a given Gregorian year still
   belongs to the previous zodiac sign.
   Source: standard Chinese astronomical tables (1900–2050).
   ------------------------------------------------------------ */
const LUNAR_NEW_YEAR = {
  1900:"1900-01-31",1901:"1901-02-19",1902:"1902-02-08",1903:"1903-01-29",1904:"1904-02-16",
  1905:"1905-02-04",1906:"1906-01-25",1907:"1907-02-13",1908:"1908-02-02",1909:"1909-01-22",
  1910:"1910-02-10",1911:"1911-01-30",1912:"1912-02-18",1913:"1913-02-06",1914:"1914-01-26",
  1915:"1915-02-14",1916:"1916-02-03",1917:"1917-01-23",1918:"1918-02-11",1919:"1919-02-01",
  1920:"1920-02-20",1921:"1921-02-08",1922:"1922-01-28",1923:"1923-02-16",1924:"1924-02-05",
  1925:"1925-01-24",1926:"1926-02-13",1927:"1927-02-02",1928:"1928-01-23",1929:"1929-02-10",
  1930:"1930-01-30",1931:"1931-02-17",1932:"1932-02-06",1933:"1933-01-26",1934:"1934-02-14",
  1935:"1935-02-04",1936:"1936-01-24",1937:"1937-02-11",1938:"1938-01-31",1939:"1939-02-19",
  1940:"1940-02-08",1941:"1941-01-27",1942:"1942-02-15",1943:"1943-02-05",1944:"1944-01-25",
  1945:"1945-02-13",1946:"1946-02-02",1947:"1947-01-22",1948:"1948-02-10",1949:"1949-01-29",
  1950:"1950-02-17",1951:"1951-02-06",1952:"1952-01-27",1953:"1953-02-14",1954:"1954-02-03",
  1955:"1955-01-24",1956:"1956-02-12",1957:"1957-01-31",1958:"1958-02-18",1959:"1959-02-08",
  1960:"1960-01-28",1961:"1961-02-15",1962:"1962-02-05",1963:"1963-01-25",1964:"1964-02-13",
  1965:"1965-02-02",1966:"1966-01-21",1967:"1967-02-09",1968:"1968-01-30",1969:"1969-02-17",
  1970:"1970-02-06",1971:"1971-01-27",1972:"1972-02-15",1973:"1973-02-03",1974:"1974-01-23",
  1975:"1975-02-11",1976:"1976-01-31",1977:"1977-02-18",1978:"1978-02-07",1979:"1979-01-28",
  1980:"1980-02-16",1981:"1981-02-05",1982:"1982-01-25",1983:"1983-02-13",1984:"1984-02-02",
  1985:"1985-02-20",1986:"1986-02-09",1987:"1987-01-29",1988:"1988-02-17",1989:"1989-02-06",
  1990:"1990-01-27",1991:"1991-02-15",1992:"1992-02-04",1993:"1993-01-23",1994:"1994-02-10",
  1995:"1995-01-31",1996:"1996-02-19",1997:"1997-02-07",1998:"1998-01-28",1999:"1999-02-16",
  2000:"2000-02-05",2001:"2001-01-24",2002:"2002-02-12",2003:"2003-02-01",2004:"2004-01-22",
  2005:"2005-02-09",2006:"2006-01-29",2007:"2007-02-18",2008:"2008-02-07",2009:"2009-01-26",
  2010:"2010-02-14",2011:"2011-02-03",2012:"2012-01-23",2013:"2013-02-10",2014:"2014-01-31",
  2015:"2015-02-19",2016:"2016-02-08",2017:"2017-01-28",2018:"2018-02-16",2019:"2019-02-05",
  2020:"2020-01-25",2021:"2021-02-12",2022:"2022-02-01",2023:"2023-01-22",2024:"2024-02-10",
  2025:"2025-01-29",2026:"2026-02-17",2027:"2027-02-06",2028:"2028-01-26",2029:"2029-02-13",
  2030:"2030-02-03",2031:"2031-01-23",2032:"2032-02-11",2033:"2033-01-31",2034:"2034-02-19",
  2035:"2035-02-08",2036:"2036-01-28",2037:"2037-02-15",2038:"2038-02-04",2039:"2039-01-24",
  2040:"2040-02-12",2041:"2041-02-01",2042:"2042-01-22",2043:"2043-02-10",2044:"2044-01-30",
  2045:"2045-02-17",2046:"2046-02-06",2047:"2047-01-26",2048:"2048-02-14",2049:"2049-02-02",
  2050:"2050-01-23"
};

// Earthly Branches (zodiac order, starting with Rat at index 0).
// Cyclic from year 4 AD: (year - 4) mod 12 → Rat=0..Pig=11.
const ZODIAC = [
  { en:"Rat",     cn:"鼠", branch:"Zi  子",  fixed:"North",     deg:0,   wealthDir:"Northeast" },
  { en:"Ox",      cn:"牛", branch:"Chou 丑", fixed:"NNE",       deg:30,  wealthDir:"East" },
  { en:"Tiger",   cn:"虎", branch:"Yin  寅", fixed:"ENE",       deg:60,  wealthDir:"South" },
  { en:"Rabbit",  cn:"兔", branch:"Mao  卯", fixed:"East",      deg:90,  wealthDir:"Southeast" },
  { en:"Dragon",  cn:"龍", branch:"Chen 辰", fixed:"ESE",       deg:120, wealthDir:"South" },
  { en:"Snake",   cn:"蛇", branch:"Si   巳", fixed:"SSE",       deg:150, wealthDir:"Southwest" },
  { en:"Horse",   cn:"馬", branch:"Wu   午", fixed:"South",     deg:180, wealthDir:"Northwest" },
  { en:"Goat",    cn:"羊", branch:"Wei  未", fixed:"SSW",       deg:210, wealthDir:"West" },
  { en:"Monkey",  cn:"猴", branch:"Shen 申", fixed:"WSW",       deg:240, wealthDir:"North" },
  { en:"Rooster", cn:"雞", branch:"You  酉", fixed:"West",      deg:270, wealthDir:"Northeast" },
  { en:"Dog",     cn:"狗", branch:"Xu   戌", fixed:"WNW",       deg:300, wealthDir:"Southeast" },
  { en:"Pig",     cn:"豬", branch:"Hai  亥", fixed:"NNW",       deg:330, wealthDir:"South" }
];

// Triangle of Affinity (San He 三合) — each sign's two allies (4 positions away in either direction).
// Plus the direct Clash (Liu Chong 六冲, opposite sign 6 positions / 180° away).
const ZODIAC_KIN = {
  Rat:     { trine: "Water",  allies: ["Dragon", "Monkey"], clash: "Horse"   },
  Ox:      { trine: "Metal",  allies: ["Snake", "Rooster"],  clash: "Goat"    },
  Tiger:   { trine: "Fire",   allies: ["Horse", "Dog"],      clash: "Monkey"  },
  Rabbit:  { trine: "Wood",   allies: ["Goat", "Pig"],       clash: "Rooster" },
  Dragon:  { trine: "Water",  allies: ["Rat", "Monkey"],     clash: "Dog"     },
  Snake:   { trine: "Metal",  allies: ["Ox", "Rooster"],     clash: "Pig"     },
  Horse:   { trine: "Fire",   allies: ["Tiger", "Dog"],      clash: "Rat"     },
  Goat:    { trine: "Wood",   allies: ["Rabbit", "Pig"],     clash: "Ox"      },
  Monkey:  { trine: "Water",  allies: ["Rat", "Dragon"],     clash: "Tiger"   },
  Rooster: { trine: "Metal",  allies: ["Ox", "Snake"],       clash: "Rabbit"  },
  Dog:     { trine: "Fire",   allies: ["Tiger", "Horse"],    clash: "Dragon"  },
  Pig:     { trine: "Wood",   allies: ["Rabbit", "Goat"],    clash: "Snake"   }
};

// Dynamic Lunar New Year cache for years outside the authoritative 1900–2050 table.
// Uses the browser's built-in ICU Chinese calendar (Asia/Shanghai timezone) on the fly
// so any year from 1900–2199 resolves instantaneously with zero extra disk usage.
const LNY_DYNAMIC_CACHE = new Map();
const LNY_INTL_FMT = (typeof Intl !== "undefined" && Intl.DateTimeFormat)
  ? (() => {
      try {
        return new Intl.DateTimeFormat("en-u-ca-chinese", {
          month: "numeric",
          day: "numeric",
          timeZone: "Asia/Shanghai"
        });
      } catch (_) {
        return null;
      }
    })()
  : null;

function getLunarNewYear(year) {
  if (LUNAR_NEW_YEAR[year]) return LUNAR_NEW_YEAR[year];
  if (LNY_DYNAMIC_CACHE.has(year)) return LNY_DYNAMIC_CACHE.get(year);
  if (!LNY_INTL_FMT) return null;
  try {
    // Lunar New Year always falls between Jan 20 and Feb 21 (UTC+8).
    for (let d = 20; d <= 52; d++) {
      const dt = new Date(Date.UTC(year, 0, d, 4, 0, 0)); // 12:00 Asia/Shanghai
      const parts = LNY_INTL_FMT.formatToParts(dt);
      const m = parts.find(p => p.type === "month")?.value;
      const day = parts.find(p => p.type === "day")?.value;
      if (m === "1" && day === "1") {
        const iso = dt.toISOString().slice(0, 10);
        LNY_DYNAMIC_CACHE.set(year, iso);
        return iso;
      }
    }
  } catch (_) {
    // ignore Intl fallback errors
  }
  LNY_DYNAMIC_CACHE.set(year, null);
  return null;
}

// 8-palace compass mapping for each zodiac sign.
const ANIMAL_PALACE = {
  Rat: "N", Ox: "NE", Tiger: "NE", Rabbit: "E",
  Dragon: "SE", Snake: "SE", Horse: "S", Goat: "SW",
  Monkey: "SW", Rooster: "W", Dog: "NW", Pig: "NW"
};

// Classical Earthly Branch relations for any Tai Sui year.
const LIU_HE = {
  Rat: "Ox", Ox: "Rat", Tiger: "Pig", Pig: "Tiger",
  Rabbit: "Dog", Dog: "Rabbit", Dragon: "Rooster", Rooster: "Dragon",
  Snake: "Monkey", Monkey: "Snake", Horse: "Goat", Goat: "Horse"
};
const LIU_HAI = {
  Rat: "Goat", Goat: "Rat", Ox: "Horse", Horse: "Ox",
  Tiger: "Snake", Snake: "Tiger", Rabbit: "Dragon", Dragon: "Rabbit",
  Monkey: "Pig", Pig: "Monkey", Rooster: "Dog", Dog: "Rooster"
};
const LIU_PO = {
  Rat: "Rooster", Rooster: "Rat", Ox: "Dragon", Dragon: "Ox",
  Tiger: "Pig", Pig: "Tiger", Rabbit: "Horse", Horse: "Rabbit",
  Snake: "Monkey", Monkey: "Snake", Goat: "Dog", Dog: "Goat"
};
const XING_GROUPS = [
  ["Rat", "Rabbit"],
  ["Tiger", "Snake", "Monkey"],
  ["Ox", "Goat", "Dog"]
];
function isXing(a, b) {
  if (a === b) return false; // self-punishment handled under Ben Ming Nian
  return XING_GROUPS.some(grp => grp.includes(a) && grp.includes(b));
}

function getKin(animalEn) {
  return ZODIAC_KIN[animalEn] || { trine: "—", allies: [], clash: "—" };
}
function findAnimal(en) {
  return ZODIAC.find(z => z.en === en);
}
function animalRangeStr(deg) {
  const norm = (d) => ((d % 360) + 360) % 360;
  return deg === 0 ? "345°–015°" : `${norm(deg - 15)}°–${norm(deg + 15)}°`;
}

// Heavenly Stem metadata by (year - 4) mod 10.
const STEMS_FULL = [
  { cn: "甲", pinyin: "Jia",  yinyang: "Yang", element: "Wood"  },
  { cn: "乙", pinyin: "Yi",   yinyang: "Yin",  element: "Wood"  },
  { cn: "丙", pinyin: "Bing", yinyang: "Yang", element: "Fire"  },
  { cn: "丁", pinyin: "Ding", yinyang: "Yin",  element: "Fire"  },
  { cn: "戊", pinyin: "Wu",   yinyang: "Yang", element: "Earth" },
  { cn: "己", pinyin: "Ji",   yinyang: "Yin",  element: "Earth" },
  { cn: "庚", pinyin: "Geng", yinyang: "Yang", element: "Metal" },
  { cn: "辛", pinyin: "Xin",  yinyang: "Yin",  element: "Metal" },
  { cn: "壬", pinyin: "Ren",  yinyang: "Yang", element: "Water" },
  { cn: "癸", pinyin: "Gui",  yinyang: "Yin",  element: "Water" }
];
const STEMS = STEMS_FULL.map(s => [s.yinyang, s.element]);

// 12 Earthly Branch hour mapping: each "Chinese hour" is 2 modern hours.
// Zi 23:00–00:59 (Rat), Chou 01:00–02:59 (Ox), …
const HOUR_BRANCHES = [
  { key:"Zi",   nameEn:"Zi 子 — Rat",      from:23, to:1  },
  { key:"Chou", nameEn:"Chou 丑 — Ox",     from:1,  to:3  },
  { key:"Yin",  nameEn:"Yin 寅 — Tiger",   from:3,  to:5  },
  { key:"Mao",  nameEn:"Mao 卯 — Rabbit",  from:5,  to:7  },
  { key:"Chen", nameEn:"Chen 辰 — Dragon", from:7,  to:9  },
  { key:"Si",   nameEn:"Si 巳 — Snake",    from:9,  to:11 },
  { key:"Wu",   nameEn:"Wu 午 — Horse",    from:11, to:13 },
  { key:"Wei",  nameEn:"Wei 未 — Goat",    from:13, to:15 },
  { key:"Shen", nameEn:"Shen 申 — Monkey", from:15, to:17 },
  { key:"You",  nameEn:"You 酉 — Rooster", from:17, to:19 },
  { key:"Xu",   nameEn:"Xu 戌 — Dog",      from:19, to:21 },
  { key:"Hai",  nameEn:"Hai 亥 — Pig",     from:21, to:23 }
];

function zodiacFromDate(dateStr, timeStr) {
  // dateStr "YYYY-MM-DD", timeStr "HH:MM" (local)
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = (timeStr || "12:00").split(":").map(Number);
  if (!Number.isInteger(y) || y < 1900 || y > 2099) return null;
  const lny = getLunarNewYear(y);
  if (!lny) return null;

  // Determine effective Chinese year — if before LNY, fall back to previous year.
  const cmp = compareYMD([y,m,d], lny.split("-").map(Number));
  const effYear = cmp < 0 ? y - 1 : y;

  const branchIndex = ((effYear - 4) % 12 + 12) % 12; // 0..11 Rat..Pig
  const stemIndex   = ((effYear - 4) % 10 + 10) % 10;
  const animal = ZODIAC[branchIndex];
  const [yinyang, element] = STEMS[stemIndex];

  // Hour branch: Zi spans 23:00–00:59 → handle wrap.
  let hourBranch = null;
  for (let i=0; i<HOUR_BRANCHES.length; i++) {
    const hb = HOUR_BRANCHES[i];
    if (hb.from <= hb.to) {
      if (hh >= hb.from && hh < hb.to) { hourBranch = hb; break; }
    } else {
      if (hh >= hb.from || hh < hb.to) { hourBranch = hb; break; }
    }
  }
  return {
    effYear, animal, element, yinyang, hourBranch,
    crossedLNY: cmp < 0,
    lunarNewYear: lny
  };
}

function compareYMD(a, b) {
  for (let i=0; i<3; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}

/* ------------------------------------------------------------
   1b. KUA NUMBER (Eight Mansions / 八宅)
   - Kua year is the Chinese (lunar) year, so we use effYear.
   - Male: (10 - last_two_digits_sum) mod 9, with 0 → 9.
     For year >= 2000, use (9 - sum) mod 9.
   - Female: (5 + last_two_digits_sum) mod 9, with 0 → 9.
     For year >= 2000, use (6 + sum) mod 9.
   - Kua 5 → 2 for males, 8 for females (no Center Kua in 8M).
   - East group: 1, 3, 4, 9.   West group: 2, 6, 7, 8.
   ------------------------------------------------------------ */
function sumDigits(n) {
  let s = 0; n = Math.abs(n);
  while (n > 0) { s += n % 10; n = Math.floor(n / 10); }
  // reduce to single digit
  while (s > 9) { let t=0; while (s>0) { t += s%10; s = Math.floor(s/10); } s = t; }
  return s;
}

function kuaFromYear(effYear, gender) {
  // Use last two digits of the Chinese year, sum reduced to single digit.
  const last2 = effYear % 100;
  const s = sumDigits(last2);
  let kua;
  if (gender === "male") {
    kua = effYear < 2000 ? (10 - s) : (9 - s);
  } else {
    kua = effYear < 2000 ? (5 + s) : (6 + s);
  }
  kua = ((kua % 9) + 9) % 9;
  if (kua === 0) kua = 9;
  // Kua 5 has no palace; it borrows: M→2, F→8
  if (kua === 5) kua = (gender === "male") ? 2 : 8;
  return kua;
}

const KUA_GROUP = {
  1: "East", 3: "East", 4: "East", 9: "East",
  2: "West", 6: "West", 7: "West", 8: "West"
};

// Direction degree centers (compass headings). Each direction owns 45° (¼-cardinal).
const DIRECTION_DEG = {
  N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315
};
const DIRECTION_CN = {
  N: "北", NE: "東北", E: "東", SE: "東南",
  S: "南", SW: "西南", W: "西", NW: "西北"
};

// Per Kua, the four auspicious directions (Sheng Chi 生氣, Tian Yi 天醫,
// Yan Nian 延年, Fu Wei 伏位) and four inauspicious (Huo Hai 禍害,
// Wu Gui 五鬼, Liu Sha 六煞, Jue Ming 絕命).
const KUA_TABLE = {
  1: { good: { ShengChi:"SE", TianYi:"E",  YanNian:"S",  FuWei:"N"  },
       bad:  { HuoHai:"W",   WuGui:"NE",  LiuSha:"NW", JueMing:"SW" } },
  3: { good: { ShengChi:"S",  TianYi:"N",  YanNian:"SE", FuWei:"E"  },
       bad:  { HuoHai:"SW",  WuGui:"NW",  LiuSha:"NE", JueMing:"W"  } },
  4: { good: { ShengChi:"N",  TianYi:"S",  YanNian:"E",  FuWei:"SE" },
       bad:  { HuoHai:"NE",  WuGui:"W",   LiuSha:"SW", JueMing:"NW" } },
  9: { good: { ShengChi:"E",  TianYi:"SE", YanNian:"N",  FuWei:"S"  },
       bad:  { HuoHai:"NW",  WuGui:"SW",  LiuSha:"W",  JueMing:"NE" } },
  2: { good: { ShengChi:"NE", TianYi:"W",  YanNian:"NW", FuWei:"SW" },
       bad:  { HuoHai:"E",   WuGui:"SE",  LiuSha:"S",  JueMing:"N"  } },
  6: { good: { ShengChi:"W",  TianYi:"NE", YanNian:"SW", FuWei:"NW" },
       bad:  { HuoHai:"SE",  WuGui:"E",   LiuSha:"N",  JueMing:"S"  } },
  7: { good: { ShengChi:"NW", TianYi:"SW", YanNian:"NE", FuWei:"W"  },
       bad:  { HuoHai:"N",   WuGui:"S",   LiuSha:"E",  JueMing:"SE" } },
  8: { good: { ShengChi:"SW", TianYi:"NW", YanNian:"W",  FuWei:"NE" },
       bad:  { HuoHai:"S",   WuGui:"N",   LiuSha:"SE", JueMing:"E"  } }
};

const GOOD_LABELS = {
  ShengChi: { en:"Sheng Chi",  cn:"生氣", desc:"Success, prosperity, vitality. Best for wealth." },
  TianYi:   { en:"Tian Yi",    cn:"天醫", desc:"Health, healing, mentor luck. Bed headboard here." },
  YanNian:  { en:"Yan Nian",   cn:"延年", desc:"Love, longevity, family harmony." },
  FuWei:    { en:"Fu Wei",     cn:"伏位", desc:"Stability, personal growth, good for study." }
};
const BAD_LABELS = {
  HuoHai:  { en:"Huo Hai",  cn:"禍害", desc:"Misfortune, accidents, lawsuits." },
  WuGui:   { en:"Wu Gui",   cn:"五鬼", desc:"Five Ghosts — quarrels, theft, fire." },
  LiuSha:  { en:"Liu Sha",  cn:"六煞", desc:"Six Killings — lost income, scandal." },
  JueMing: { en:"Jue Ming", cn:"絕命", desc:"Total Loss — worst direction. Avoid sleeping facing here." }
};

function kuaDirectionDeg(dir) {
  // Each named direction owns 45° centered on its cardinal heading.
  const c = DIRECTION_DEG[dir];
  return { center: c, from: (c - 22.5 + 360) % 360, to: (c + 22.5) % 360 };
}

/* ------------------------------------------------------------
   1c. ANNUAL FLYING STARS (流年飛星), PERIOD, SAN SHA & TAI SUI
   Computed purely mathematically for any year (O(1), zero disk overhead):
   - Center star rotates backward every year (2024→3, 2025→2, 2026→1, 2027→9…).
   - Flies forward through the Lo Shu sequence from center:
     C(+0) → NW(+1) → W(+2) → NE(+3) → S(+4) → N(+5) → SW(+6) → E(+7) → SE(+8).
   - Xuan Kong 20-year Period: 2024–2043 = Period 9, 2044–2063 = Period 1.
   ------------------------------------------------------------ */
const STAR_CATALOG = {
  1: { n: 1, cn: "一白貪狼", tone: "good" },
  2: { n: 2, cn: "二黑巨門", tone: "bad"  },
  3: { n: 3, cn: "三碧祿存", tone: "warn" },
  4: { n: 4, cn: "四綠文曲", tone: "warn" },
  5: { n: 5, cn: "五黃廉貞", tone: "bad"  },
  6: { n: 6, cn: "六白武曲", tone: "warn" },
  7: { n: 7, cn: "七赤破軍", tone: "bad"  },
  8: { n: 8, cn: "八白左輔", tone: "good" },
  9: { n: 9, cn: "九紫右弼", tone: "good" }
};

const PALACE_OFFSET = { C: 0, NW: 1, W: 2, NE: 3, S: 4, N: 5, SW: 6, E: 7, SE: 8 };

const PERIOD_CN = {
  1: "一運", 2: "二運", 3: "三運", 4: "四運", 5: "五運",
  6: "六運", 7: "七運", 8: "八運", 9: "九運"
};

function getAnnualCenterStar(year) {
  const r = ((11 - (year % 9)) % 9 + 9) % 9;
  return r === 0 ? 9 : r;
}

function getAnnualFlyingStars(year) {
  const center = getAnnualCenterStar(year);
  const out = {};
  for (const [palace, offset] of Object.entries(PALACE_OFFSET)) {
    const n = ((center - 1 + offset) % 9) + 1;
    out[palace] = STAR_CATALOG[n];
  }
  return out;
}

function findStarPalace(starsMap, starNum) {
  for (const [palace, star] of Object.entries(starsMap)) {
    if (star && star.n === starNum) return palace;
  }
  return "C";
}

function getXuanKongPeriod(year) {
  return ((Math.floor((year - 1864) / 20) % 9) + 9) % 9 + 1;
}

function getSanShaDir(trine) {
  return { Fire: "N", Water: "S", Wood: "W", Metal: "E" }[trine] || "N";
}

function getYearInfo(year) {
  const branchIndex = ((year - 4) % 12 + 12) % 12;
  const stemIndex   = ((year - 4) % 10 + 10) % 10;
  const animal = ZODIAC[branchIndex];
  const stem = STEMS_FULL[stemIndex];
  const [branchPinyin, branchCn] = animal.branch.trim().split(/\s+/);
  const flyingStars = getAnnualFlyingStars(year);
  const centerStar = flyingStars.C;
  const period = getXuanKongPeriod(year);
  const kin = getKin(animal.en);
  const sanShaDir = getSanShaDir(kin.trine);
  const taiSuiPalace = ANIMAL_PALACE[animal.en] || "N";
  return {
    year,
    branchIndex,
    stemIndex,
    animal,
    stem,
    branchCn,
    branchPinyin,
    ganzhi: `${stem.cn}${branchCn}`,
    ganzhiPinyin: `${stem.pinyin} ${branchPinyin}`,
    lny: getLunarNewYear(year),
    centerStar,
    flyingStars,
    period,
    sanShaDir,
    taiSuiPalace
  };
}

function computeAnnualStanding(userAnimalEn, targetYear) {
  const yInfo = getYearInfo(targetYear);
  const yAnimal = yInfo.animal.en;
  const uAnimal = findAnimal(userAnimalEn);
  const uKin = getKin(userAnimalEn);
  const yKin = getKin(yAnimal);

  let type = "neutral";
  let tone = "neutral";
  if (userAnimalEn === yAnimal) {
    type = "benming";
    tone = "primary";
  } else if (uKin.clash === yAnimal) {
    type = "clash";
    tone = "clash";
  } else if (yKin.allies.includes(userAnimalEn)) {
    type = "ally";
    tone = "ally";
  } else if (LIU_HE[userAnimalEn] === yAnimal) {
    type = "liu";
    tone = "liu";
  } else if (isXing(userAnimalEn, yAnimal)) {
    type = "xing";
    tone = "harm";
  } else if (LIU_HAI[userAnimalEn] === yAnimal) {
    type = "hai";
    tone = "harm";
  } else if (LIU_PO[userAnimalEn] === yAnimal) {
    type = "po";
    tone = "harm";
  }

  const thirdAllyEn = yKin.allies.find(en => en !== userAnimalEn) || yKin.allies[0] || "";
  const star9Palace = findStarPalace(yInfo.flyingStars, 9);
  const star8Palace = findStarPalace(yInfo.flyingStars, 8);
  const userPalace = ANIMAL_PALACE[userAnimalEn] || "N";
  const userStar = yInfo.flyingStars[userPalace];

  const palaceLabel = (p) => (p === "C" ? t("stars.cell.center") : t(`dir.${p}`));
  const vars = {
    year: targetYear,
    userAnimal: t(`animal.${userAnimalEn}`),
    yearAnimal: t(`animal.${yAnimal}`),
    userFixed: uAnimal ? t(`dir.${uAnimal.fixed}`) : "",
    yearFixed: t(`dir.${yInfo.animal.fixed}`),
    userWealthDir: uAnimal ? t(`dir.${uAnimal.wealthDir}`) : "",
    ally1: uKin.allies[0] ? t(`animal.${uKin.allies[0]}`) : "",
    ally2: uKin.allies[1] ? t(`animal.${uKin.allies[1]}`) : "",
    thirdAlly: thirdAllyEn ? t(`animal.${thirdAllyEn}`) : "",
    yearTrine: t(`elem.${yKin.trine}`),
    liuHeOfYear: LIU_HE[yAnimal] ? t(`animal.${LIU_HE[yAnimal]}`) : "",
    userLiuHe: LIU_HE[userAnimalEn] ? t(`animal.${LIU_HE[userAnimalEn]}`) : "",
    star9Dir: palaceLabel(star9Palace),
    star8Dir: palaceLabel(star8Palace),
    starNum: userStar.n,
    starName: t(`stars.name.${userStar.n}`),
    starCn: userStar.cn,
    palace: palaceLabel(userPalace)
  };

  const label = t(`standing.${type}.label`, vars);
  const note = t(`standing.${type}.note`, vars);
  const starNote = t(`standing.starNote.${userStar.tone}`, vars);
  return { type, tone, label, note, starNote, yearInfo: yInfo };
}

// Target forecast year bounds & smart default (upcoming Lunar New Year when in Nov–Dec).
const MIN_FORECAST_YEAR = 1900;
const MAX_FORECAST_YEAR = 2199;
const FORECAST_SPAN = 20;

function defaultTargetYear() {
  const now = new Date();
  const y = now.getFullYear();
  // From November onward, default to next year so users prepare for the upcoming LNY.
  return now.getMonth() >= 10 ? y + 1 : y;
}

let selectedYear = defaultTargetYear();

// 3x3 grid layout for Lo Shu visual (modern orientation with N on top to match the compass).
const FS_GRID_LAYOUT = [
  ["NW", "N", "NE"],
  ["W",  "C", "E" ],
  ["SW", "S", "SE"]
];

/* ------------------------------------------------------------
   2. COMPASS RENDERING
   The compass has two layers:
   - A static outer gauge (stage) showing actual headings 0–359.
     We draw cardinal labels here too (they always show real N/E/S/W).
   - A rotating inner rotor with the 24-Mountain animal sectors.
     When the user enters a heading H, the rotor rotates so that
     "0° on the rotor" aligns with magnetic north relative to user facing.
   The user's facing direction is shown as a stationary needle pointing
   "up" (12 o'clock); the rotor rotates by -H so the heading H appears
   at the top of the dial.
   ------------------------------------------------------------ */

const SVG_NS = "http://www.w3.org/2000/svg";
const R_OUTER = 235;
const R_INNER = 88;
const R_DEG_LABEL = 252;        // degree labels OUTSIDE the dial
const R_SECTOR = 198;           // arc midline radius for sector ring
const R_CARDINAL = 138;         // cardinal labels (between sector ring and inner)
const SECTOR_WIDTH = 28;

const ANIMAL_SECTORS = [
  // each animal owns 30°, centered on the cardinal degrees above.
  // For Dog at 322.5° center, range 307.5–337.5.
  { key:"rat",     en:"Rat",     cn:"鼠", center:0,   highlight:null },
  { key:"ox",      en:"Ox",      cn:"牛", center:30,  highlight:null },
  { key:"tiger",   en:"Tiger",   cn:"虎", center:60,  highlight:"tiger" },
  { key:"rabbit",  en:"Rabbit",  cn:"兔", center:90,  highlight:null },
  { key:"dragon",  en:"Dragon",  cn:"龍", center:120, highlight:"clash-partial" }, // first half clashes
  { key:"snake",   en:"Snake",   cn:"蛇", center:135, highlight:"se" },
  { key:"se-real", en:"",        cn:"",   center:0,   highlight:null, skip:true } // placeholder
];

// We'll redefine sectors more cleanly below.
const SECTORS_24M = [
  // 12 animals positioned at 30° intervals from N=0
  // Center degrees for each animal:
  { key:"rat",     en:"Rat",     cn:"鼠 Zi",    center:0   },
  { key:"ox",      en:"Ox",      cn:"丑 Chou",  center:30  },
  { key:"tiger",   en:"Tiger",   cn:"寅 Yin",   center:60  },
  { key:"rabbit",  en:"Rabbit",  cn:"卯 Mao",   center:90  },
  { key:"dragon",  en:"Dragon",  cn:"辰 Chen",  center:120 },
  { key:"snake",   en:"Snake",   cn:"巳 Si",    center:150 },
  { key:"horse",   en:"Horse",   cn:"午 Wu",    center:180 },
  { key:"goat",    en:"Goat",    cn:"未 Wei",   center:210 },
  { key:"monkey",  en:"Monkey",  cn:"申 Shen",  center:240 },
  { key:"rooster", en:"Rooster", cn:"酉 You",   center:270 },
  { key:"dog",     en:"Dog",     cn:"戌 Xu",    center:300 },
  { key:"pig",     en:"Pig",     cn:"亥 Hai",   center:330 }
];

// Default wealth arcs before the user submits: only the universal SE wealth
// corner. Personal arcs (primary / allies / clash) follow the user's own zodiac.
const WEALTH_ARCS_DEFAULT = [
  { cls:"se",    from:112.5, to:157.5, label:"Wealth SE" }
];

// Build a personalized list of wealth arcs based on the user's animal:
//   - their Primary (own sign sector, 30°)
//   - their two Trine allies (each 30°)
//   - the universal SE wealth corner (112.5–157.5)
//   - their direct Clash sector (narrow 15° marker)
function buildPersonalArcs(animalEn) {
  const a = findAnimal(animalEn);
  if (!a) return WEALTH_ARCS_DEFAULT;
  const kin = getKin(animalEn);
  const arcs = [];
  // Universal SE always first so it lays under the personal highlights
  arcs.push({ cls:"se", from:112.5, to:157.5, label:"Universal SE wealth" });
  // Primary (own sector)
  arcs.push({ cls:"primary", from:a.deg - 15, to:a.deg + 15, label:`${animalEn} primary` });
  // Allies
  kin.allies.forEach(allyEn => {
    const ally = findAnimal(allyEn);
    if (ally) arcs.push({ cls:"ally", from:ally.deg - 15, to:ally.deg + 15, label:`${allyEn} ally` });
  });
  // Clash (narrow 15° marker on the back half of the opposing sign)
  const clash = findAnimal(kin.clash);
  if (clash) arcs.push({ cls:"clash", from:clash.deg - 7.5, to:clash.deg + 7.5, label:`${kin.clash} clash` });
  return arcs;
}

function drawWealthArcs(layer, animalEn) {
  if (!layer) return;
  layer.innerHTML = "";
  const arcs = animalEn ? buildPersonalArcs(animalEn) : WEALTH_ARCS_DEFAULT;
  arcs.forEach(a => {
    el("path", {
      d: arcStroke(R_SECTOR, a.from, a.to),
      class: `sector-arc ${a.cls}`,
      fill: "none",
      "stroke-width": SECTOR_WIDTH,
      opacity: a.cls === "clash" ? 0.55 : 0.92
    }, layer);
  });
  // Recolor the zodiac ring labels so they match the current personalization.
  // Default (no submission): only Snake (SE corner overlap) is highlighted.
  // Submitted: highlight the user's own sign (gold), their two trine allies (green),
  //            their clash sign (vermilion), and the SE-overlapping Snake (amber).
  recolorZodiacLabels(animalEn);
}

function recolorZodiacLabels(animalEn) {
  const labels = document.querySelectorAll(".animal-label");
  if (!labels.length) return;
  // Build a key->color map for animals on the ring.
  const colorByKey = Object.create(null);
  // SE wealth corner always overlaps Snake — keep the amber highlight in both states.
  colorByKey["snake"] = "var(--c-se)";
  if (animalEn) {
    // Personalised: own sign in gold, allies in green, clash in vermilion.
    const a = findAnimal(animalEn);
    const kin = getKin(animalEn);
    if (a) colorByKey[a.en.toLowerCase()] = "var(--c-dog)"; // own = gold
    if (kin) {
      kin.allies.forEach(allyEn => { colorByKey[allyEn.toLowerCase()] = "var(--c-tiger)"; });
      if (kin.clash) colorByKey[kin.clash.toLowerCase()] = "var(--c-horse)"; // clash = vermilion
    }
  }
  // Apply to every animal-label whose textContent matches a known sector.
  // The sector ring uses the localized label from `t(\`mountain.${key}\`)` for the
  // primary line and `s.en` for the secondary EN line.  The localized label
  // contains the Chinese branch character + (in EN) Pinyin; in ZH it's two CJK
  // characters such as "戌狗".  We match by looking for the animal's English
  // name in the label OR the branch character.
  // The compass labels can be:
  //   - The localized mountain label, EN form: "鼠 Zi" (zodiac glyph + pinyin)
  //                                ZH form: "子鼠" (earthly branch + zodiac)
  //   - The English secondary line for EN mode: "Rat", "Ox" …
  // Match against any of: zodiac glyph, earthly branch, English name.
  const matchersByKey = {
    rat:     ["\u9f20", "\u5b50", "Rat"],
    ox:      ["\u725b", "\u4e11", "Ox"],
    tiger:   ["\u864e", "\u5bc5", "Tiger"],
    rabbit:  ["\u5154", "\u536f", "Rabbit"],
    dragon:  ["\u9f8d", "\u8fb0", "Dragon"],
    snake:   ["\u86c7", "\u5df3", "Snake"],
    horse:   ["\u99ac", "\u5348", "Horse"],
    goat:    ["\u7f8a", "\u672a", "Goat"],
    monkey:  ["\u7334", "\u7533", "Monkey"],
    rooster: ["\u96de", "\u9149", "Rooster"],
    dog:     ["\u72d7", "\u620c", "Dog"],
    pig:     ["\u8c6c", "\u4ea5", "Pig"]
  };
  labels.forEach(node => {
    const text = (node.textContent || "").trim();
    // Skip cardinal/sub markers (北/東/南/西) — they keep the gold tint.
    if (["\u5317","\u6771","\u5357","\u897f"].includes(text)) return;
    // Find which sector this label belongs to.
    let key = null;
    for (const k in matchersByKey) {
      const ms = matchersByKey[k];
      if (text === ms[2] || text.includes(ms[0]) || text.includes(ms[1])) { key = k; break; }
    }
    if (!key) return;
    const fill = colorByKey[key] || "var(--ink-dim)";
    node.setAttribute("fill", fill);
    // Bolden user-relevant labels; dim the rest.
    const isHighlighted = !!colorByKey[key];
    node.setAttribute("font-weight", isHighlighted ? 700 : 500);
  });
}

// Helper: degrees (0=N, 90=E) → SVG coordinates (SVG y is down, 0 at top).
// In SVG, angle 0 is to the right (east). To map compass: x = r*sin(theta), y = -r*cos(theta).
function polar(r, deg) {
  const rad = (deg - 90) * Math.PI / 180; // shift so 0deg maps to east; we want 0=N up
  // We want: 0° → up. So compute differently:
  const t = (deg) * Math.PI / 180;
  return { x: r * Math.sin(t), y: -r * Math.cos(t) };
}

function arcPath(rOuter, rInner, fromDeg, toDeg) {
  // sweep from fromDeg to toDeg clockwise
  const a = polar(rOuter, fromDeg);
  const b = polar(rOuter, toDeg);
  const c = polar(rInner, toDeg);
  const d = polar(rInner, fromDeg);
  const large = (toDeg - fromDeg) % 360 > 180 ? 1 : 0;
  return `M ${a.x} ${a.y} A ${rOuter} ${rOuter} 0 ${large} 1 ${b.x} ${b.y} L ${c.x} ${c.y} A ${rInner} ${rInner} 0 ${large} 0 ${d.x} ${d.y} Z`;
}

function arcStroke(r, fromDeg, toDeg) {
  const a = polar(r, fromDeg);
  const b = polar(r, toDeg);
  const large = ((toDeg - fromDeg + 360) % 360) > 180 ? 1 : 0;
  return `M ${a.x} ${a.y} A ${r} ${r} 0 ${large} 1 ${b.x} ${b.y}`;
}

function el(name, attrs={}, parent) {
  const e = document.createElementNS(SVG_NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

/* ------------------------------------------------------------
   2b. KUA & FLYING STARS OVERLAYS on the compass
   Drawn into a separate <g> inside the rotor that we rebuild
   whenever the toggle state or the user data changes.
   ------------------------------------------------------------ */
let currentInfo = null; // last computed zodiac+kua info

function renderOverlays() {
  const overlay = document.getElementById("overlay-layer");
  if (!overlay) return;
  overlay.innerHTML = "";

  const showKua = document.getElementById("toggle-kua")?.checked;
  const showStars = document.getElementById("toggle-stars")?.checked;
  const showDog = document.getElementById("toggle-dog")?.checked;

  // Hide/show wealth arcs and rebuild them personalized for the user's animal.
  const wealthToggleLabel = document.querySelector('[data-i18n="compass.toggle.dog"]');
  if (wealthToggleLabel) {
    wealthToggleLabel.textContent = currentInfo?.animal
      ? t("compass.toggle.dog.tpl", { animal: t(`animal.${currentInfo.animal.en}`) })
      : t("compass.toggle.dog");
  }
  const wealth = document.getElementById("wealth-layer");
  if (wealth) {
    wealth.style.display = showDog ? "" : "none";
    drawWealthArcs(wealth, currentInfo?.animal?.en || null);
  }

  // Kua wedges — inner ring (between cardinal labels and inner sigil)
  if (showKua && currentInfo && currentInfo.kua) {
    const k = currentInfo.kua;
    const table = KUA_TABLE[k.number];
    const R_K_OUT = R_CARDINAL - 12;
    const R_K_IN = R_INNER + 14;
    Object.entries(table.good).forEach(([key, dir]) => {
      const { from, to, center } = kuaDirectionDeg(dir);
      const p = el("path", {
        d: arcPath(R_K_OUT, R_K_IN, from, to),
        class: "kua-wedge good"
      }, overlay);
      const lp = polar((R_K_OUT + R_K_IN) / 2, center);
      const tx = el("text", {
        x: lp.x, y: lp.y, class: "kua-wedge-label",
        "text-anchor":"middle", "dominant-baseline":"middle"
      }, overlay);
      tx.textContent = GOOD_LABELS[key].en.split(" ").map(w=>w[0]).join("");
      // shorter abbreviation
    });
    Object.entries(table.bad).forEach(([key, dir]) => {
      const { from, to } = kuaDirectionDeg(dir);
      el("path", {
        d: arcPath(R_K_OUT, R_K_IN, from, to),
        class: "kua-wedge bad"
      }, overlay);
    });
  }

  // Flying-stars overlay — small numbered chips at each cardinal/sub-cardinal.
  if (showStars) {
    const stars = getAnnualFlyingStars(selectedYear);
    const R_FS_OUT = R_OUTER - 4;
    const R_FS_IN = R_OUTER - 32;
    Object.entries(stars).forEach(([dir, star]) => {
      if (dir === "C") return; // center is shown separately
      const c = DIRECTION_DEG[dir];
      const from = (c - 22.5 + 360) % 360;
      const to = (c + 22.5) % 360;
      el("path", {
        d: arcPath(R_FS_OUT, R_FS_IN, from, to),
        class: `fs-arc-${star.tone}`
      }, overlay);
      const lp = polar((R_FS_OUT + R_FS_IN) / 2, c);
      const tx = el("text", {
        x: lp.x, y: lp.y, class: `fs-num-overlay ${star.tone}`,
        "text-anchor":"middle", "dominant-baseline":"middle"
      }, overlay);
      tx.textContent = star.n;
    });
  }
}

function buildCompass() {
  const svg = document.getElementById("compass");
  svg.innerHTML = "";

  // Outer dial background
  el("circle", { cx:0, cy:0, r:R_OUTER+10, class:"dial-ring" }, svg);
  el("circle", { cx:0, cy:0, r:R_OUTER, class:"dial-bg" }, svg);
  el("circle", { cx:0, cy:0, r:R_OUTER, class:"dial-ring" }, svg);

  // Stationary outer ticks every 5°, major every 30°
  // Degree labels live OUTSIDE the dial so they never collide with animal labels.
  const stageStatic = el("g", { class:"compass-stage-static" }, svg);
  for (let d = 0; d < 360; d += 5) {
    const isMajor = d % 30 === 0;
    const isMid = d % 15 === 0;
    const r1 = R_OUTER;
    const r2 = isMajor ? R_OUTER - 14 : (isMid ? R_OUTER - 9 : R_OUTER - 5);
    const a = polar(r1, d), b = polar(r2, d);
    el("line", {
      x1:a.x, y1:a.y, x2:b.x, y2:b.y,
      class: "tick" + (isMajor ? " major" : "")
    }, stageStatic);
    if (isMajor) {
      const p = polar(R_DEG_LABEL, d);
      const t = el("text", {
        x:p.x, y:p.y, class:"deg-label",
        "text-anchor":"middle", "dominant-baseline":"middle"
      }, stageStatic);
      t.textContent = d.toString().padStart(3,"0") + "°";
    }
  }

  // Outer ring tick stroke (a soft circle just inside degree labels)
  el("circle", { cx:0, cy:0, r:R_DEG_LABEL + 14, class:"dial-ring-soft" }, svg);

  // ROTOR — everything that turns when user changes heading
  const rotor = el("g", { class:"compass-rotor", id:"rotor" }, svg);

  // Wealth layer (toggleable group)
  const wealthLayer = el("g", { id:"wealth-layer" }, rotor);

  // Sector ring background (dark band)
  el("circle", { cx:0, cy:0, r:R_SECTOR + SECTOR_WIDTH/2, class:"dial-ring-soft" }, rotor);
  el("circle", { cx:0, cy:0, r:R_SECTOR - SECTOR_WIDTH/2, class:"dial-ring-soft" }, rotor);

  // Faint base fill for ALL 12 animal sectors so the wheel reads as a full Luo Pan ring
  SECTORS_24M.forEach(s => {
    el("path", {
      d: arcStroke(R_SECTOR, s.center - 15, s.center + 15),
      stroke: "#2a1d12",
      fill: "none",
      "stroke-width": SECTOR_WIDTH,
      opacity: 0.85
    }, rotor);
  });

  // Wealth-highlight arcs on top (toggleable layer). Drawn fresh each time so we can
  // personalize per user. Shows only the universal SE corner until a user submits.
  drawWealthArcs(wealthLayer, null);

  // 24-Mountain dividing lines (every 15°)
  for (let d=7.5; d<360; d+=15) {
    const a = polar(R_SECTOR + SECTOR_WIDTH/2, d);
    const b = polar(R_SECTOR - SECTOR_WIDTH/2, d);
    el("line", { x1:a.x, y1:a.y, x2:b.x, y2:b.y, class:"tick", opacity:.4 }, rotor);
  }

  // Animal labels just OUTSIDE the colored sector ring so the highlight bar
  // doesn't fight with the text.
  const R_ANIMAL_LABEL = R_SECTOR + SECTOR_WIDTH/2 + 14;
  SECTORS_24M.forEach(s => {
    const p = polar(R_ANIMAL_LABEL, s.center);
    // Neutral initial colours; recolorZodiacLabels() personalises them below.
    const isSE = s.key === "snake"; // SE wealth area overlaps Snake
    const isWealth = isSE;
    const fill = isSE ? "var(--c-se)" : "var(--ink-dim)";
    const g = el("g", {
      transform: `translate(${p.x} ${p.y})`
    }, rotor);
    const isZh = (typeof getLang === "function" && getLang() === "zh");
    // Use the localised mountain label. In ZH it is two CJK chars (e.g. "戌狗");
    // in EN it is the bilingual short "戌 Xu".
    const mountainLabel = t(`mountain.${s.key}`);
    const t1 = el("text", {
      x:0, y: isZh ? 0 : -3, class:"animal-label",
      "text-anchor":"middle", "dominant-baseline":"middle",
      fill: fill,
      "font-weight": isWealth ? 700 : 500
    }, g);
    t1.textContent = mountainLabel;
    if (!isZh) {
      const t2 = el("text", {
        x:0, y:9, class:"animal-label",
        "text-anchor":"middle", "dominant-baseline":"middle",
        fill: fill, opacity: .85,
        "font-size": 9
      }, g);
      t2.textContent = s.en;
    }
  });

  // Colour the zodiac labels for the current user (own / allies / clash).
  recolorZodiacLabels(currentInfo?.animal?.en || null);

  // Inner ring background
  el("circle", { cx:0, cy:0, r:R_CARDINAL + 18, class:"dial-ring-soft" }, rotor);

  // Cardinal + sub-cardinal labels INSIDE the rotor (so they show real direction marks turning with the dial).
  // In ZH mode we show only the Chinese label (e.g. "北"). In EN mode we show "N" with a small "北" subscript.
  const isZhCard = (typeof getLang === "function" && getLang() === "zh");
  const cardinals = [
    { d:0,   key:"N",  major:true },
    { d:45,  key:"NE" },
    { d:90,  key:"E",  major:true },
    { d:135, key:"SE" },
    { d:180, key:"S",  major:true },
    { d:225, key:"SW" },
    { d:270, key:"W",  major:true },
    { d:315, key:"NW" }
  ];
  cardinals.forEach(c => {
    const p = polar(R_CARDINAL, c.d);
    const g = el("g", { transform: `translate(${p.x} ${p.y})` }, rotor);
    const label = t(`cardinal.${c.key}`);
    const tNode = el("text", {
      x:0, y: (c.major && !isZhCard) ? -6 : 0,
      class: c.major ? "cardinal-label" : "subcardinal-label",
      "text-anchor":"middle", "dominant-baseline":"middle"
    }, g);
    tNode.textContent = label;
    // In EN mode, add the Chinese cardinal underneath the major points for richness.
    if (c.major && !isZhCard) {
      const enToCn = { N:"北", E:"東", S:"南", W:"西" };
      const t2 = el("text", {
        x:0, y:14, class:"animal-label",
        fill: "var(--gold)", opacity:.7,
        "text-anchor":"middle", "dominant-baseline":"middle",
        "font-size": 12
      }, g);
      t2.textContent = enToCn[c.key];
    }
  });

  // Inner gold ring
  el("circle", { cx:0, cy:0, r:R_INNER + 10, class:"dial-center-ring" }, rotor);
  el("circle", { cx:0, cy:0, r:R_INNER, fill:"#0e0805", stroke:"var(--gold-deep)", "stroke-width":1 }, rotor);

  // 8 Trigrams (Bagua) symbols inside the inner circle
  const trigrams = [
    { d:0,   sym:"☷", name:"Kun (Earth)" },        // hmm Kun is SW typically; we'll keep plain compass-only
  ];
  // Skip Bagua to keep design clean; instead, place the user's branch mark at center.

  // Overlay layer (Kua + Flying Stars) — above sectors, below center sigil
  el("g", { id:"overlay-layer" }, rotor);

  // Center sigil — user's branch character (or the selected forecast year's branch)
  const centerG = el("g", {}, rotor);
  el("circle", { cx:0, cy:0, r:30, fill:"#1a0e04", stroke:"var(--gold)", "stroke-width":1 }, centerG);
  const sigilChar = currentInfo
    ? currentInfo.animal.branch.trim().split(/\s+/).pop()
    : getYearInfo(selectedYear).branchCn;
  const dogText = el("text", {
    id:"center-sigil",
    x:0, y:0, "text-anchor":"middle", "dominant-baseline":"middle",
    fill:"var(--gold)",
    "font-family":"\"Noto Serif SC\", serif",
    "font-size": 32, "font-weight":600
  }, centerG);
  dogText.textContent = sigilChar;

  // STATIC overlay (does NOT rotate): the user-facing needle pointing UP
  const stageOverlay = el("g", {}, svg);
  // Needle north (up) - red arrow
  const needle = el("g", {}, stageOverlay);
  el("path", {
    d:`M 0 ${-R_OUTER+22} L 8 0 L 0 14 L -8 0 Z`,
    class:"needle-n"
  }, needle);
  el("path", {
    d:`M 0 ${R_OUTER-22} L 8 0 L 0 -14 L -8 0 Z`,
    class:"needle-s",
    opacity:.55
  }, needle);
  // pivot
  el("circle", { cx:0, cy:0, r:8, class:"needle-pivot" }, stageOverlay);
  el("circle", { cx:0, cy:0, r:3, fill:"#1a0e04" }, stageOverlay);

  // "FACING" tick at top of stage
  const top = polar(R_OUTER + 18, 0);
  const facingTxt = el("text", {
    x:top.x, y:top.y - 6, class:"deg-label facing-label",
    fill:"var(--gold)",
    "text-anchor":"middle"
  }, stageOverlay);
  facingTxt.textContent = t("compass.facing");
}

function populateYearSelect() {
  const select = document.getElementById("target-year");
  const customWrap = document.getElementById("custom-year-wrap");
  const customInput = document.getElementById("target-year-custom");
  if (!select) return;

  const isZh = (typeof getLang === "function" && getLang() === "zh");
  const base = defaultTargetYear();
  const calYear = new Date().getFullYear();
  const startYear = Math.max(MIN_FORECAST_YEAR, Math.min(base, calYear));
  const endYear = Math.min(MAX_FORECAST_YEAR, base + FORECAST_SPAN);

  const options = [];
  for (let y = startYear; y <= endYear; y++) {
    const info = getYearInfo(y);
    const elemLocal = t(`elem.${info.stem.element}`);
    const animalLocal = t(`animal.${info.animal.en}`);
    let tag = "";
    if (y === base && base !== calYear) tag = ` · ${t("calc.year.nextTag")}`;
    else if (y === calYear) tag = ` · ${t("calc.year.currentTag")}`;
    const label = isZh
      ? `${y} · ${info.ganzhi}${elemLocal}${animalLocal}年${tag}`
      : `${y} · ${elemLocal} ${animalLocal} (${info.ganzhi})${tag}`;
    options.push(`<option value="${y}">${label}</option>`);
  }
  options.push(`<option value="custom">${t("calc.year.customOption")}</option>`);
  select.innerHTML = options.join("");

  if (customInput) {
    customInput.placeholder = t("calc.year.customPlaceholder");
  }

  if (selectedYear >= startYear && selectedYear <= endYear) {
    select.value = String(selectedYear);
    if (customWrap) customWrap.classList.add("hidden");
  } else {
    select.value = "custom";
    if (customWrap) customWrap.classList.remove("hidden");
    if (customInput) customInput.value = String(selectedYear);
  }
}

function setTargetYear(year, opts) {
  const num = Number(year);
  if (!Number.isInteger(num) || num < MIN_FORECAST_YEAR || num > MAX_FORECAST_YEAR) return;
  selectedYear = num;

  const select = document.getElementById("target-year");
  const customWrap = document.getElementById("custom-year-wrap");
  const customInput = document.getElementById("target-year-custom");

  if (!opts || !opts.fromCustomInput) {
    const hasOption = select && Array.from(select.options).some(o => o.value === String(selectedYear));
    if (hasOption) {
      select.value = String(selectedYear);
      if (customWrap) customWrap.classList.add("hidden");
    } else if (select) {
      select.value = "custom";
      if (customWrap) customWrap.classList.remove("hidden");
      if (customInput) customInput.value = String(selectedYear);
    }
  }

  renderYearUI();
  renderOverlays();
  if (currentInfo) {
    renderResult(currentInfo);
  }
  renderPlacements(); // year-aware bullets follow the presiding year
  const sigil = document.getElementById("center-sigil");
  if (sigil && !currentInfo) {
    sigil.textContent = getYearInfo(selectedYear).branchCn;
  }
}

function renderYearUI() {
  const yInfo = getYearInfo(selectedYear);
  const isZh = (typeof getLang === "function" && getLang() === "zh");
  const yearAnimal = t(`animal.${yInfo.animal.en}`);
  const yearElement = t(`elem.${yInfo.stem.element}`);
  const yearTitle = isZh
    ? `${yInfo.ganzhi}${yearElement}${yearAnimal}年`
    : `Year of the ${yearElement} ${yearAnimal}`;
  const periodCn = PERIOD_CN[yInfo.period] || `第${yInfo.period}運`;
  const centerName = t(`stars.name.${yInfo.centerStar.n}`);
  const taiSuiDir = t(`dir.${yInfo.animal.fixed}`);
  const sanShaDir = t(`dir.${yInfo.sanShaDir}`);

  const baseVars = {
    year: yInfo.year,
    ganzhi: yInfo.ganzhi,
    ganzhiPinyin: yInfo.ganzhiPinyin,
    yearAnimal,
    yearElement,
    yearTitle,
    lny: yInfo.lny || "",
    period: yInfo.period,
    periodCn,
    centerNum: yInfo.centerStar.n,
    centerName,
    centerCn: yInfo.centerStar.cn,
    taiSuiDir,
    sanShaDir
  };

  // Hero dynamic copy
  const heroEyebrow = document.getElementById("hero-eyebrow");
  if (heroEyebrow) {
    heroEyebrow.textContent = t(yInfo.lny ? "hero.eyebrow.tpl" : "hero.eyebrow.noLny", baseVars);
  }
  const heroTitleYear = document.getElementById("hero-title-year");
  if (heroTitleYear) {
    heroTitleYear.innerHTML = t("hero.title.yearTpl", baseVars);
  }
  const heroLede = document.getElementById("hero-lede");
  if (heroLede) {
    heroLede.innerHTML = t("hero.lede.tpl", baseVars);
  }
  const heroMeta = document.getElementById("hero-meta");
  if (heroMeta) {
    const p9 = findStarPalace(yInfo.flyingStars, 9);
    const p8 = findStarPalace(yInfo.flyingStars, 8);
    const p5 = findStarPalace(yInfo.flyingStars, 5);
    const dirName = (p) => (p === "C" ? t("stars.cell.center") : t(`dir.${p}`));
    heroMeta.innerHTML = [
      `<span>${t("hero.meta.taisui", { ...baseVars, dir: taiSuiDir, range: animalRangeStr(yInfo.animal.deg) })}</span>`,
      `<span>${t("hero.meta.star9", { ...baseVars, dir: dirName(p9) })}</span>`,
      `<span>${t("hero.meta.star8", { ...baseVars, dir: dirName(p8) })}</span>`,
      `<span>${t("hero.meta.star5", { ...baseVars, dir: dirName(p5) })}</span>`
    ].join("");
  }

  // Compass Flying Stars toggle label
  const starsToggleLabel = document.getElementById("toggle-stars-label");
  if (starsToggleLabel) {
    starsToggleLabel.textContent = t("compass.toggle.stars.tpl", baseVars);
  }

  // Step 04 Flying Stars heading & intro
  const starsHeading = document.getElementById("stars-heading");
  if (starsHeading) {
    starsHeading.textContent = t("stars.heading.tpl", baseVars);
  }
  const starsIntro = document.getElementById("stars-intro");
  if (starsIntro) {
    starsIntro.innerHTML = t(yInfo.lny ? "stars.intro.tpl" : "stars.intro.noLny.tpl", baseVars);
  }

  // Year switcher bar
  const barTitle = document.getElementById("year-bar-title");
  if (barTitle) barTitle.textContent = t("yearbar.title", baseVars);
  const barMeta = document.getElementById("year-bar-meta");
  if (barMeta) barMeta.textContent = t(yInfo.lny ? "yearbar.meta" : "yearbar.meta.noLny", baseVars);

  const prevBtn = document.getElementById("year-prev");
  if (prevBtn) {
    prevBtn.disabled = selectedYear <= MIN_FORECAST_YEAR;
    prevBtn.setAttribute("aria-label", t("yearbar.prev.aria"));
  }
  const nextBtn = document.getElementById("year-next");
  if (nextBtn) {
    nextBtn.disabled = selectedYear >= MAX_FORECAST_YEAR;
    nextBtn.setAttribute("aria-label", t("yearbar.next.aria"));
  }

  const upcomingBtn = document.getElementById("year-upcoming-btn");
  const defaultY = defaultTargetYear();
  if (upcomingBtn) {
    upcomingBtn.textContent = t("yearbar.reset", { year: defaultY });
    upcomingBtn.classList.toggle("hidden", selectedYear === defaultY);
  }

  buildFlyingGrid();
}

function buildFlyingGrid() {
  const grid = document.getElementById("flying-grid");
  if (!grid) return;
  const stars = getAnnualFlyingStars(selectedYear);
  grid.innerHTML = "";
  FS_GRID_LAYOUT.forEach(row => {
    row.forEach(dir => {
      const star = stars[dir];
      const isCenter = dir === "C";
      const cell = document.createElement("div");
      cell.className = "fs-cell" + (isCenter ? " center" : "") + " s-" + star.tone;
      const dirLabel = isCenter ? t("stars.cell.center") : t(`dir.short.${dir}`);
      cell.innerHTML = `
        <div class="fs-num">${star.n}</div>
        <div class="fs-name">${star.cn}</div>
        <div class="fs-dir">${dirLabel}</div>
      `;
      grid.appendChild(cell);
    });
  });
  buildStarList();
}

function buildStarList() {
  const list = document.getElementById("star-list");
  if (!list) return;
  const yInfo = getYearInfo(selectedYear);
  const stars = yInfo.flyingStars;
  const order = [9, 8, 1, 4, 6, 3, 2, 5, 7];
  const userAnimalEn = currentInfo ? currentInfo.animal.en : null;
  const userPalace = userAnimalEn ? ANIMAL_PALACE[userAnimalEn] : null;
  const isZh = (typeof getLang === "function" && getLang() === "zh");

  list.innerHTML = order.map(n => {
    const star = STAR_CATALOG[n];
    const palace = findStarPalace(stars, n);
    const palaceLabel = palace === "C" ? t("stars.cell.center") : t(`dir.short.${palace}`);
    const starName = t(`stars.name.${n}`);
    let badges = "";
    let ctx = "";

    if (userPalace && palace === userPalace) {
      badges += `<span class="star-badge">${t("stars.tag.yourSector")}</span>`;
      const animalLocal = t(`animal.${userAnimalEn}`);
      if (star.tone === "good") {
        ctx += t("stars.ctx.goodYourSector", { animal: animalLocal, year: selectedYear });
      } else if (star.tone === "bad") {
        ctx += t("stars.ctx.badYourSector", { animal: animalLocal, year: selectedYear });
      }
    }
    if (palace === yInfo.taiSuiPalace) {
      badges += `<span class="star-badge is-taisui">${t("stars.tag.taiSui")}</span>`;
    }
    if (palace === "SE") {
      badges += `<span class="star-badge is-se">${t("stars.tag.universalSE")}</span>`;
      if (star.tone === "bad") {
        ctx += t("stars.ctx.badSE", { year: selectedYear });
      } else if (star.tone === "good") {
        ctx += t("stars.ctx.goodSE", { year: selectedYear });
      }
    }

    const titleHtml = isZh
      ? `<b>${starName} · ${palaceLabel}</b>${badges}`
      : `<b>${starName} · ${palaceLabel}</b>${badges}`;
    const descHtml = t(`stars.desc.${n}`) + ctx;
    return `<li><span class="star-chip s-${star.tone}">${n}</span><div>${titleHtml}<span>${descHtml}</span></div></li>`;
  }).join("");
}

function setRotation(deg) {
  const rotor = document.getElementById("rotor");
  if (!rotor) return;
  // Negative because turning the dial -H makes heading H appear at the top.
  rotor.setAttribute("transform", `rotate(${-deg})`);
  document.getElementById("rot-value").textContent = Math.round(deg);
}

/* ------------------------------------------------------------
   3a. KUA RESULT RENDERING
   ------------------------------------------------------------ */
function renderKua(kua) {
  const wrap = document.getElementById("kua-result");
  wrap.classList.add("has-data");
  const tbl = KUA_TABLE[kua.number];
  const groupColor = kua.group === "East" ? "var(--jade-soft)" : "var(--gold)";
  const groupLabel = kua.group === "East" ? t("kua.group.east.label") : t("kua.group.west.label");
  const groupName  = kua.group === "East" ? t("kua.group.east")       : t("kua.group.west");
  const groupNote  = kua.group === "East" ? t("kua.note.east")        : t("kua.note.west");
  const trigramLocal = t(`kua.trigram.${kua.number}`);

  const goodRows = Object.entries(tbl.good).map(([key, dir]) => {
    const meta = GOOD_LABELS[key]; // for cn fallback
    const nameLocal = t(`kua.${key}.name`);
    const descLocal = t(`kua.${key}.desc`);
    const c = DIRECTION_DEG[dir];
    const dirShort = t(`dir.short.${dir}`);
    return `<li><b>${meta.cn} ${nameLocal}</b><span class="deg">${dirShort} · ${c}°</span><span>${descLocal}</span></li>`;
  }).join("");
  const badRows = Object.entries(tbl.bad).map(([key, dir]) => {
    const meta = BAD_LABELS[key];
    const nameLocal = t(`kua.${key}.name`);
    const descLocal = t(`kua.${key}.desc`);
    const c = DIRECTION_DEG[dir];
    const dirShort = t(`dir.short.${dir}`);
    return `<li><b>${meta.cn} ${nameLocal}</b><span class="deg">${dirShort} · ${c}°</span><span>${descLocal}</span></li>`;
  }).join("");

  const computedLine = (kua.gender === "male"
    ? t("kua.computedFor.male")
    : t("kua.computedFor.female")) + ` <b>${kua.effYear}</b>` + t("kua.computedTail");

  wrap.innerHTML = `
    <div class="kua-summary">
      <div class="kua-number">
        <span class="num">${kua.number}</span>
        <span class="grp">${groupName}</span>
      </div>
      <div class="kua-headline">
        <h3>${t("kua.youAre")} <b>${kua.number}</b> · ${trigramLocal} <span style="color:${groupColor}">(${groupLabel})</span></h3>
        <p>${groupNote}</p>
        <p style="margin-top:8px">${computedLine}</p>
      </div>
    </div>
    <div class="kua-grid">
      <div class="kua-col good">
        <h4><span class="pip"></span>${t("kua.col.good")}</h4>
        <ul class="kua-list">${goodRows}</ul>
      </div>
      <div class="kua-col bad">
        <h4><span class="pip"></span>${t("kua.col.bad")}</h4>
        <ul class="kua-list">${badRows}</ul>
      </div>
    </div>
  `;
}

const KUA_TRIGRAM = {
  1:"Kan 坎 (Water)", 2:"Kun 坤 (Earth)", 3:"Zhen 震 (Wood)",
  4:"Xun 巽 (Wood)",  6:"Qian 乾 (Metal)", 7:"Dui 兌 (Metal)",
  8:"Gen 艮 (Earth)", 9:"Li 離 (Fire)"
};

/* ------------------------------------------------------------
   3b. ZODIAC RESULT RENDERING
   ------------------------------------------------------------ */
function renderResult(info) {
  const el = document.getElementById("zodiac-result");
  el.classList.remove("hidden", "is-own");
  const a = info.animal;
  // Every sign gets the same highlighted card — the app follows the user's own zodiac.
  el.classList.add("is-own");

  // Localised pieces
  const animalLocal = t(`animal.${a.en}`);
  const fixedLocal = t(`dir.${a.fixed}`);
  const wealthLocal = t(`dir.${a.wealthDir}`);
  // "Yin Fire Dog" / "陰火狗" — Chinese reads stem+element+animal contiguous (no space)
  const isZh = (typeof getLang === "function" && getLang() === "zh");
  const elementLocal = isZh
    ? `${t(`yy.${info.yinyang}`)}${t(`elem.${info.element}`)}`
    : `${t(`yy.${info.yinyang}`)} ${t(`elem.${info.element}`)}`;
  const sixtyAnimal = isZh
    ? `${elementLocal}${animalLocal}`
    : `${elementLocal} ${animalLocal}`;

  // Personal triangle of affinity
  const kin = getKin(a.en);
  const allyAnimals = kin.allies.map(en => findAnimal(en)).filter(Boolean);
  let trineLine = "";
  if (allyAnimals.length === 2) {
    trineLine = t("result.trineLine", {
      trine: t(`elem.${kin.trine}`),
      self:  animalLocal,
      a1:    t(`animal.${allyAnimals[0].en}`),
      a1Fixed: t(`dir.${allyAnimals[0].fixed}`),
      a1Deg: allyAnimals[0].deg,
      a2:    t(`animal.${allyAnimals[1].en}`),
      a2Fixed: t(`dir.${allyAnimals[1].fixed}`),
      a2Deg: allyAnimals[1].deg
    });
  }

  // Dynamic Tai Sui standing for the selected forecast year
  const standing = computeAnnualStanding(a.en, selectedYear);
  const yInfo = standing.yearInfo;
  const toneClass = `standing-${standing.tone}`;
  const standingPill = t("result.standing.pill.tpl", {
    year: yInfo.year,
    ganzhi: yInfo.ganzhi,
    yearElement: t(`elem.${yInfo.stem.element}`),
    yearAnimal: t(`animal.${yInfo.animal.en}`)
  });
  const standingLabel = standing.label;
  const standingNote = standing.note;
  const standingStarNote = standing.starNote;

  const lny = info.lunarNewYear;
  const lnyNote = info.crossedLNY
    ? t("result.lny.crossed", { lny, year: info.effYear })
    : t("result.lny.normal",  { lny, year: info.effYear });

  const hourLine = info.hourBranch ? `<b>${t(`hour.${info.hourBranch.key}`)}</b>` : "—";

  // Personal sector summary line. Normalize to 0–360 for the Rat (which spans 345–015).
  const norm = (d) => ((d % 360) + 360) % 360;
  const lo = norm(a.deg - 15), hi = norm(a.deg + 15);
  const range = a.deg === 0
    ? "345°–015°"
    : `${lo}°–${hi}°`;
  const personalSector = t("result.primarySector", {
    fixed: fixedLocal,
    animal: animalLocal,
    range
  });

  el.innerHTML = `
    <h3>${t("result.youAre")} <b>${sixtyAnimal}</b> · ${a.cn}</h3>
    <p class="res-msg">${lnyNote}</p>
    <div class="res-grid">
      <div><b>${t("result.row.branch")}</b><span class="hi">${t(`branch.${a.en}`)}</span></div>
      <div><b>${t("result.row.stem")}</b><span>${elementLocal}</span></div>
      <div><b>${t("result.row.hour")}</b><span>${hourLine}</span></div>
      <div><b>${t("result.row.fixed")}</b><span>${fixedLocal} (${a.deg}°)</span></div>
      <div><b>${t("result.row.personal")}</b><span class="hi">${wealthLocal}</span></div>
      <div><b>${t("result.row.universal")}</b><span>${t("result.row.universal.value")}</span></div>
    </div>
    <p class="res-msg">${personalSector}</p>
    ${trineLine ? `<p class="res-msg">${trineLine}</p>` : ""}
    <div class="standing ${toneClass}">
      <div class="standing-head">
        <span class="standing-pill">${standingPill}</span>
        <span class="standing-label">${standingLabel}</span>
      </div>
      <p class="standing-note">${standingNote}</p>
      <p class="standing-note" style="margin-top:8px">${standingStarNote}</p>
    </div>
  `;
}

/* ------------------------------------------------------------
   3b2. PERSONALIZED PLACEMENT CARDS
   Updates the three placement cards based on currentInfo. When no
   user has submitted yet, leaves the generic (any-zodiac) defaults in place.
   ------------------------------------------------------------ */
function placementVars(info) {
  // Returns the var bag used by all personalized placement strings.
  const a = info.animal;
  const norm = (d) => ((d % 360) + 360) % 360;
  const lo = norm(a.deg - 15), hi = norm(a.deg + 15);
  const range = a.deg === 0 ? "345°–015°" : `${lo}°–${hi}°`;
  const kin = getKin(a.en);
  const allies = kin.allies.map(en => findAnimal(en)).filter(Boolean);
  const ally1 = allies[0];
  const ally2 = allies[1];
  const a1Lo = ally1 ? norm(ally1.deg - 15) : 0;
  const a1Hi = ally1 ? norm(ally1.deg + 15) : 0;
  const ally1Range = ally1
    ? (ally1.deg === 0 ? "345°–015°" : `${a1Lo}°–${a1Hi}°`)
    : "—";
  const clash = kin.clash ? findAnimal(kin.clash) : null;
  const clashRange = clash
    ? (clash.deg === 0 ? "345°–015°" : `${norm(clash.deg - 15)}°–${norm(clash.deg + 15)}°`)
    : "";
  // The Chinese branch character (last whitespace-separated token of "Chen 辰")
  const branchChar = a.branch.split(/\s+/).pop();
  return {
    animal:       t(`animal.${a.en}`),
    branch:       branchChar,
    fixed:        t(`dir.${a.fixed}`),
    range,
    ally1:        ally1 ? t(`animal.${ally1.en}`) : "—",
    ally1Fixed:   ally1 ? t(`dir.${ally1.fixed}`) : "—",
    ally1Range,
    ally2:        ally2 ? t(`animal.${ally2.en}`) : "—",
    trine:        t(`elem.${kin.trine}`),
    clash:        clash ? t(`animal.${clash.en}`) : "",
    clashFixed:   clash ? t(`dir.${clash.fixed}`) : "",
    clashRange
  };
}

function interpolate(template, vars) {
  return template.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ""));
}

function renderPlacements() {
  const frogTitle = document.querySelector('[data-i18n="placements.frog.title"]');
  const frogTag   = document.querySelector('[data-i18n="placements.frog.tag"]');
  const frogList  = document.querySelector('[data-i18n-list="placements.frog.list"]');
  const shipTitle = document.querySelector('[data-i18n="placements.ship.title"]');
  const shipTag   = document.querySelector('[data-i18n="placements.ship.tag"]');
  const shipList  = document.querySelector('[data-i18n-list="placements.ship.list"]');
  const figTitle  = document.querySelector('[data-i18n="placements.dog.title"]');
  const figTag    = document.querySelector('[data-i18n="placements.dog.tag"]');
  const figList   = document.querySelector('[data-i18n-list="placements.dog.list"]');
  if (!frogList || !shipList || !figList) return;

  // Figurine card icon shows the user's own zodiac character (generic 肖 before submit).
  const figGlyph = document.getElementById("figurine-glyph");
  if (figGlyph) figGlyph.textContent = currentInfo?.animal?.cn || "肖";

  const toItems = (arr, vars) => arr.map(li => `<li>${vars ? interpolate(li, vars) : li}</li>`).join("");
  const asArr = (v) => (Array.isArray(v) ? v : []);
  // Year-specific values (presiding year = selected forecast year).
  const yv = yearPlacementVars(selectedYear);
  const tipsList = document.querySelector('[data-i18n-list="tips.list"]');

  if (!currentInfo) {
    // No user data — generic (any-zodiac) cards, plus bullets for the selected year.
    frogList.innerHTML = toItems(asArr(t("placements.frog.list")).concat(t("placements.frog.year.tpl")), yv);
    shipList.innerHTML = toItems(asArr(t("placements.ship.list")).concat(t("placements.ship.year.tpl")), yv);
    if (figTitle) figTitle.textContent = t("placements.dog.title");
    if (figTag)   figTag.textContent   = t("placements.dog.tag");
    figList.innerHTML = toItems(asArr(t("placements.dog.list")));
    if (tipsList) tipsList.innerHTML = toItems(asArr(t("tips.list")));
    return;
  }

  const standing = computeAnnualStanding(currentInfo.animal.en, selectedYear);
  const vars = Object.assign({}, yv, placementVars(currentInfo), { standingLabel: standing.label });
  const figYearKey = ["ally", "liu"].includes(standing.type) ? "boost"
                   : standing.type === "neutral" ? "steady"
                   : "cure"; // benming, clash, xing, hai, po

  // Card 1 — frog (personal sector + this year's wealth stars)
  frogList.innerHTML = toItems(asArr(t("placements.frog.list.personal")).concat(t("placements.frog.year.tpl")), vars);

  // Card 2 — ship (personal ally sector + this year's afflictions to avoid)
  shipList.innerHTML = toItems(asArr(t("placements.ship.list.personal")).concat(t("placements.ship.year.tpl")), vars);

  // Card 3 — figurine (rename + retag + repopulate, plus Tai Sui standing for the year)
  if (figTitle) figTitle.textContent = interpolate(t("placements.figurine.title"), vars);
  if (figTag)   figTag.textContent   = interpolate(t("placements.figurine.tag"), vars);
  figList.innerHTML = toItems(asArr(t("placements.figurine.list.personal")).concat(t(`placements.figurine.year.${figYearKey}`)), vars);

  // Tips — swap the generic clash-zone tip (last item) for the user's own clash sector.
  const tipsItems = asArr(t("tips.list"));
  if (tipsList && tipsItems.length && vars.clash) {
    const items = tipsItems.slice(0, -1).concat(interpolate(t("tips.clash.personal"), vars));
    tipsList.innerHTML = toItems(items);
  }
}

// Values for the selected (presiding) year used by the placement cards.
function yearPlacementVars(year) {
  const y = getYearInfo(year);
  const pl = (p) => (p === "C" ? t("stars.cell.center") : t(`dir.${p}`));
  return {
    year,
    yearAnimal: t(`animal.${y.animal.en}`),
    star8Dir:   pl(findStarPalace(y.flyingStars, 8)),
    star9Dir:   pl(findStarPalace(y.flyingStars, 9)),
    star5Dir:   pl(findStarPalace(y.flyingStars, 5)),
    sanShaDir:  t(`dir.${y.sanShaDir}`),
    taiSuiDir:  t(`dir.${y.taiSuiPalace}`)
  };
}

/* ------------------------------------------------------------
   3c. PRINTABLE CHEAT SHEET
   Renders a styled HTML sheet, then triggers the browser print dialog.
   Works in both languages (CJK rendered natively by the browser).
   ------------------------------------------------------------ */
function buildPrintSheet() {
  const root = document.getElementById("print-sheet");
  if (!root) return;
  const isZh = (typeof getLang === "function" && getLang() === "zh");
  const today = new Date().toISOString().slice(0, 10);
  const info = currentInfo;
  const a = info ? info.animal : null;

  // ---- Identity ----
  let identity = "";
  if (info) {
    const animalLocal = t(`animal.${a.en}`);
    const elemLocal = isZh
      ? `${t(`yy.${info.yinyang}`)}${t(`elem.${info.element}`)}`
      : `${t(`yy.${info.yinyang}`)} ${t(`elem.${info.element}`)}`;
    const sixty = isZh ? `${elemLocal}${animalLocal}` : `${elemLocal} ${animalLocal}`;
    const branchLocal = t(`branch.${a.en}`);
    const fixedLocal = t(`dir.${a.fixed}`);
    const wealthLocal = t(`dir.${a.wealthDir}`);
    const hourLocal = info.hourBranch ? t(`hour.${info.hourBranch.key}`) : "—";
    identity = `
      <h2>${t("print.section.identity")}</h2>
      <p class="ps-headline">${t("result.youAre")} <b>${sixty}</b> · ${a.cn}</p>
      <table class="ps-table">
        <tr><th>${t("print.label.branch")}</th><td>${branchLocal}</td>
            <th>${t("print.label.stem")}</th><td>${elemLocal}</td></tr>
        <tr><th>${t("print.label.hour")}</th><td>${hourLocal}</td>
            <th>${t("print.label.year")}</th><td>${info.effYear}</td></tr>
        <tr><th>${t("print.label.fixed")}</th><td>${fixedLocal} (${a.deg}°)</td>
            <th>${t("print.label.personal")}</th><td>${wealthLocal}</td></tr>
        <tr><th>${t("print.label.universal")}</th><td colspan="3">${t("result.row.universal.value")}</td></tr>
      </table>
    `;
  } else {
    identity = `
      <h2>${t("print.section.identity")}</h2>
      <p class="ps-empty">— ${isZh ? "請先輸入出生日期以個人化此速查單。" : "Enter your birth date above to personalize this cheat sheet."} —</p>
    `;
  }

  // ---- Kua ----
  let kuaBlock = "";
  if (info && info.kua) {
    const k = info.kua;
    const trigram = t(`kua.trigram.${k.number}`);
    const isEast = k.group === "East";
    const groupLabel = isEast ? t("kua.group.east") : t("kua.group.west");
    const tbl = KUA_TABLE[k.number];
    const goodRows = Object.entries(tbl.good).map(([key, dir]) => {
      const name = t(`kua.${key}.name`);
      const desc = t(`kua.${key}.desc`);
      const dirLocal = t(`dir.${dir}`);
      return `<li><span class="ps-key good">${name}</span><span class="ps-dir">${dirLocal} · ${DIRECTION_DEG[dir]}°</span><span class="ps-desc">${desc}</span></li>`;
    }).join("");
    const badRows = Object.entries(tbl.bad).map(([key, dir]) => {
      const name = t(`kua.${key}.name`);
      const desc = t(`kua.${key}.desc`);
      const dirLocal = t(`dir.${dir}`);
      return `<li><span class="ps-key bad">${name}</span><span class="ps-dir">${dirLocal} · ${DIRECTION_DEG[dir]}°</span><span class="ps-desc">${desc}</span></li>`;
    }).join("");
    const groupTextOnly = isZh
      ? (isEast ? "東" : "西")
      : (isEast ? "East" : "West");
    kuaBlock = `
      <h2>${t("print.section.kua")}</h2>
      <p class="ps-headline">${t("print.kua.title", { n: k.number, trigram, group: groupTextOnly })}</p>
      <div class="ps-cols">
        <div>
          <h4 class="ps-good">${t("print.kua.good")}</h4>
          <ul class="ps-list">${goodRows}</ul>
        </div>
        <div>
          <h4 class="ps-bad">${t("print.kua.bad")}</h4>
          <ul class="ps-list">${badRows}</ul>
        </div>
      </div>
    `;
  }

  // ---- Sectors ----
  let sectorsBlock = "";
  if (info && a) {
    const norm = (d) => ((d % 360) + 360) % 360;
    const fmt = (deg) => deg === 0
      ? "345°–015°"
      : `${norm(deg - 15)}°–${norm(deg + 15)}°`;
    const animalLocal = t(`animal.${a.en}`);
    const fixedLocal = t(`dir.${a.fixed}`);
    const rows = [
      [
        t("print.sectors.primary", { animal: animalLocal }),
        `${fmt(a.deg)} (${fixedLocal})`,
        t("print.sectors.primary.note")
      ]
    ];
    const kin = getKin(a.en);
    kin.allies.forEach(allyEn => {
      const ally = findAnimal(allyEn);
      if (!ally) return;
      const allyLocal = t(`animal.${allyEn}`);
      const allyFixed = t(`dir.${ally.fixed}`);
      rows.push([
        t("print.sectors.ally", { animal: allyLocal }),
        `${fmt(ally.deg)} (${allyFixed})`,
        t("print.sectors.ally.note", { trine: t(`elem.${kin.trine}`) })
      ]);
    });
    rows.push([
      t("print.sectors.universalSE"),
      "112.5°–157.5°",
      t("print.sectors.universalSE.note")
    ]);
    const cl = findAnimal(kin.clash);
    if (cl) {
      const clashLocal = t(`animal.${kin.clash}`);
      // Normalize the clash 15° band so it never produces negative degrees.
      // For Rat (deg=0) the band wraps across north, so render as 353°–008°.
      const clashLo = norm(cl.deg - 7.5);
      const clashHi = norm(cl.deg + 7.5);
      const pad = (n) => String(Math.round(n)).padStart(3, "0");
      const clashRange = cl.deg === 0
        ? `${pad(clashLo)}°–${pad(clashHi)}°`
        : `${Math.round(clashLo)}°–${Math.round(clashHi)}°`;
      rows.push([
        t("print.sectors.clash", { animal: clashLocal }),
        `${clashRange} (${t(`dir.${cl.fixed}`)})`,
        t("print.sectors.clash.note.tpl", { year: selectedYear })
      ]);
    }
    const standing = computeAnnualStanding(a.en, selectedYear);
    sectorsBlock = `
      <h2>${t("print.section.sectors")}</h2>
      <table class="ps-sectors">
        <tbody>
          ${rows.map(r => `<tr><th>${r[0]}</th><td class="ps-deg">${r[1]}</td><td class="ps-note">${r[2]}</td></tr>`).join("")}
        </tbody>
      </table>
      <div class="ps-standing">
        <span class="ps-pill">${t("print.standing.title.tpl", { year: selectedYear })}</span>
        <b>${standing.label}</b>
        <p>${standing.note}</p>
        <p>${standing.starNote}</p>
      </div>
    `;
  }

  // ---- Flying stars (always shown for selectedYear) ----
  const yInfo = getYearInfo(selectedYear);
  const stars = yInfo.flyingStars;
  const starsGrid = FS_GRID_LAYOUT.map(row => `
    <tr>${row.map(dir => {
      const star = stars[dir];
      const isCenter = dir === "C";
      const dirLabel = isCenter ? t("stars.cell.center") : t(`dir.short.${dir}`);
      return `<td class="ps-fs ps-fs-${star.tone}${isCenter ? " ps-fs-center" : ""}">
        <span class="ps-fs-num">${star.n}</span>
        <span class="ps-fs-dir">${dirLabel}</span>
      </td>`;
    }).join("")}</tr>
  `).join("");
  const starActions = [9, 8, 1, 5, 2, 7].map(num => {
    const p = findStarPalace(stars, num);
    const dirLabel = p === "C" ? t("stars.cell.center") : t(`dir.short.${p}`);
    return `<li>${t(`print.stars.action.${num}`, { dir: dirLabel })}</li>`;
  }).join("");
  const starsBlock = `
    <h2>${t("print.section.stars.tpl", { year: selectedYear })}</h2>
    <div class="ps-stars-row">
      <table class="ps-fs-grid"><tbody>${starsGrid}</tbody></table>
      <div class="ps-fs-actions">
        <h4>${t("print.stars.actions")}</h4>
        <ul class="ps-actions">${starActions}</ul>
      </div>
    </div>
  `;

  // ---- Placements (personalize when we have a submission) ----
  let frogTxt = t("print.placements.frog");
  let shipTxt = t("print.placements.ship");
  let figTxt  = t("print.placements.figurine");
  if (info) {
    const pVars = placementVars(info);
    frogTxt = interpolate(t("print.placements.frog.personal"), pVars);
    shipTxt = interpolate(t("print.placements.ship.personal"), pVars);
    figTxt  = interpolate(t("print.placements.figurine.personal"), pVars);
  }
  const placementsBlock = `
    <h2>${t("print.section.placements")}</h2>
    <ul class="ps-placements">
      <li>${frogTxt}</li>
      <li>${shipTxt}</li>
      <li>${figTxt}</li>
    </ul>
  `;

  // ---- How to ----
  const tips = t("print.howto.tips");
  const howtoList = Array.isArray(tips) ? tips.map(tip => `<li>${tip}</li>`).join("") : "";
  const howtoBlock = `
    <h2>${t("print.section.howto")}</h2>
    <ol class="ps-howto">${howtoList}</ol>
  `;

  const subtitle = t("print.subtitle.tpl", {
    year: yInfo.year,
    ganzhi: yInfo.ganzhi,
    yearElement: t(`elem.${yInfo.stem.element}`),
    yearAnimal: t(`animal.${yInfo.animal.en}`)
  });

  root.innerHTML = `
    <article class="ps-doc" lang="${isZh ? "zh-Hant" : "en"}">
      <header class="ps-header">
        <div class="ps-eyebrow">${t("print.title")}</div>
        <h1 class="ps-title">${subtitle}</h1>
        <div class="ps-meta">${t("print.generated", { date: today })}</div>
      </header>
      <section class="ps-section">${identity}</section>
      ${kuaBlock ? `<section class="ps-section">${kuaBlock}</section>` : ""}
      ${sectorsBlock ? `<section class="ps-section">${sectorsBlock}</section>` : ""}
      <section class="ps-section">${starsBlock}</section>
      <section class="ps-section">${placementsBlock}</section>
      <section class="ps-section">${howtoBlock}</section>
      <footer class="ps-footer">${t("print.footer")}</footer>
    </article>
  `;
}

function generatePDF() {
  // Build the printable sheet for the CURRENT language and submitted info,
  // then trigger the browser's native print dialog. The browser handles
  // CJK font rendering natively — no font embedding needed.
  buildPrintSheet();
  // Set a useful document title (becomes default filename in print-to-PDF).
  const prevTitle = document.title;
  const isZh = (typeof getLang === "function" && getLang() === "zh");
  // Privacy: never put birth data or the user's sign in the title — browsers
  // record page titles in history.
  document.title = `${isZh ? "旺財羅盤" : "Wealth Compass"} · ${selectedYear} · ${isZh ? "速查單" : "cheat-sheet"}`;
  // Print on next tick so layout settles.
  setTimeout(() => {
    window.print();
    setTimeout(() => { document.title = prevTitle; }, 500);
  }, 80);
}



/* ------------------------------------------------------------
   3d. ZODIAC FORM HANDLER — also computes Kua
   ------------------------------------------------------------ */
function handleSubmit(e) {
  if (e) e.preventDefault();
  const date = document.getElementById("birth-date").value;
  const time = document.getElementById("birth-time").value || "12:00";
  const gender = document.querySelector('input[name="gender"]:checked')?.value || "male";
  if (!date) { alert(t("calc.alert.noDate")); return; }
  const info = zodiacFromDate(date, time);
  if (!info) { alert(t("calc.alert.outOfRange")); return; }
  const kuaNum = kuaFromYear(info.effYear, gender);
  info.kua = {
    number: kuaNum,
    group: KUA_GROUP[kuaNum],
    trigram: KUA_TRIGRAM[kuaNum],
    gender,
    effYear: info.effYear
  };
  currentInfo = info;
  renderResult(info);
  renderKua(info.kua);
  renderPlacements();
  buildStarList();
  const sigil = document.getElementById("center-sigil");
  if (sigil) sigil.textContent = info.animal.branch.trim().split(/\s+/).pop();
  // auto-enable kua overlay so the user immediately sees it on the dial
  const kuaToggle = document.getElementById("toggle-kua");
  if (kuaToggle && !kuaToggle.checked) kuaToggle.checked = true;
  renderOverlays();
  // Reveal the Clear button now that there's something to clear.
  setClearButtonVisible(true);
  document.getElementById("zodiac-result").scrollIntoView({ behavior:"smooth", block:"nearest" });
}

/* ------------------------------------------------------------
   3e. CLEAR / RESET — wipes every trace of the previous user's
   submission so the next person sees a blank form. Also called
   on initial page load to defeat browser autofill.
   ------------------------------------------------------------ */
// Light-weight form blanker used on initial load + bfcache restore.
// Does NOT show the confirm dialog and does NOT touch the result panels
// (since on first load they're already empty). Sole job: defeat the
// browser's automatic form re-population.
function resetFormFieldsOnly() {
  const form = document.getElementById("zodiac-form");
  if (form && typeof form.reset === "function") form.reset();
  const dateEl = document.getElementById("birth-date");
  const timeEl = document.getElementById("birth-time");
  if (dateEl) dateEl.value = "";
  if (timeEl) timeEl.value = "12:00";
  const maleRadio = document.querySelector('input[name="gender"][value="male"]');
  if (maleRadio) maleRadio.checked = true;
  // Keep forecast year synced instead of letting form.reset() revert it to option 0.
  populateYearSelect();
  const customWrap = document.getElementById("custom-year-wrap");
  if (customWrap && selectedYear === defaultTargetYear()) customWrap.classList.add("hidden");
}

function setClearButtonVisible(visible) {
  const btn = document.getElementById("clear-btn");
  if (!btn) return;
  btn.hidden = !visible;
  btn.classList.toggle("is-hidden", !visible);
}

function clearAllUserData(opts) {
  const askConfirm = !opts || opts.confirm !== false;
  if (askConfirm) {
    const msg = (typeof t === "function") ? t("compass.clear.confirm") : "Clear your data?";
    if (!window.confirm(msg)) return false;
  }

  // 1. Reset the in-memory state (and return forecast year to default upcoming LNY)
  currentInfo = null;
  selectedYear = defaultTargetYear();

  // 2. Reset the form to its default values (date/time/gender/forecast year)
  const form = document.getElementById("zodiac-form");
  if (form && typeof form.reset === "function") form.reset();
  const dateEl = document.getElementById("birth-date");
  const timeEl = document.getElementById("birth-time");
  if (dateEl) dateEl.value = "";
  if (timeEl) timeEl.value = "12:00";
  const maleRadio = document.querySelector('input[name="gender"][value="male"]');
  if (maleRadio) maleRadio.checked = true;
  populateYearSelect();

  // 3. Hide & empty the zodiac result panel
  const zr = document.getElementById("zodiac-result");
  if (zr) {
    zr.classList.add("hidden");
    zr.classList.remove("is-own");
    zr.innerHTML = "";
  }

  // 4. Restore the Kua section's empty state
  const kr = document.getElementById("kua-result");
  if (kr) {
    kr.innerHTML = '<div class="kua-empty"><p data-i18n="kua.empty">Enter your birth date in step 01 to compute your Kua number.</p></div>';
  }

  // 5. Restore default placement cards by resetting their data-i18n nodes back
  //    to the static keys, then re-applying static i18n so the active language
  //    paints the generic (any-zodiac) defaults again.
  const figTitle = document.querySelector('[data-i18n="placements.dog.title"]');
  const figTag   = document.querySelector('[data-i18n="placements.dog.tag"]');
  if (figTitle) figTitle.textContent = "";
  if (figTag)   figTag.textContent   = "";
  const lists = [
    'placements.frog.list', 'placements.ship.list', 'placements.dog.list', 'tips.list'
  ];
  lists.forEach(key => {
    const ul = document.querySelector(`[data-i18n-list="${key}"]`);
    if (ul) ul.innerHTML = ""; // applyStaticI18n re-fills from the array
  });

  // 6. Empty the print cheat-sheet container so its previous content can't
  //    leak via Print or DevTools after a clear.
  const printSheet = document.getElementById("print-sheet");
  if (printSheet) printSheet.innerHTML = "";

  // 7. Reset the Kua compass overlay toggle (auto-enabled on submit)
  const kuaToggle = document.getElementById("toggle-kua");
  if (kuaToggle) kuaToggle.checked = false;

  // 8. Re-apply static i18n to repopulate the empty zones with translated text
  if (typeof applyStaticI18n === "function") applyStaticI18n();

  // 9. Redraw dynamic year UI, compass arcs + labels
  renderYearUI();
  buildCompass();
  renderPlacements(); // currentInfo is null → resets the figurine glyph to generic
  renderOverlays();

  // 10. Hide the Clear button itself
  setClearButtonVisible(false);

  if (opts && opts.quiet) return true;

  // 11. Scroll back to the form so the next user starts at the top of the flow
  const calc = document.getElementById("calculator");
  if (calc && calc.scrollIntoView) calc.scrollIntoView({ behavior: "smooth", block: "start" });
  // Focus the date field so a screen reader / keyboard user knows we reset.
  if (dateEl && typeof dateEl.focus === "function") {
    setTimeout(() => dateEl.focus({ preventScroll: true }), 400);
  }
  return true;
}

// Re-render every dynamic widget after a language change.
function rebuildAll() {
  // Re-keep slider rotation
  const slider = document.getElementById("rotation");
  const rot = slider ? +slider.value : 0;

  populateYearSelect();
  renderYearUI();
  buildCompass();
  setRotation(rot);

  if (currentInfo) {
    renderResult(currentInfo);
    if (currentInfo.kua) renderKua(currentInfo.kua);
  }
  renderPlacements();
  renderOverlays();
}

function init() {
  // Apply localisation to static markup BEFORE building the compass
  // (so we read the correct language for dynamic labels too).
  if (typeof applyStaticI18n === "function") {
    document.documentElement.setAttribute("data-lang", typeof getLang === "function" ? getLang() : "en");
    document.documentElement.lang = (typeof getLang === "function" && getLang() === "zh") ? "zh-Hant" : "en";
    applyStaticI18n();
  }

  populateYearSelect();
  renderYearUI();
  buildCompass();

  const slider = document.getElementById("rotation");
  slider.addEventListener("input", (e) => setRotation(+e.target.value));

  document.querySelectorAll(".rot-buttons button").forEach(b => {
    b.addEventListener("click", () => {
      const v = +b.dataset.rot;
      slider.value = v;
      setRotation(v);
    });
  });

  // Forecast year selector + custom year input
  const yearSelect = document.getElementById("target-year");
  const customWrap = document.getElementById("custom-year-wrap");
  const customInput = document.getElementById("target-year-custom");

  if (yearSelect) {
    yearSelect.addEventListener("change", () => {
      if (yearSelect.value === "custom") {
        if (customWrap) customWrap.classList.remove("hidden");
        if (customInput) {
          customInput.value = String(selectedYear);
          customInput.focus();
          customInput.select();
        }
      } else {
        if (customWrap) customWrap.classList.add("hidden");
        setTargetYear(Number(yearSelect.value));
      }
    });
  }

  if (customInput) {
    const handleCustomYear = () => {
      const raw = customInput.value.trim();
      if (!/^\d{4}$/.test(raw)) return;
      const num = Number(raw);
      if (num >= MIN_FORECAST_YEAR && num <= MAX_FORECAST_YEAR) {
        setTargetYear(num, { fromCustomInput: true });
      }
    };
    customInput.addEventListener("input", handleCustomYear);
    customInput.addEventListener("change", handleCustomYear);
  }

  // Step 04 Year switcher bar controls
  document.getElementById("year-prev")?.addEventListener("click", () => {
    setTargetYear(selectedYear - 1);
  });
  document.getElementById("year-next")?.addEventListener("click", () => {
    setTargetYear(selectedYear + 1);
  });
  document.getElementById("year-upcoming-btn")?.addEventListener("click", () => {
    setTargetYear(defaultTargetYear());
  });

  // Overlay toggles
  ["toggle-dog","toggle-kua","toggle-stars"].forEach(id => {
    document.getElementById(id)?.addEventListener("change", renderOverlays);
  });

  // PDF
  document.getElementById("pdf-btn").addEventListener("click", generatePDF);

  // Clear-data button — starts hidden, revealed after a successful submit.
  const clearBtn = document.getElementById("clear-btn");
  if (clearBtn) clearBtn.addEventListener("click", () => clearAllUserData());

  const form = document.getElementById("zodiac-form");
  form.addEventListener("submit", handleSubmit);

  // Defeat browser autofill / form-restore: explicitly blank out the form on
  // initial page load so a succeeding user never sees the previous person's
  // birth date/time/gender carried over by the browser. This runs even on
  // hard reload, back-forward cache restores (pageshow), and language toggles.
  // PRIVACY: user data lives only in memory (currentInfo + the DOM). Nothing is
  // written to localStorage/sessionStorage/cookies/URL, so a reload always
  // starts empty. The only stored value is the UI language ("wc-lang").
  resetFormFieldsOnly();
  // Some browsers restore form values after scripts run — blank them again on load.
  window.addEventListener("load", () => { if (!currentInfo) resetFormFieldsOnly(); });
  window.addEventListener("pageshow", (e) => {
    // bfcache restore (e.persisted === true) re-displays the page exactly as it
    // was, results included, without re-running scripts — wipe everything.
    if (e.persisted) {
      clearAllUserData({ confirm: false, quiet: true });
      resetFormFieldsOnly();
    }
  });
  // Wipe in-memory data when the page is hidden for navigation/close, so a
  // back/forward restore can never reveal the previous person's results.
  window.addEventListener("pagehide", () => {
    if (currentInfo) clearAllUserData({ confirm: false, quiet: true });
  });

  document.getElementById("example-btn").addEventListener("click", () => {
    document.getElementById("birth-date").value = "1982-08-12";
    document.getElementById("birth-time").value = "07:30";
    const m = document.querySelector('input[name="gender"][value="male"]');
    if (m) m.checked = true;
    handleSubmit();
  });

  // Language toggle
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn && typeof setLang === "function") {
    langBtn.addEventListener("click", () => {
      const next = (typeof getLang === "function" && getLang() === "zh") ? "en" : "zh";
      setLang(next);
    });
  }

  renderPlacements();
  renderOverlays();
}

// Expose rebuildAll so i18n.js setLang can trigger re-render
window.rebuildAll = rebuildAll;

document.addEventListener("DOMContentLoaded", init);
