export type FestEvent = {
  id: string;
  title: string;
  description: string;
  group: "Tech Challenges" | "Interactive Worlds";
  icon: "code" | "lock" | "brain" | "mic" | "compass" | "swords";
};

export const eventGroups: FestEvent["group"][] = [
  "Tech Challenges",
  "Interactive Worlds",
];

export const events: FestEvent[] = [
  {
    id: "overworld-code-quest",
    title: "Overworld Code Quest",
    description: "Solve problems in code against the clock.",
    group: "Tech Challenges",
    icon: "code",
  },
  {
    id: "nether-cipher-escape",
    title: "Nether Cipher Escape",
    description: "Crack the clues and escape the Nether.",
    group: "Tech Challenges",
    icon: "lock",
  },
  {
    id: "ai-lab",
    title: "AI Lab",
    description: "Build and explore with artificial intelligence.",
    group: "Tech Challenges",
    icon: "brain",
  },
  {
    id: "overworld-idol",
    title: "Overworld Idol",
    description: "Take the stage and show your talent.",
    group: "Interactive Worlds",
    icon: "mic",
  },
  {
    id: "treasure-trail",
    title: "Treasure Trail",
    description: "Follow the trail across campus to the prize.",
    group: "Interactive Worlds",
    icon: "compass",
  },
  {
    id: "mob-arena",
    title: "Mob Arena",
    description: "Team up and battle it out in the arena.",
    group: "Interactive Worlds",
    icon: "swords",
  },
];