export const profile = {
  name: "Kazi Sazzad Hossain",
  shortName: "SAZZAD",
  initials: "KSH",
  designation: "Full Stack Developer",
  focus: "React · Next.js · Node.js",
  tagline:
    "I build fast, accessible, and thoughtfully designed web experiences.",
  intro:
    "I'm a full-stack developer from Dhaka who enjoys turning complex ideas into clean, usable products. I work across the stack with React, Next.js, TypeScript, Node.js, and MongoDB, and I care deeply about the details that make an interface feel effortless.",
  email: "sh87201@gmail.com",
  phone: "+8801634845501",
  phoneHref: "tel:+8801634845501",
  whatsapp: "8801634845501",
  location: "Mirpur, Dhaka, Bangladesh",
  availability: "Available for freelance and full-time opportunities",
  resumeUrl: "/resume.pdf",
  resumeAvailable: true,
  photo: "/image/profile.png",
  university:
    "Bangladesh University of Business and Technology (BUBT)",
  bio: [
    "My programming journey started with C, C++, and Java — languages that taught me to think carefully about logic, memory, and structure. That foundation eventually led me to the web, where I discovered how much I enjoy building products people can actually see and use.",
    "Today I work mostly with Next.js, React, TypeScript, and Tailwind CSS, backed by Node.js, Express, MongoDB, and Better Auth. I enjoy full-stack work: designing a clean interface, shaping the data model behind it, and making sure the whole experience feels fast and coherent.",
    "Outside of programming, I enjoy football, photography, and exploring new places around Bangladesh. I'm also a firm believer in learning by building — most of what I know comes from turning ideas into real projects and then improving them one iteration at a time.",
  ],
  interests: [
    "Football",
    "Photography",
    "Open source",
    "Travel",
    "Problem solving",
  ],
} as const;

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/sazzad10023",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sazzad-hossain-956282394/",
    icon: "linkedin",
  },
  // {
  //   label: "X (Twitter)",
  //   href: "https://x.com/sazzad10023",
  //   icon: "twitter",
  // },
  {
    label: "Facebook",
    href: "https://www.facebook.com/sajjada.hosena.jisana",
    icon: "facebook",
  },
] as const;

export type SocialIconName = (typeof socialLinks)[number]["icon"];

export const navItems = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Education", href: "/#education", id: "education" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

export type SkillIconName =
  | "html5"
  | "css3"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "nodejs"
  | "express"
  | "mongodb"
  | "mongoose"
  | "django"
  | "api"
  | "betterauth"
  | "php"
  | "mysql"
  | "git"
  | "github"
  | "vscode"
  | "figma"
  | "vercel"
  | "netlify"
  | "postman"
  | "python"
  | "jupyter";

export type Skill = {
  name: string;
  level: number;
  label: string;
  icon: SkillIconName;
};

export type SkillGroup = {
  title: string;
  description: string;
  icon: "code" | "server" | "tools";
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces that feel fast, accessible, and intentional.",
    icon: "code",
    skills: [
      { name: "HTML5", level: 95, label: "Advanced", icon: "html5" },
      { name: "CSS3", level: 93, label: "Advanced", icon: "css3" },
      { name: "JavaScript", level: 90, label: "Advanced", icon: "javascript" },
      { name: "TypeScript", level: 87, label: "Advanced", icon: "typescript" },
      { name: "React", level: 90, label: "Advanced", icon: "react" },
      { name: "Next.js", level: 88, label: "Advanced", icon: "nextjs" },
      { name: "Tailwind CSS", level: 92, label: "Advanced", icon: "tailwind" },
    ],
  },
  {
    title: "Backend",
    description: "APIs, authentication, and data models that hold up.",
    icon: "server",
    skills: [
      { name: "Node.js", level: 82, label: "Proficient", icon: "nodejs" },
      { name: "Express.js", level: 80, label: "Proficient", icon: "express" },
      { name: "MongoDB", level: 82, label: "Proficient", icon: "mongodb" },
      { name: "Mongoose", level: 80, label: "Proficient", icon: "mongoose" },
      { name: "Django", level: 78, label: "Proficient", icon: "django" },
      { name: "REST APIs", level: 86, label: "Advanced", icon: "api" },
      { name: "Better Auth", level: 78, label: "Proficient", icon: "betterauth" },
      // 
      
      
      { name: "MySQL", level: 72, label: "Comfortable", icon: "mysql" },
    ],
  },
  {
    title: "Tools & Workflow",
    description: "The everyday tools behind a reliable shipping process.",
    icon: "tools",
    skills: [
      { name: "Git", level: 90, label: "Advanced", icon: "git" },
      { name: "GitHub", level: 90, label: "Advanced", icon: "github" },
      { name: "VS Code", level: 95, label: "Advanced", icon: "vscode" },
      { name: "Figma", level: 76, label: "Proficient", icon: "figma" },
      { name: "Vercel", level: 86, label: "Advanced", icon: "vercel" },
      { name: "Netlify", level: 86, label: "Advanced", icon: "netlify" },
      { name: "Postman", level: 82, label: "Proficient", icon: "postman" },
      { name: "Python", level: 74, label: "Comfortable", icon: "python" },
      { name: "Jupyter", level: 74, label: "Comfortable", icon: "jupyter" },
    ],
  },
];

export type Education = {
  degree: string;
  institution: string;
  location: string;
  period?: string;
  passingYear?: string;
  description: string;
};

export const education: Education[] = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Bangladesh University of Business and Technology (BUBT)",
    location: "Mirpur, Dhaka",
    period: "2023 — Present",
    description:
      "Studying core computer science alongside full-stack web development. Coursework includes data structures, algorithms, databases, software engineering, and data mining.",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Noakhali Government College",
    location: "Noakhali, Bangladesh",
    passingYear: "2020",
    description:
      "Completed HSC in the science group with a focus on mathematics, physics, and chemistry.",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Noakhali Zilla School",
    location: "Noakhali, Bangladesh",
    passingYear: "2018",
    description:
      "Built the early foundation in mathematics and logical problem solving.",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  description: string[];
  image: string;
  imageAlt: string;
  gradient: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  role: string;
  timeline: string;
  highlights: string[];
  challenges: string[];
  improvements: string[];
};

export const projects: Project[] = [
  {
    slug: "bechedaw",
    title: "Bechedaw.com",
    category: "Marketplace Platform",
    year: "2026",
    tagline:
      "A community buy-and-sell marketplace for pre-owned goods with verified sellers, Stripe payments, and a Gemini AI shopping assistant.",
    description: [
      "Bechedaw.com is a full-stack, role-based marketplace where buyers discover pre-owned products and verified sellers list items through an admin approval workflow. It includes advanced search, filtering, sorting and pagination, wishlist, orders, reviews, notifications, and separate dashboards for buyers, sellers, and admins.",
      "The monorepo pairs a Next.js client with an Express API backed by MongoDB. Better Auth with Google login, JWT verification and role-based access control protect the platform, Stripe handles checkout with server-side payment verification, and a Gemini-powered assistant recommends real listings from the database. Both apps are deployed on Vercel.",
    ],
    image: "/image/projects/bechedaw.svg",
    imageAlt: "Bechedaw.com marketplace homepage preview",
    gradient: "from-blue-950 via-blue-800 to-cyan-500",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Better Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Stripe",
      "Gemini AI",
      "Vercel",
    ],
    liveUrl: "https://bechedaw-web.vercel.app",
    githubUrl: "https://github.com/sazzad10023/Bechedaw.com",
    role: "Full-stack developer",
    timeline: "2026",
    highlights: [
      "Three role-based dashboards for buyers, sellers, and admins with JWT and RBAC protection.",
      "Seller verification and listing moderation through admin approval workflows.",
      "Stripe checkout with server-side payment verification, order tracking, and buyer reviews.",
      "Gemini AI shopping assistant that recommends only real, approved listings.",
      "Backend search, filtering, sorting, and pagination with MongoDB aggregation analytics.",
      "Google login alongside email and password authentication.",
    ],
    challenges: [
      "Coordinating Better Auth sessions on the Next.js client with JWT verification on the Express API across separate Vercel deployments.",
      "Keeping payment, order, and listing states consistent through Stripe checkout, webhooks, and server-side verification.",
      "Grounding the AI assistant in live marketplace data so it never invents listings or prices.",
    ],
    improvements: [
      "Add real-time buyer-seller messaging on listings.",
      "Support direct image uploads with cloud storage.",
      "Generate downloadable PDF invoices for completed orders.",
      "Add price-drop notifications for wishlisted items.",
    ],
  },
  {
    slug: "salonbook",
    title: "SalonBook",
    category: "Booking Platform",
    year: "2026",
    tagline:
      "A salon service booking platform with customer and admin dashboards.",
    description: [
      "SalonBook lets customers explore salon services, view service details, book appointments, and manage or cancel pending bookings from a customer dashboard. An admin dashboard handles services, appointments, users, and payment status with role-based access control.",
      "The client is built with Next.js, React, TypeScript, Tailwind CSS, and Shadcn UI, using Better Auth for authentication. The server is a Node.js and Express API backed by MongoDB, with JWT authentication.",
    ],
    image: "/image/projects/salonbook.svg",
    imageAlt: "SalonBook service booking dashboard preview",
    gradient: "from-pink-400 via-fuchsia-500 to-purple-600",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Better Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    liveUrl: "https://salon-book-phi.vercel.app",
    githubUrl: "https://github.com/sazzad10023/SalonBook",
    role: "Full-stack developer",
    timeline: "2026",
    highlights: [
      "Service catalog with details and a guided appointment booking flow.",
      "Customer dashboard for viewing and cancelling pending appointments.",
      "Admin dashboard for services, appointments, users, and payment status.",
      "Role-based access control with Better Auth on the client and JWT on the API.",
      "Separate client and server projects installed with pnpm and configured through environment variables.",
    ],
    challenges: [
      "Keeping appointment states consistent across customer bookings, admin updates, and payment status changes.",
      "Coordinating authentication between the Next.js client using Better Auth and the Express API using JWT.",
      "Designing dashboards that stay clear while exposing different controls to customers and admins.",
    ],
    improvements: [
      "Add real-time availability and automatic conflict prevention for time slots.",
      "Integrate an online payment gateway with automated receipts.",
      "Add staff schedules, service duration buffers, and calendar sync.",
      "Include customer reviews and appointment reminders by email or SMS.",
    ],
  },
  {
    slug: "studiospace",
    title: "StudioSpace",
    category: "Full-Stack Platform",
    year: "2026",
    tagline:
      "A peer-to-peer creative workspace and production studio booking platform.",
    description: [
      "StudioSpace helps creators discover, compare, and book creative spaces for photography, filmmaking, podcasting, and music. Owners can list their studios, manage availability, and keep track of incoming bookings from one dashboard.",
      "The project brings together a Next.js App Router frontend, Better Auth for email and Google sign-in, a MongoDB data layer, and an Express-based API. The interface was built with TypeScript, Tailwind CSS, and Shadcn UI.",
    ],
    image: "/image/projects/studiospace.svg",
    imageAlt: "StudioSpace studio discovery interface preview",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Better Auth",
      "MongoDB",
      "Express.js",
    ],
    liveUrl: "https://studio-space-roan.vercel.app",
    githubUrl: "https://github.com/sazzad10023/StudioSpace",
    role: "Full-stack developer",
    timeline: "2026",
    highlights: [
      "Category and location-based studio discovery with search and filtering.",
      "Email and Google authentication with protected owner dashboards.",
      "Studio listing management and a booking flow with status tracking.",
      "Responsive layouts designed for desktop, tablet, and mobile.",
    ],
    challenges: [
      "Keeping authentication state consistent across the Next.js client and the Express API while supporting both email and Google sign-in.",
      "Designing a booking model that stays understandable when a studio has multiple date ranges, time slots, and booking statuses.",
      "Making the owner dashboard feel simple even though it combines listings, availability, and booking management in one place.",
    ],
    improvements: [
      "Add a real-time availability calendar with instant conflict detection.",
      "Introduce deposits and online payments through a payment provider.",
      "Add reviews, ratings, and saved studios for returning customers.",
      "Build map-based discovery and distance filtering for nearby studios.",
    ],
  },
  {
    slug: "bazardor",
    title: "BazarDor",
    category: "Civic Tech",
    year: "2026",
    tagline:
      "A Bengali-language app for comparing daily essential commodity prices across markets.",
    description: [
      "BazarDor (বাজারদর) helps people in Bangladesh check the daily prices of rice, lentils, oil, vegetables, fish, and meat. Users can browse by category, compare prices across markets, and see how a product's price has moved over time.",
      "The app is built with Next.js App Router, TypeScript, Tailwind CSS, and DaisyUI. Better Auth handles email and social sign-in, MongoDB stores product and market data, and React Hot Toast provides lightweight feedback.",
    ],
    image: "/image/projects/bazardor.svg",
    imageAlt: "BazarDor commodity price comparison interface preview",
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
      "Better Auth",
      "MongoDB",
      "React Hot Toast",
    ],
    liveUrl: "https://bangladesh-market-26.vercel.app",
    githubUrl: "https://github.com/sazzad10023/bangladesh_market_26",
    role: "Full-stack developer",
    timeline: "2026",
    highlights: [
      "Bengali-first product browsing with category filters and price sorting.",
      "Product detail views with current, previous, minimum, maximum, and average prices.",
      "Market-wise comparison so users can see where a product costs less.",
      "Authentication and profile management for a personalized experience.",
    ],
    challenges: [
      "Designing a readable Bengali interface that still feels clean on small screens and with dense price tables.",
      "Aggregating daily price data into useful trends without making the product page feel overwhelming.",
      "Keeping the data model flexible enough for different units, markets, and product categories.",
    ],
    improvements: [
      "Add price-drop alerts and a weekly market summary.",
      "Introduce charts for longer-term price trends and seasonal patterns.",
      "Make the app installable as a PWA with offline access to recent prices.",
      "Allow trusted contributors to submit and verify local market prices.",
    ],
  },
  {
    slug: "fitlog",
    title: "FitLog",
    category: "Health & Fitness",
    year: "2025",
    tagline:
      "A workout library and planner that helps users build routines and track progress.",
    description: [
      "FitLog is a workout companion where users can browse exercises, inspect sets, reps, duration, and calorie information, then add workouts to a personal daily plan. Completed workouts are marked off so progress stays visible.",
      "The app uses Next.js, React, TypeScript, Tailwind CSS, and DaisyUI, with Context API for plan state and a REST API for workout data. React Toastify provides feedback when workouts are saved or completed.",
    ],
    image: "/image/projects/fitlog.svg",
    imageAlt: "FitLog workout planner interface preview",
    gradient: "from-rose-500 via-red-500 to-orange-500",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
      "Context API",
      "REST API",
    ],
    liveUrl: "https://my-ass-next-js.vercel.app",
    githubUrl: "https://github.com/sazzad10023/my-ass-next-js",
    role: "Frontend developer",
    timeline: "2025",
    highlights: [
      "A browsable workout library with detailed exercise information.",
      "A personal plan with add, remove, and mark-complete interactions.",
      "Saved workouts for quick access later.",
      "Duration and calorie calculations that make progress easier to understand.",
    ],
    challenges: [
      "Keeping plan state in sync across the library, detail view, and daily plan without duplicating entries.",
      "Designing completion tracking that feels immediate while remaining easy to undo.",
      "Presenting dense workout details in a layout that still works well on mobile.",
    ],
    improvements: [
      "Add accounts so plans can sync across devices.",
      "Show weekly and monthly progress charts.",
      "Support offline access and background sync.",
      "Add social challenges and shareable workout routines.",
    ],
  },
  {
    slug: "calorie-counter",
    title: "Calorie Counter",
    category: "Django Web App",
    year: "2026",
    tagline: "A Django app for logging daily food entries and tracking calorie intake from a personal dashboard.",
    description: [
      "Calorie Counter lets registered users log the food they eat and follow their daily calorie intake from a dashboard. Users manage their profile, add and delete food entries, and review their eating history in one place.",
      "Built with Django and SQLite using Django templates, authentication, and forms. Deployed on Render with Gunicorn and WhiteNoise for static files.",
    ],
    image: "/image/projects/calorie-counter.svg",
    imageAlt: "Calorie Counter Django app preview",
    gradient: "from-green-800 via-green-600 to-lime-400",
    tech: ["Python", "Django", "SQLite", "HTML", "CSS", "Render"],
    liveUrl: "https://calorie-counter-b4k5.onrender.com",
    githubUrl: "https://github.com/sazzad10023/calorie-counter",
    role: "Full-stack developer",
    timeline: "2026",
    highlights: [
      "User registration, login, and profile management.",
      "Food entry logging with add and delete actions.",
      "Personal dashboard for daily calorie tracking.",
    ],
    challenges: ["Designing simple models for profiles and food entries that keep daily totals easy to calculate."],
    improvements: ["Add a built-in food database with automatic calorie lookup.", "Add weekly charts and calorie goals."],
  },
  {
    slug: "cash-management",
    title: "Manage Cash",
    category: "Django Web App",
    year: "2026",
    tagline: "A personal finance Django app for recording cash income and expenses with a dashboard overview.",
    description: [
      "Manage Cash helps users record money coming in and going out. Registered users add cash entries and expenses, delete records, and see their overall balance from a dashboard.",
      "Built with Django and SQLite using Django templates, authentication, and forms. Deployed on Render with Gunicorn and WhiteNoise.",
    ],
    image: "/image/projects/cash-management.svg",
    imageAlt: "Manage Cash Django app preview",
    gradient: "from-amber-800 via-amber-600 to-yellow-400",
    tech: ["Python", "Django", "SQLite", "HTML", "CSS", "Render"],
    liveUrl: "https://cash-management-31b7.onrender.com",
    githubUrl: "https://github.com/sazzad10023/cash_management",
    role: "Full-stack developer",
    timeline: "2026",
    highlights: [
      "Separate income and expense records with add and delete actions.",
      "Dashboard overview of personal cash flow.",
      "User registration, login, and profile management.",
    ],
    challenges: ["Keeping income, expense, and balance calculations consistent across dashboard views."],
    improvements: ["Add monthly reports and category charts.", "Add budget limits with alerts."],
  },
  {
    slug: "job-portal",
    title: "Job Portal",
    category: "Django Web App",
    year: "2026",
    tagline: "A Django job board where employers post jobs and candidates browse listings and apply.",
    description: [
      "Job Portal connects job seekers and employers. Users register, build a profile, browse job listings and details, post their own jobs, manage posted jobs, and apply to openings.",
      "Built with Django and SQLite using Django templates, authentication, and forms, with media uploads for resumes. Deployed on Render with Gunicorn and WhiteNoise.",
    ],
    image: "/image/projects/job-portal.svg",
    imageAlt: "Job Portal Django app preview",
    gradient: "from-blue-900 via-blue-700 to-sky-400",
    tech: ["Python", "Django", "SQLite", "HTML", "CSS", "Render"],
    liveUrl: "https://job-protal-8fn1.onrender.com",
    githubUrl: "https://github.com/sazzad10023/job-protal",
    role: "Full-stack developer",
    timeline: "2026",
    highlights: [
      "Job posting with a my-jobs management view.",
      "Job listing and detail pages for candidates.",
      "Application flow with user profiles and resume uploads.",
    ],
    challenges: ["Modeling jobs, profiles, and applications so both employers and candidates get the right views."],
    improvements: ["Add search and category filtering.", "Add application status tracking and email notifications."],
  },
  {
    slug: "quiz-portal",
    title: "Quiz Portal",
    category: "Django Web App",
    year: "2026",
    tagline: "A Django quiz platform for creating quizzes with questions and options, taking tests, and viewing results.",
    description: [
      "Quiz Portal lets users create and manage quizzes with questions and answer options, while participants take quizzes and immediately see their results. A dashboard and management area keep quizzes organized.",
      "Built with Django and SQLite using Django templates, authentication, and forms. Deployed on Render with Gunicorn and WhiteNoise.",
    ],
    image: "/image/projects/quiz-portal.svg",
    imageAlt: "Quiz Portal Django app preview",
    gradient: "from-purple-900 via-purple-700 to-fuchsia-400",
    tech: ["Python", "Django", "SQLite", "HTML", "CSS", "Render"],
    liveUrl: "https://sazzad-06-quiz.onrender.com",
    githubUrl: "https://github.com/sazzad10023/sazzad_06_QUiz",
    role: "Full-stack developer",
    timeline: "2026",
    highlights: [
      "Quiz management with add and edit flows for questions and options.",
      "Participant flow for taking quizzes.",
      "Instant result pages after submission.",
    ],
    challenges: ["Structuring quiz, question, option, participant, and result models for reliable scoring."],
    improvements: ["Add timers and leaderboards.", "Add categories and difficulty levels."],
  },
  {
    slug: "crop-recommendation",
    title: "Crop Recommendation",
    category: "Data Mining & ML",
    year: "2025",
    tagline:
      "A machine-learning notebook that recommends the best crop from soil and climate data.",
    description: [
      "This data-mining project explores a crop recommendation dataset containing soil nutrients and climate measurements. It compares several classification models and uses the strongest performer to recommend a crop from a set of input conditions.",
      "The analysis uses Python, pandas, NumPy, scikit-learn, Matplotlib, Seaborn, and Plotly. It covers label encoding, feature scaling, train/test splitting, model comparison, hyperparameter tuning, and K-Means clustering for exploring patterns in the data.",
    ],
    image: "/image/projects/crop-recommendation.svg",
    imageAlt: "Crop Recommendation data dashboard preview",
    gradient: "from-lime-400 via-emerald-500 to-teal-600",
    tech: [
      "Python",
      "Jupyter Notebook",
      "pandas",
      "scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Plotly",
    ],
    githubUrl: "https://github.com/sazzad10023/Data_mining_project",
    role: "Data mining & ML",
    timeline: "2025",
    highlights: [
      "Exploratory analysis of soil and climate features across crop classes.",
      "Logistic Regression, Decision Tree, and Random Forest model comparison.",
      "GridSearchCV tuning and classification reports for model evaluation.",
      "K-Means clustering with an elbow plot to explore natural groupings.",
    ],
    challenges: [
      "Preparing a clean feature matrix from mixed soil and climate measurements.",
      "Comparing models fairly while handling scaling and label encoding correctly.",
      "Interpreting cluster results in a way that is useful rather than just visually interesting.",
    ],
    improvements: [
      "Turn the notebook into a small web app with a guided prediction form.",
      "Connect live weather and soil-health data sources.",
      "Add region-specific models and explainability for each recommendation.",
      "Deploy the trained model behind a lightweight API.",
    ],
  },
  {
    slug: "security-login-system",
    title: "Security Login System",
    category: "Security & PHP",
    year: "2025",
    tagline:
      "A hardened PHP authentication flow with OTP verification and account lockout.",
    description: [
      "Security Login System is a PHP and MySQL authentication project that goes beyond a basic username and password form. It adds email OTP verification, new-device login alerts, CSRF protection, and temporary account lockout after repeated failed attempts.",
      "The flow uses prepared statements, session regeneration, password hashing, and PHPMailer for transactional email. It was built to practice the defensive details that production authentication systems need.",
    ],
    image: "/image/projects/security-login-system.svg",
    imageAlt: "Security Login System authentication screen preview",
    gradient: "from-blue-500 via-indigo-500 to-violet-600",
    tech: ["PHP", "MySQL", "PHPMailer", "HTML", "CSS", "JavaScript"],
    githubUrl:
      "https://github.com/sazzad10023/Security_Login_System",
    role: "Backend developer",
    timeline: "2025",
    highlights: [
      "Password hashing and prepared statements throughout the login flow.",
      "Email OTP verification with a five-minute expiry window.",
      "New-device and new-IP login alerts.",
      "CSRF tokens and a 15-minute lockout after three failed attempts.",
    ],
    challenges: [
      "Keeping the OTP and lockout rules understandable across multiple redirect-based PHP scripts.",
      "Protecting every state-changing request with CSRF checks without breaking the login UX.",
      "Balancing security friction with a flow that still feels straightforward to a normal user.",
    ],
    improvements: [
      "Add passkey/WebAuthn support as a passwordless option.",
      "Introduce rate limiting at the edge in addition to per-account lockout.",
      "Build an audit dashboard for login history and security events.",
      "Move secrets into environment variables and rotate the mail credentials.",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
