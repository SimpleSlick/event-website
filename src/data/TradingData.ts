export const TARGET = new Date("2027-01-19T09:00:00").getTime();
export const SYMBOLS = [
  "NEXA",
  "BYTE",
  "PIXL",
  "METAM",
  "CODE",
  "CLOUD",
  "ROBO",
  "QUBIT",
];
export const NEWS: [string, number][] = [
  ["📰 Nexa Labs unveils a new chip. Buyers rush in!", 0.005],
  ["📰 Regulator probe announced. Sellers panic.", -0.005],
  ["📰 Record quarterly profit reported!", 0.004],
  ["📰 Supply chain delays hit production.", -0.004],
  ["📰 A big fund buys a large stake.", 0.005],
  ["📰 CEO resigns suddenly.", -0.006],
];
export const ROUNDS = [
  [
    "01",
    "Market basics",
    "A quick round on stocks, orders and risk. Details to be announced.",
  ],
  [
    "02",
    "Live trading",
    "Trade a simulated market with virtual capital while news hits the tape.",
  ],
  [
    "03",
    "Closing bell",
    "The highest portfolio value at the bell takes the top spot.",
  ],
];
export const RULES = [
  ["CAPITAL", "Virtual amount to be announced."],
  ["TEAM", "Solo or pairs. To be announced."],
  ["SCORING", "Final portfolio value and risk handled."],
  ["FAIR PLAY", "No outside tips during trading hours."],
];
export const ROWS = [
  {
    cc: "#ffc94a",
    rank: 1,
    title: "Bull Run Champion",
    tag: "▲ TOP TRADER",
    t: "1ST ₹ TBA + GOODIES",
  },
  {
    cc: "#d3dbe6",
    rank: 2,
    title: "Market Maker",
    tag: "▲ RUNNER UP",
    t: "2ND ₹ TBA + GOODIES",
  },
  {
    cc: "#e08a4a",
    rank: 3,
    title: "Rising Investor",
    tag: "▲ PODIUM",
    t: "3RD ₹ TBA + GOODIES",
  },
];
export const fm = (n: number) =>
  "₹" +
  n.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });
