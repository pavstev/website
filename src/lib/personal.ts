export const personalData = {
  familyName: "Pavlović",
  github: "https://github.com/pavstev",
  githubHandle: "pavstev",
  givenName: "Stevan",
  knowsAbout: [
    "Software engineering",
    "Full-stack development",
    "Backend engineering",
    "Distributed systems",
    "Event-driven architecture",
    "Software architecture",
    "Technical leadership",
    "Node.js",
    "TypeScript",
    "NestJS",
    "React",
    "Next.js",
    "Apache Kafka",
    "PostgreSQL",
    "Redis",
    "Fintech",
    "Sports betting platforms",
    "Healthtech",
    "Fleet logistics",
  ],
  languages: ["en", "sr"],
  name: "Stevan Pavlović",
  portrait: { height: 800, url: "/portraits/portrait-800.webp", width: 800 },
  summary:
    "Hi, I’m Stevan. I’m a senior full-stack engineer with eleven years of work, from the database to the UI. I use Node.js and NestJS on the server and React and Next.js in the browser. I’m the co-founder and CTO of Safety Real Time. I’ve built products in fintech, betting, healthtech and fleet logistics.",
  title: "Senior Full-Stack Engineer (Node.js, TypeScript, React)",
  website: "https://stevanpavlovic.com",
} as const;

export const plainName = personalData.name
  .normalize("NFD")
  .replaceAll(/\p{Diacritic}/gu, "");
