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
    place: "1ST PLACE",
    amount: "₹10,000",
    text: "Cash prize + trophy + certificates for the whole team.",
    color: "#ffc857",
  },
  {
    icon: Medal,
    place: "2ND PLACE",
    amount: "₹6,000",
    text: "Cash prize + medals + certificates for the whole team.",
    color: "#3fd9ff",
  },
  {
    icon: Award,
    place: "3RD PLACE",
    amount: "₹3,000",
    text: "Cash prize + certificates for the whole team.",
    color: "#ff4d5e",
  },
];

export const TARGET = new Date("2027-01-19T09:00:00").getTime();