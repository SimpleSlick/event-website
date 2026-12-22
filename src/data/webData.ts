import { Trophy, Medal, Award } from "lucide-react";
import { Eye, Keyboard, Crosshair } from "lucide-react";

export const ROUNDS = [
  {
    icon: Eye,
    tag: "R1",
    title: "Study the Target",
    text: "A live website is shown. Inspect its layout, colours, fonts and spacing.",
    color: "#8b6bff",
  },
  {
    icon: Keyboard,
    tag: "R2",
    title: "Build the Clone",
    text: "Recreate it with HTML, CSS and JS before the clock runs out.",
    color: "#2de2ff",
  },
  {
    icon: Crosshair,
    tag: "R3",
    title: "Pixel Check",
    text: "Judges compare your clone against the target, side by side.",
    color: "#ff4fa3",
  },
];
export const RULES = [
  {
    label: "TOOLS",
    body: "HTML · CSS · JS",
    note: " (frameworks to be confirmed)",
    code: true,
  },
  { label: "TEAM", body: "Solo or small teams. Final size to be announced." },
  {
    label: "SCORING",
    body: "Visual match, responsiveness, clean code and time taken.",
  },
  {
    label: "FAIR PLAY",
    body: "No copying the site’s own source. Build it yourself.",
  },
];
export const TARGET = new Date("2027-01-19T09:00:00").getTime();

export const PRIZES = [
  { icon: Trophy, rank: "LEGENDARY · 1ST PLACE", title: "Pixel Perfect", color: "#ffcf3a" },
  { icon: Medal, rank: "EPIC · 2ND PLACE", title: "Clone Master", color: "#b45cff" },
  { icon: Award, rank: "RARE · 3RD PLACE", title: "Layout Legend", color: "#3aa0ff" },
];