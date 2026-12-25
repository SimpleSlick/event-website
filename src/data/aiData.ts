export const TARGET = new Date("2027-01-19T09:00:00").getTime();
export const STATS = [
  ["3", "ROUNDS"],
  ["2–3", "PER TEAM"],
  ["2–3h", "DURATION"],
  ["100", "MARKS"],
];
export const ROUNDS = [
  {
    no: "ROUND 01",
    time: "20 min",
    title: "AI Idea Sprint",
    scan: "#ff4fd8",
    delay: "0s",
    text: "Show your creativity in spotting a real problem AI can solve.",
    items: [
      "Receive or select a problem statement",
      "Propose an AI-powered solution",
      "Explain the problem, the solution and the role of AI",
      "Shortlisting on innovation and feasibility",
    ],
  },
  {
    no: "ROUND 02",
    time: "90–120 min",
    title: "AI Build Challenge",
    scan: "#29e0ff",
    delay: "2s",
    text: "Turn the idea into a functional prototype.",
    items: [
      "Shortlisted teams start building",
      "AI tools may be used for assistance",
      "Implement the core functionality",
      "The prototype must show the intended solution",
    ],
  },
  {
    no: "ROUND 03",
    time: "5 + 2 min",
    title: "AI Demo Showdown",
    scan: "#b6ff5a",
    delay: "4s",
    text: "Demonstrate it and explain your solution.",
    items: [
      "What problem does it solve?",
      "How does AI contribute?",
      "What makes it innovative?",
      "How does it work, and where could it be used?",
    ],
  },
];
export const TOOLS = [
  "ChatGPT",
  "Google Gemini",
  "Python",
  "JavaScript",
  "React",
  "Web technologies",
  "Approved AI APIs",
];
export const PROBLEMS = [
  "Smart student assistance system",
  "AI-powered study planner",
  "Intelligent resume analyser",
  "Campus information chatbot",
  "Automated document summarisation system",
];
export const SLIDERS = [
  { label: "Innovation and Creativity", max: 20, value: 10 },
  { label: "Effective Use of AI", max: 25, value: 12 },
  { label: "Functionality", max: 25, value: 12 },
  { label: "Problem-Solving", max: 15, value: 8 },
  { label: "Presentation", max: 15, value: 8 },
];
export const RULES = [
  "Each team must consist of 2–3 participants.",
  "All development must take place within the allotted time.",
  "Approved AI tools and development technologies are permitted.",
  "Existing complete projects cannot be submitted.",
  "Teams must disclose external APIs, templates and AI assistance.",
  "Participants must understand and explain their implementation.",
  "Every team must demonstrate a working prototype.",
  "Copying another team’s project or submitting plagiarised work may result in disqualification.",
  "Judges’ decisions will be final.",
];
export const PRIZES = ["1ST", "2ND", "3RD"];
