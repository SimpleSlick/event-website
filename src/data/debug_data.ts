import { Search, Wrench, Bug, Trophy, Medal, Award } from "lucide-react";

export const ROUNDS = [
  {
    icon: Search,
    tag: "R1",
    title: "Spot the Bug",
    text: "Read the code, trace the logic and point to the line that breaks.",
    color: "#39ff88",
  },
  {
    icon: Wrench,
    tag: "R2",
    title: "Fix the Build",
    text: "Broken programs, failing tests. Patch them on your machine before time runs out.",
    color: "#3fd9ff",
  },
  {
    icon: Bug,
    tag: "R3",
    title: "Boss Bug",
    text: "One tricky final bug for the top teams. The fastest clean fix wins.",
    color: "#ff4d5e",
  },
];

// dummy data, replace amounts later
export const PRIZES = [
  {
    icon: Trophy,
    severity: "CRITICAL · 1ST PLACE",
    title: "Grand Bug Slayer",
    color: "#ff4d5e",
  },
  {
    icon: Medal,
    severity: "HIGH · 2ND PLACE",
    title: "Patch Master",
    color: "#ffc857",
  },
  {
    icon: Award,
    severity: "MEDIUM · 3RD PLACE",
    title: "Bug Finder",
    color: "#3fd9ff",
  },
];

export const TARGET = new Date("2027-01-19T09:00:00").getTime();
