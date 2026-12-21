export const profile = {
  name: "Thanapon Jianjoho",
  firstName: "Thanapon",
  lastName: "Jianjoho",
  role: "Backend Developer",
  roles: ["Backend Developer", "Node.js & TypeScript", "API Architect", "DevOps Enthusiast"],
  tagline: "I build scalable, maintainable backend systems.",
  summary:
    "Backend Developer specializing in Node.js and TypeScript. Experienced in designing RESTful APIs, database architecture, authentication systems, and cloud-based backend services. Interested in building scalable and maintainable backend systems.",
  openToWork: true,
  location: "Nakhon Ratchasima, Thailand",
  email: "thanapon.ji@kkumail.com",
  phone: "063-032-6643",
  github: "https://github.com/thanaponnnn1",
  githubHandle: "thanaponnnn1",
  avatar: "/images/profile.jpg",
} as const;

export const stats = [
  { value: 13, suffix: "", label: "Projects Shipped" },
  { value: 2, suffix: "", label: "Companies" },
  { value: 4, suffix: "", label: "Databases Used" },
  { value: 3, suffix: "", label: "Years Coding" },
] as const;

export const education = [
  {
    school: "Khon Kaen University",
    degree: "Faculty of Engineering — Computer Engineering",
    major: "Major in Digital Media",
    gpa: "2.67",
    period: "June 2021 — April 2025",
    start: 2021,
    end: 2025,
  },
  {
    school: "Ratchasima Witthayalai School",
    degree: "Science — Mathematics Program",
    major: "Sci-Math",
    gpa: "3.49",
    period: "May 2014 — April 2020",
    start: 2014,
    end: 2020,
  },
] as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/thanaponnnn1", icon: "github" },
  { label: "Email", href: "mailto:thanapon.ji@kkumail.com", icon: "mail" },
  { label: "Phone", href: "tel:+66630326643", icon: "phone" },
] as const;
