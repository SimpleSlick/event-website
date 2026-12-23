import {
  Lightbulb,
  Video,
  Rocket,
  Palette,
  Scissors,
  BookOpen,
  Target,
} from "lucide-react";
export const TARGET = new Date("2027-01-19T09:00:00").getTime();
export const FILTERS = [
  ["Normal", "none"],
  ["Vivid", "saturate(1.6) contrast(1.1)"],
  ["Noir", "grayscale(1) contrast(1.2)"],
  ["Retro", "sepia(.8) hue-rotate(-20deg)"],
];
export const FLOW = [
  {
    icon: Lightbulb,
    title: "Theme drop",
    text: "The reel theme is revealed on the day. Plan your story fast.",
  },
  {
    icon: Video,
    title: "Shoot and edit",
    text: "Film it on your phone, cut it, add music and effects.",
  },
  {
    icon: Rocket,
    title: "Submit and score",
    text: "Hand in your reel before time is up. Judges watch every entry.",
  },
];
export const TRACKS = [
  [
    { l: 0, w: 30, bg: "#ff2d8a", t: "Intro clip" },
    { l: 32, w: 28, bg: "#ff8a2d", t: "Transition" },
    { l: 62, w: 36, bg: "#7a3cff", t: "Main shot" },
  ],
  [
    { l: 0, w: 55, bg: "#1fb6c9", t: "🎵 Beat drop" },
    { l: 57, w: 41, bg: "#2d8ae0", t: "🎵 Outro" },
  ],
  [
    { l: 10, w: 24, bg: "#d4a017", t: "Aa Title", dark: 1 },
    { l: 66, w: 26, bg: "#d4a017", t: "Aa Caption", dark: 1 },
  ],
];
export const CRITERIA = [
  {
    icon: Palette,
    title: "Creativity",
    text: "A fresh idea beats a copied trend.",
  },
  {
    icon: Scissors,
    title: "Editing",
    text: "Clean cuts, smooth transitions, good sound.",
  },
  {
    icon: BookOpen,
    title: "Storytelling",
    text: "A clear hook and a strong finish.",
  },
  { icon: Target, title: "Theme fit", text: "How well it matches the brief." },
];
export const REELS = [
  {
    cc: "#ffd25a",
    bg: "linear-gradient(160deg,#ff2d8a,#ff8a2d 50%,#ffd25a)",
    tag: "#1 TRENDING",
    big: "🥇",
    title: "The Viral One",
    t: "@winner · ₹ TBA + goodies",
  },
  {
    cc: "#d3dbe6",
    bg: "linear-gradient(160deg,#7a3cff,#2de2ff 60%,#d3dbe6)",
    tag: "#2 TRENDING",
    big: "🥈",
    title: "The Trendsetter",
    t: "@runnerup · ₹ TBA + goodies",
  },
  {
    cc: "#e08a4a",
    bg: "linear-gradient(160deg,#ff8a2d,#ff2d8a 60%,#7a3cff)",
    tag: "#3 TRENDING",
    big: "🥉",
    title: "The Rising Creator",
    t: "@risingstar · ₹ TBA + goodies",
  },
];
