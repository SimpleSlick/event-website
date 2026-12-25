import {
  Mic,
  Music,
  Star,
  Mic2,
  Footprints,
  Guitar,
  Drama,
  Sparkles,
} from "lucide-react";
export const TARGET = new Date("2027-01-19T09:00:00").getTime();
export const ROUNDS = [
  {
    icon: Mic,
    title: "Auditions",
    text: "Show the judges your best 2 minutes. Time limit to be announced.",
  },
  {
    icon: Music,
    title: "Semi Finals",
    text: "A fresh act in front of a live crowd. The audience gets loud.",
  },
  {
    icon: Star,
    title: "Grand Finale",
    text: "The best acts take the main stage for the final showdown.",
  },
];
export const TAGS = [
  { icon: Mic2, label: "Singing", color: "#38e8ff", delay: "0s" },
  { icon: Footprints, label: "Dancing", color: "#ffd25a", delay: "-1.3s" },
  { icon: Guitar, label: "Instruments", color: "#ff3d9a", delay: "-2.6s" },
  { icon: Drama, label: "Mimicry", color: "#ffd25a", delay: "-1.3s" },
  { icon: Sparkles, label: "Anything else", color: "#38e8ff", delay: "0s" },
];
export const LEVELS = [
  "Quiet crowd…",
  "Warming up…",
  "Getting loud!",
  "Roaring!",
  "DEAFENING!",
];
export const TRACKS = [
  {
    cc: "#ffd25a",
    n: 1,
    title: "The Headliner",
    tp: "Track 01 · 1st place",
    rw: "₹ TBA + goodies · Golden mic",
  },
  {
    cc: "#d3dbe6",
    n: 2,
    title: "The Co-Star",
    tp: "Track 02 · 2nd place",
    rw: "₹ TBA + goodies · Silver mic",
  },
  {
    cc: "#e08a4a",
    n: 3,
    title: "The Rising Star",
    tp: "Track 03 · 3rd place",
    rw: "₹ TBA + goodies · Bronze mic",
  },
];
