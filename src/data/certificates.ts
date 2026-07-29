export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  image: string;
};

export const certificates: Certificate[] = [
  {
    title: "Machine Learning A-Z: AI, Python & R + ChatGPT Prize [2025]",
    issuer: "Udemy",
    date: "25 April 2025",
    detail: "43 total hours",
    image: "/images/cert-udemy-machine-learning.png",
  },
  {
    title: "ก้าวแรกสู่ Fullstack Data",
    issuer: "Peerapon",
    date: "25 May 2025",
    detail: "Data Engineering, Data Analytics and Data Science",
    image: "/images/cert-fullstack-data.png",
  },
  {
    title: "Research Assistant Certification",
    issuer: "National Telecom PCL — Innovation Center",
    date: "22 Apr — 7 Jun 2024",
    detail: "Utilizing Artificial Intelligence for Palm Line Detection and Analysis",
    image: "/images/cert-nt-research-assistant.png",
  },
];

export type Activity = {
  title: string;
  org: string;
  detail: string;
  images: string[];
};

export const activities: Activity[] = [
  {
    title: "Calculus for Engineering I — Peer Tutor",
    org: "Engineering Students Union Academic Affairs, KKU",
    detail:
      "Ran tutoring sessions for first-year engineering students on Complex Numbers and Derivatives of Functions (SC401206).",
    images: [
      "/images/activity-calculus-complex-number.png",
      "/images/activity-calculus-derivative.png",
    ],
  },
];
