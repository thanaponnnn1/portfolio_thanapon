export type ProjectCategory = "backend" | "devops" | "ai" | "mobile";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  highlights: string[];
  tech: string[];
  /** null when no screenshot exists — the card renders a generated panel instead. */
  cover: string | null;
  gallery: string[];
  links: { github?: string; live?: string };
  featured: boolean;
};

export const categories: { key: ProjectCategory | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "backend", label: "Backend & Full-Stack" },
  { key: "mobile", label: "Mobile" },
  { key: "devops", label: "DevOps" },
  { key: "ai", label: "AI / Computer Vision" },
];

export const projects: Project[] = [
  {
    slug: "coffee-mobile-app",
    title: "Coffee Ordering & Rewards App",
    subtitle: "Thai-first coffee shop app built with Expo and React Native",
    category: "mobile",
    year: "2026",
    summary:
      "A native coffee shop app covering the full customer loop — browse the menu, collect stars, and redeem rewards — with a Thai-first interface and on-device rendered drink artwork.",
    highlights: [
      "Built a cross-platform mobile app with Expo and React Native using Expo Router file-based navigation and a custom tab bar with a floating QR action.",
      "Implemented a star-based loyalty system: tier status, an animated progress ring toward the next free drink, and a redemption catalogue tiered at 25, 50 and 100 stars.",
      "Built menu browsing with horizontal category tabs, search, bilingual Thai/English item names, and merchandising badges for signature and best-selling drinks.",
      "Rendered drink artwork on-device with React Native Skia and SVG instead of shipping bitmap assets, keeping every cup crisp at any screen density.",
      "Animated screen transitions and the rewards ring with Reanimated and Lottie, backed by haptic feedback on key actions.",
      "Managed server state with TanStack Query and client state with Zustand, persisting the session through Expo SecureStore.",
      "Designed a Thai-first type system pairing Noto Sans Thai with Sora so Thai and Latin text share a baseline.",
    ],
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "Reanimated",
      "React Native Skia",
      "three.js",
      "React Three Fiber",
      "TanStack Query",
      "Zustand",
      "Lottie",
    ],
    cover: "/images/coffee-app-home.png",
    gallery: [
      "/images/coffee-app-home.png",
      "/images/coffee-app-menu-hot.png",
      "/images/coffee-app-menu-frappuccino.png",
      "/images/coffee-app-rewards.png",
      "/images/coffee-app-account.png",
    ],
    links: { github: "https://github.com/thanaponnnn1/coffee_mobile_app" },
    featured: true,
  },
  {
    slug: "ecommerce-store",
    title: "E-Commerce Store & Admin Dashboard",
    subtitle: "Production-ready storefront with Stripe payments",
    category: "backend",
    year: "2026",
    summary:
      "A production-ready e-commerce application with full storefront, cart, coupon engine, Stripe checkout and an admin dashboard.",
    highlights: [
      "Built a production-ready e-commerce application using React, Node.js, Express.js and MongoDB.",
      "Designed RESTful APIs for user authentication, product management, cart and order processing.",
      "Implemented JWT-based authentication, role-based authorization and Stripe payment integration.",
      "Optimized performance with Redis caching and integrated Cloudinary for scalable image management.",
      "Developed responsive frontend components with React and Tailwind CSS.",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Redis", "Stripe", "Cloudinary", "JWT", "Tailwind CSS"],
    cover: "/images/ecommerce-home.png",
    gallery: [
      "/images/ecommerce-home.png",
      "/images/ecommerce-cart.png",
      "/images/ecommerce-stripe-checkout.png",
      "/images/ecommerce-success.png",
    ],
    links: {},
    featured: true,
  },
  {
    slug: "devops-pipeline",
    title: "Docker + CI/CD + GitHub Actions",
    subtitle: "Multi-container app with automated deployment to AWS EC2",
    category: "devops",
    year: "2026",
    summary:
      "A containerized MERN application with a full CI/CD pipeline that lints, builds images and deploys to AWS EC2 over SSH.",
    highlights: [
      "Containerized frontend and backend applications using Docker and Docker Compose.",
      "Designed a multi-container architecture with separate services for frontend, backend and MongoDB.",
      "Implemented a CI/CD pipeline using GitHub Actions to automate linting, Docker image building and deployment.",
      "Configured automated deployment to AWS EC2 through an SSH-based GitHub Actions workflow.",
      "Managed environment variables, service dependencies and container lifecycle with Docker Compose.",
    ],
    tech: ["Docker", "Docker Compose", "GitHub Actions", "AWS EC2", "Linux", "MongoDB"],
    cover: "/images/devops-github-actions.png",
    gallery: [
      "/images/devops-docker-desktop.png",
      "/images/devops-github-actions.png",
      "/images/devops-aws-ec2.png",
    ],
    links: {
      github: "https://github.com/thanaponnnn1/devops",
      live: "http://100.27.205.176:5173/",
    },
    featured: true,
  },
  {
    slug: "uploadnest",
    title: "UploadNest — File Storage Platform",
    subtitle: "Production-ready cloud storage backend on AWS S3",
    category: "backend",
    year: "2026",
    summary:
      "A cloud file storage service with S3-backed uploads, API key management and a streaming architecture for large downloads.",
    highlights: [
      "Developed a cloud file storage backend with AWS S3 integration.",
      "Implemented JWT authentication and API key management with scoped live keys.",
      "Built a streaming architecture for large file downloads.",
      "Added structured logging, security headers and graceful shutdown handling.",
    ],
    tech: ["TypeScript", "Node.js", "Express", "MongoDB", "AWS S3", "Redis", "JWT"],
    cover: "/images/uploadnest-files.png",
    gallery: ["/images/uploadnest-files.png", "/images/uploadnest-api-keys.png"],
    links: { github: "https://github.com/thanaponnnn1/FileStorage-Platform" },
    featured: true,
  },
  {
    slug: "productify",
    title: "Productify",
    subtitle: "Full-stack product management platform on the PERN stack",
    category: "backend",
    year: "2026",
    summary:
      "A PERN-stack platform for publishing and discussing products, with Clerk social auth and a Drizzle relational schema.",
    highlights: [
      "Developed a full-stack product management platform using the PERN stack (PostgreSQL, Express.js, React, Node.js) and TypeScript.",
      "Designed RESTful APIs for product and comment management with complete CRUD operations.",
      "Created relational schemas with Drizzle ORM, including one-to-many relationships and cascade delete for data integrity.",
      "Integrated Clerk Authentication with Google, GitHub and Facebook social login plus protected routes.",
      "Built responsive UIs with React, Tailwind CSS and DaisyUI with multi-theme support.",
      "Optimized data fetching and state with TanStack Query for efficient caching and real-time synchronization.",
    ],
    tech: ["PostgreSQL", "Express.js", "React", "Node.js", "TypeScript", "Drizzle ORM", "Clerk", "TanStack Query", "DaisyUI"],
    cover: "/images/productify-home.png",
    gallery: [
      "/images/productify-home.png",
      "/images/productify-new-product.png",
      "/images/productify-detail.png",
    ],
    links: { github: "https://github.com/thanaponnnn1/productify" },
    featured: true,
  },
  {
    slug: "auth-system",
    title: "Authentication System",
    subtitle: "Hardened MERN auth with email verification & password reset",
    category: "backend",
    year: "2026",
    summary:
      "A full-stack authentication system covering signup, email verification, password recovery and role-based access control.",
    highlights: [
      "Developed a full-stack authentication system using the MERN stack.",
      "Implemented secure authentication workflows with JWT in HTTP-only cookies, bcrypt password hashing and CSRF protection.",
      "Built email verification and password recovery using the Mailtrap SDK with token-based reset flows.",
      "Implemented protected routes and role-based access control.",
      "Developed responsive UIs with React, Tailwind CSS and Zustand for auth state management.",
      "Hardened security with secure cookie configuration, password strength validation and auth middleware.",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "bcrypt", "Zustand", "Mailtrap"],
    cover: null,
    gallery: [],
    links: { github: "https://github.com/thanaponnnn1/auth-tutorial" },
    featured: false,
  },
  {
    slug: "finanseer",
    title: "Finanseer — MERN Finance Dashboard",
    subtitle: "Analytics dashboard with ML predictions and a Jest test suite",
    category: "backend",
    year: "2026",
    summary:
      "A finance dashboard with revenue/expense analytics, machine learning predictions and a unit-tested backend.",
    highlights: [
      "Built a MERN finance dashboard with machine learning predictions, using Vite, Redux Toolkit, Material UI and Recharts on the frontend.",
      "Implemented the backend with Node.js, Express.js and MongoDB.",
      "Developed unit tests for business logic and backend services with Jest and ts-jest.",
      "Mocked external API requests and dependencies to cover both success and failure scenarios.",
      "Verified error handling, edge cases and function execution flow.",
      "Integrated Jest coverage reporting for code quality monitoring.",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Redux Toolkit", "Material UI", "Recharts", "Jest", "ts-jest"],
    cover: "/images/finanseer-dashboard.png",
    gallery: ["/images/finanseer-dashboard.png", "/images/finanseer-jest-tests.png"],
    links: {},
    featured: false,
  },
  {
    slug: "flood-risk",
    title: "Flood Risk Assessment System",
    subtitle: "AI-powered terrain and flood risk analysis",
    category: "ai",
    year: "2026",
    summary:
      "A full-stack platform that analyses flood risk from coordinates or uploaded images using Google Gemini AI.",
    highlights: [
      "Built a full-stack AI-powered risk assessment platform using Next.js, FastAPI and Google Gemini AI.",
      "Developed an interactive dashboard for image analysis and location-based environmental risk evaluation.",
      "Implemented backend APIs with FastAPI for asynchronous file processing, data validation and AI service integration.",
      "Designed AI prompt workflows to generate structured risk analysis and automated recommendations.",
      "Improved reliability with response parsing logic and fallback mechanisms for AI-generated output.",
    ],
    tech: ["Next.js", "FastAPI", "Python", "Google Gemini AI", "TypeScript"],
    cover: "/images/flood-detection.png",
    gallery: ["/images/flood-detection.png"],
    links: { github: "https://github.com/thanaponnnn1/Flood_Risk_Assessment_System" },
    featured: true,
  },
  {
    slug: "football-analysis",
    title: "AI/ML Football Analysis System",
    subtitle: "Player tracking, team segmentation and speed measurement",
    category: "ai",
    year: "2025",
    summary:
      "A computer vision system that detects, tracks and analyses player movement from football match video.",
    highlights: [
      "Detected and tracked players, referees and the ball using YOLOv5.",
      "Segmented players by team with K-means clustering on jersey colours.",
      "Analysed camera motion with optical flow to detect panning and zooming.",
      "Applied perspective transformation to correct scene depth and field alignment.",
      "Measured player speed and distance using homography to map to real-world units.",
    ],
    tech: ["Python", "YOLOv5", "OpenCV", "K-means", "Optical Flow", "Homography"],
    cover: "/images/football-analysis.png",
    gallery: ["/images/football-analysis.png"],
    links: {},
    featured: false,
  },
  {
    slug: "anpr",
    title: "Automatic Number Plate Recognition",
    subtitle: "YOLOv8 + EasyOCR plate reading from video",
    category: "ai",
    year: "2025",
    summary:
      "An ANPR pipeline that detects vehicles, crops plates, reads them with OCR and tracks each vehicle across frames.",
    highlights: [
      "Ran YOLOv8 to identify vehicles (cars, buses, trucks) and their license plates in each video frame.",
      "Cropped plate regions, converted to grayscale and applied thresholding to enhance text visibility.",
      "Used EasyOCR to interpret plate numbers from the processed image.",
      "Applied SORT tracking to assign and maintain unique vehicle IDs across frames, preventing duplicates.",
      "Exported plate positions, recognised numbers and confidence scores to structured CSV for later analysis.",
    ],
    tech: ["Python", "YOLOv8", "EasyOCR", "OpenCV", "SORT"],
    cover: "/images/anpr-plate-recognition.png",
    gallery: ["/images/anpr-plate-recognition.png"],
    links: {},
    featured: false,
  },
  {
    slug: "object-counting",
    title: "Industrial Object Counting & Monitoring",
    subtitle: "Real-time conveyor belt counting with a virtual tripwire",
    category: "ai",
    year: "2025",
    summary:
      "A real-time vision system that counts cement bags crossing a conveyor belt using a direction-aware tripwire.",
    highlights: [
      "Developed a real-time computer vision system for automated object counting in an industrial setting.",
      "Leveraged a custom-trained YOLOv8 model for accurate detection and tracking of cement bags.",
      "Implemented a virtual tripwire with direction-based logic to produce precise IN and OUT counts.",
      "Optimized real-time video stream processing with frame skipping for efficient resource utilization.",
      "Provided visual feedback with bounding boxes, labels and live count displays using OpenCV and CVZone.",
    ],
    tech: ["Python", "YOLOv8", "OpenCV", "CVZone"],
    cover: "/images/industrial-object-counting.png",
    gallery: ["/images/industrial-object-counting.png"],
    links: {},
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
