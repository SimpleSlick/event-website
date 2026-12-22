export const STAGES = [
  {
    n: "01",
    title: "Qualifiers",
    rarity: "RARE",
    text: "Squads drop in and fight for placement and kills. Top squads move ahead.",
    tag: "TPP · CLASSIC",
    color: "#3aa0ff",
  },
  {
    n: "02",
    title: "Semi Finals",
    rarity: "EPIC",
    text: "Tighter lobbies, faster circles and no second chances.",
    tag: "CLASSIC",
    color: "#b45cff",
  },
  {
    n: "03",
    title: "Grand Finals",
    rarity: "LEGENDARY",
    text: "The last squads standing fight it out for the win.",
    tag: "FINAL CIRCLE",
    color: "#ffcf3a",
  },
];
export const POINTS = [
  { label: "#1", w: 100, val: "10" },
  { label: "#2", w: 60, val: "6" },
  { label: "#3", w: 50, val: "5" },
  { label: "#4", w: 40, val: "4" },
  { label: "#5–6", w: 25, val: "2–3" },
  { label: "KILL", w: 10, val: "+1", red: true },
];
export const TIPS = [
  "🛡 Level 3 armor. Stay inside the zone.",
  "🔫 AWM found. Hold the high ground.",
  "💊 Med kit. Heal behind cover.",
  "🎒 Level 3 backpack. Loot fast, move faster.",
  "🔋 Energy drink. Boost and rotate early.",
  "🧭 Always check the circle before you loot.",
];
export const CRATES = [
  {
    rank: "LEGENDARY · 1ST PLACE",
    icon: "🍗",
    prize: "CHICKEN DINNER",
    tier: "CONQUEROR LOOT",
    color: "#ffcf3a",
  },
  {
    rank: "EPIC · 2ND PLACE",
    icon: "🎖️",
    prize: "ACE CRATE",
    tier: "EPIC LOOT",
    color: "#b45cff",
  },
  {
    rank: "RARE · 3RD PLACE",
    icon: "🏅",
    prize: "CROWN CRATE",
    tier: "RARE LOOT",
    color: "#3aa0ff",
  },
];
export const TARGET = new Date("2027-01-19T09:00:00").getTime();
