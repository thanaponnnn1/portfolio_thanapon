export type Experience = {
  slug: string;
  company: string;
  companyFull: string;
  role: string;
  type: "Full-time" | "Internship";
  period: string;
  start: string;
  end: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
  certificate?: { image: string; issuer: string; signedBy: string };
};

export const experiences: Experience[] = [
  {
    slug: "inet",
    company: "INET",
    companyFull: "Internet Thailand Public Company Limited",
    role: "Software Engineer (Backend)",
    type: "Full-time",
    period: "Jan 2026 — May 2026",
    start: "2026-01",
    end: "2026-05",
    location: "Thailand",
    summary:
      "Built the backend for an enterprise driver registration and fleet logistics management platform.",
    highlights: [
      "Designed and developed RESTful APIs using Node.js (Express.js) and MySQL for an enterprise-level driver registration and fleet logistics management system.",
      "Built full CRUD operations and comprehensive workflows enabling drivers to query profiles, register vehicles, and retrieve real-time route optimization dropdown data for farms and suppliers.",
      "Implemented a transactional workflow response mechanism allowing drivers to dynamically confirm/reject assigned delivery plans, altering multi-table pipeline statuses securely via database connection pooling.",
      "Engineered complex analytical history queries integrating advanced MySQL indexing, aggregate functions, subqueries, and server-side pagination to balance performance.",
      "Developed a scalable multi-file upload system featuring automated image processing with Sharp and HEIC-convert, delivering performance-optimized assets directly to AWS S3.",
    ],
    tech: ["Node.js", "Express.js", "MySQL", "AWS S3", "Sharp", "REST API"],
  },
  {
    slug: "national-telecom",
    company: "National Telecom",
    companyFull: "National Telecom Public Company Limited",
    role: "Research Assistant (Internship)",
    type: "Internship",
    period: "22 Apr 2024 — 7 Jun 2024",
    start: "2024-04-22",
    end: "2024-06-07",
    location: "Innovation Center, NT Head Quarter",
    summary:
      "Research project: “Utilizing Artificial Intelligence for Palm Line Detection and Analysis from Photographic Images”.",
    highlights: [
      "Developed an end-to-end computer vision pipeline for palm line detection and analysis using Python and OpenCV.",
      "Curated and labeled custom palm image datasets from Roboflow and GitHub, performing preprocessing and noise reduction to improve model quality.",
      "Implemented palm image rectification and warping by extracting key interest points with MediaPipe.",
      "Trained a deep learning model on Google Colab (PyTorch) to detect principal palm lines, evaluating accuracy metrics for model optimization.",
      "Applied K-means clustering for line classification and integrated MediaPipe landmarks to set thresholds for precise line length measurement.",
    ],
    tech: ["Python", "OpenCV", "PyTorch", "MediaPipe", "Google Colab", "K-means"],
    certificate: {
      image: "/images/cert-nt-research-assistant.png",
      issuer: "National Telecom PCL — Innovation Center",
      signedBy: "Dr.-Ing. Somrak Petchartee, Senior Director",
    },
  },
];
