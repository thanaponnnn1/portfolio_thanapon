export type SkillGroup = {
  key: string;
  title: string;
  accent: "cyan" | "violet" | "emerald";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: "backend",
    title: "Backend",
    accent: "cyan",
    items: ["Node.js", "Express.js", "NestJS", "TypeScript", "Rust", "Axum", "REST API"],
  },
  {
    key: "database",
    title: "Database",
    accent: "emerald",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    key: "orm",
    title: "ORM",
    accent: "violet",
    items: ["Prisma", "Drizzle ORM"],
  },
  {
    key: "auth",
    title: "Authentication",
    accent: "cyan",
    items: ["JWT", "Clerk"],
  },
  {
    key: "cloud",
    title: "Cloud & DevOps",
    accent: "violet",
    items: ["AWS S3", "AWS EC2", "Docker", "Docker Compose", "GitHub Actions", "CI/CD", "Linux"],
  },
  {
    key: "frontend",
    title: "Frontend",
    accent: "emerald",
    items: ["React", "Next.js", "Angular", "Tailwind CSS"],
  },
  {
    key: "mobile",
    title: "Mobile",
    accent: "cyan",
    items: ["React Native", "Expo", "Expo Router", "Reanimated"],
  },
  {
    key: "testing",
    title: "Testing & Docs",
    accent: "cyan",
    items: ["Jest", "ts-jest", "Swagger", "Postman"],
  },
  {
    key: "other",
    title: "Other",
    accent: "violet",
    items: ["Git", "Python", "OpenCV", "PyTorch"],
  },
];

/**
 * Flat list used by the 3D tech sphere in the Tech Arsenal section.
 * `weight` drives node size — the higher, the more central to the profile.
 */
export const techOrbit = [
  { label: "Node.js", weight: 1 },
  { label: "TypeScript", weight: 1 },
  { label: "Express", weight: 0.9 },
  { label: "NestJS", weight: 0.9 },
  { label: "Rust", weight: 0.8 },
  { label: "Axum", weight: 0.65 },
  { label: "Angular", weight: 0.7 },
  { label: "REST API", weight: 0.8 },
  { label: "MySQL", weight: 0.9 },
  { label: "PostgreSQL", weight: 0.85 },
  { label: "MongoDB", weight: 0.85 },
  { label: "Redis", weight: 0.7 },
  { label: "Prisma", weight: 0.7 },
  { label: "Drizzle", weight: 0.65 },
  { label: "JWT", weight: 0.7 },
  { label: "Clerk", weight: 0.6 },
  { label: "Docker", weight: 0.95 },
  { label: "AWS S3", weight: 0.8 },
  { label: "AWS EC2", weight: 0.75 },
  { label: "GitHub Actions", weight: 0.8 },
  { label: "CI/CD", weight: 0.75 },
  { label: "Linux", weight: 0.7 },
  { label: "React", weight: 0.85 },
  { label: "Next.js", weight: 0.85 },
  { label: "React Native", weight: 0.8 },
  { label: "Expo", weight: 0.75 },
  { label: "Tailwind", weight: 0.7 },
  { label: "Jest", weight: 0.65 },
  { label: "Swagger", weight: 0.6 },
  { label: "Git", weight: 0.7 },
] as const;
