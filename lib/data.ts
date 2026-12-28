import type {
  CertificateIssuer,
  ContourMeta,
  CredentialGroup,
  Experience,
  Monograph,
  PipelineStage,
  ProjectYear,
} from "./types";

export const profile = {
  name: "GLADWYN S. SENCIL",
  displayName: "Gladwyn S. Sencil",
  role: "Aspiring Data Engineer and Analyst",
  program: "BS Computer Science",
  location: "Laguna, PH",
  emailUser: "sencilgladwyn",
  emailDomain: "gmail.com",
  github: "https://github.com/Cheemsburb",
  linkedin: "https://www.linkedin.com/in/gladwyn-sencil-18b957278",
  eyebrow: "HELLO THERE // BS COMPUTER SCIENCE (EXPECTED 2027)",
  intro:
    "Hi, I'm Gladwyn! I'm a Computer Science senior based in Laguna, PH. I like turning messy data into something useful. I build data pipelines with Databricks and Apache Spark, and I train machine learning models for things like medical images and credit risk. Sometimes I also make small apps just for fun.",
  caption: "Laguna, PH · Data Engineering & Machine Learning",
};

export const profileHighlights: string[] = [
  "DOST-SEI Undergrad Merit Scholarship Passer",
  "GWA 1.471",
  "97% AUC-ROC Thesis",
  "92.4th Percentile GCI 2026",
];

export const navLinks = [
  { label: "Projects", href: "#monographs", external: false },
  { label: "Experience", href: "#experience", external: false },
  { label: "Education", href: "#credentials", external: false },
  { label: "GitHub", href: profile.github, external: true },
  { label: "LinkedIn", href: profile.linkedin, external: true },
];

export const sectionLinks = [
  { label: "About", href: "#abstract" },
  { label: "Projects", href: "#monographs" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#credentials" },
];

export const socialLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
];

export const about = {
  kicker: "About Me",
  headline: "I make messy data make sense.",
  summary: [
    "I build data pipelines with Databricks and Apache Spark. They pull data from many places, clean it up, and turn it into tables that are ready to use. I follow the Medallion design: Bronze, then Silver, then Gold.",
    "My favorite project right now mixes wildlife data from iNaturalist and GBIF. It's still in progress: the Bronze layer is loaded, and I'm about halfway through Silver, fixing duplicates and mismatched species names. Elevation and the biodiversity trend views come next.",
    "I also train ML models. One spots pneumonia in chest X-rays with 97% AUC-ROC. Another predicts credit risk and landed in the 92.4th percentile worldwide. When I need a break, I build small web apps.",
  ],
};

export const telemetry: string[] = [
  "DOST-SEI UNDERGRAD MERIT SCHOLARSHIP PASSER",
  "GWA 1.471",
  "97% AUC-ROC",
  "92.4TH PERCENTILE GCI 2026",
];

export const contourMeta: ContourMeta[] = [
  {
    label: "Adding Elevation",
    detail:
      "I add ground elevation to every observation, using a gridded elevation map (DEM).",
  },
  {
    label: "Finding Gaps",
    detail:
      "I look for map areas with very few observations, so it's clear where the data is uneven.",
  },
  {
    label: "Combining Sources",
    detail:
      "I fix duplicates, wrong coordinates, and species names that don't match between iNaturalist and GBIF.",
  },
];

export const pipelineStages: PipelineStage[] = [
  {
    label: "Raw Sources",
    detail:
      "iNaturalist and GBIF records land in Bronze first. This layer is loaded.",
  },
  {
    label: "Silver Cleaning",
    detail:
      "Mapped to one shared schema, with duplicates, coordinates, and species names fixed. Halfway done.",
  },
  {
    label: "Adding Elevation",
    detail:
      "Next up: ground elevation for every observation, using a gridded elevation map.",
  },
  {
    label: "Gold Tables",
    detail:
      "Planned: tables for biodiversity trends and for places with few observations.",
  },
];

export const monographs: Monograph[] = [
  {
    figure: "Project 01",
    title: "Philippine Biodiversity Platform",
    period: "2026",
    domain: "Databricks · Medallion ETL · Spatial",
    role: "Lead, Data Engineering",
    depth: "feature",
    status: "in-development",
    statusNote: "Halfway through the Silver layer — cleaning and standardising records",
    summary:
      "A data pipeline on Databricks that brings together wildlife observations from iNaturalist and GBIF. Bronze is loaded, and I'm partway through Silver, cleaning the data and fixing mismatched records. Elevation and the Gold tables come next.",
    points: [
      "Load iNaturalist and GBIF data into Bronze tables on Delta Lake",
      "In progress: fix schemas, duplicates, coordinates, and species names in Silver",
      "Planned: add elevation to every record",
      "Planned: build Gold tables for biodiversity trends and data gaps",
    ],
    stack: ["Databricks", "PySpark", "Delta Lake", "AWS S3/EC2", "Spatial"],
    challenges: [
      {
        group: "Choices I made",
        items: [
          {
            title: "Different schemas",
            detail:
              "Every source has different columns, so I convert them into one shared schema in Bronze. Source-specific parsing happens earlier.",
          },
          {
            title: "Removing duplicates",
            detail:
              "I use fixed record keys, plus fuzzy matching to catch near-duplicates between iNaturalist and GBIF.",
          },
          {
            title: "Full vs. incremental loads",
            detail:
              "I reload everything when cleaning and matching. For new observations that only get added, I load just the new rows.",
          },
        ],
      },
      {
        group: "Data quality",
        items: [
          {
            title: "Coordinate gaps",
            detail:
              "I check every point and drop the bad ones. When I can, I fill in the missing place.",
          },
          {
            title: "Species name changes",
            detail:
              "One species can have many names. I map the old names to one accepted name so the records match.",
          },
          {
            title: "Coverage bias",
            detail:
              "I mark areas with few records. A high count does not always mean more animals, so I do not read it that way.",
          },
        ],
      },
    ],
  },
  {
    figure: "Project 02",
    title: "Pneumonia Detection with Hybrid ML",
    period: "2026",
    domain: "Medical Imaging · Hybrid ML",
    role: "Thesis, Lead Programmer",
    depth: "standard",
    summary:
      "DenseNet121 pulls features out of chest X-rays from the Kermany dataset. Then four models (CatBoost, XGBoost, Logistic Regression, and SVM) team up to decide if it's pneumonia. The verified result is 97% AUC-ROC.",
    points: [
      "Used DenseNet121 to extract features from the Kermany chest X-ray dataset",
      "Combined four models: CatBoost, XGBoost, Logistic Regression, SVM",
      "Verified result: 97% AUC-ROC",
    ],
    stack: ["PyTorch", "DenseNet121", "CatBoost", "XGBoost", "Scikit-learn"],
  },
  {
    figure: "Project 04",
    title: "GCI World 2026: Credit Risk Model",
    period: "2026",
    domain: "Tabular Modeling · Gradient Boosting",
    role: "Competition, Data Science",
    depth: "standard",
    summary:
      "I built features from financial, demographic, and missing-data patterns in the Home Credit dataset. Then I trained a cross-validated team of gradient boosting models.",
    points: [
      "Built features from financial, demographic, and missing-data signals",
      "Cross-validated ensemble: LightGBM, CatBoost, XGBoost",
      "Placed in the 92.4th percentile out of 52,846+ participants worldwide",
    ],
    stack: [
      "LightGBM",
      "CatBoost",
      "XGBoost",
      "Feature Engineering",
      "Cross-validation",
    ],
    stat: {
      label: "GCI WORLD 2026",
      value: "92.4th",
      percent: 92.4,
      detail: "out of 52,846+ participants worldwide",
    },
  },
];

export const experience: Experience = {
  role: "Back-End AI Engineering Intern",
  organization: "FlyRank AI",
  program: "FlyRank AI Internship Program",
  period: "Aug – Dec 2026",
  duration: "4 months",
  description:
    "Developed backend APIs, Retrieval-Augmented Generation (RAG) workflows, and automated data pipelines using Python, FastAPI, Next.js, and PostgreSQL over a 4-month internship.",
  stack: ["Python", "FastAPI", "Next.js", "PostgreSQL"],
  months: ["Aug", "Sep", "Oct", "Nov", "Dec"],
  image: {
    src: "/Internship/Flyrank.jpg",
    alt: "FlyRank announcement graphic reading: I'm joining FlyRank as a Back-End AI Engineering Intern.",
    width: 1024,
    height: 1024,
  },
};

export const projectYears: ProjectYear[] = [
  {
    label: "1st Year",
    projects: [
      {
        title: "Weather Dashboard",
        tags: ["React", "Vite", "Open-Meteo"],
        summary:
          "A weather app that shows the current weather for any place. It also shows a five-day forecast, air quality, UV index, and sunrise and sunset times. Just search for a city.",
        stack: ["React", "Vite", "Open-Meteo APIs"],
        href: "https://github.com/Cheemsburb/weather",
        liveUrl: "https://tryawa.netlify.app/",
        images: [
          {
            src: "/projects/weather.png",
            alt: "Weather dashboard for Cabuyao, Philippines showing 27°C, a five-day forecast, sunrise and sunset, air quality, and UV index.",
            caption: "Current conditions, forecast, air quality, and UV",
            width: 1419,
            height: 776,
          },
        ],
      },
      {
        title: "To-Do List App",
        tags: ["React", "Vite"],
        summary:
          "A simple to-do list app. Add tasks, mark them done, or delete them. Active and completed tasks each have their own view.",
        stack: ["React", "Vite"],
        href: "https://github.com/Cheemsburb/Todo-list-solo",
        images: [
          {
            src: "/projects/todo%20list/722492455-767d7dbc-2d0a-4935-839f-4da49ad1d719.png",
            alt: "To-do list with an empty task panel and a prompt asking what you would like to do.",
            caption: "Empty list",
            width: 1420,
            height: 780,
          },
          {
            src: "/projects/todo%20list/722492461-7ebaaebe-6505-432e-b3d9-e4eabeeb944d.png",
            alt: "The same to-do list with three tasks added and a separate completed tasks column.",
            caption: "Tasks added",
            width: 1420,
            height: 780,
          },
        ],
      },
      {
        title: "Quote Generator",
        tags: ["React", "Vite", "Quotable API"],
        summary:
          "Get a random quote and its author with one click. It pulls quotes from the Quotable API and has a clean, styled look.",
        stack: ["React", "Vite", "Quotable API"],
        href: "https://github.com/Cheemsburb/quotes-generator",
        images: [
          {
            src: "/projects/quotes%20generator/desktop%20view.png",
            alt: "Quote Generator desktop view with an illustrated forest backdrop and a quote card reading A little perspective.",
            caption: "Desktop view",
            width: 1440,
            height: 1000,
          },
          {
            src: "/projects/quotes%20generator/mobile%20view.png",
            alt: "Quote Generator mobile view with the same illustrated backdrop and a stacked quote card.",
            caption: "Mobile view",
            width: 390,
            height: 844,
          },
        ],
      },
    ],
  },
  {
    label: "2nd Year",
    projects: [
      {
        title: "Artisanal Accessories Store",
        tags: ["E-commerce", "HTML", "CSS", "JavaScript"],
        summary:
          "A multi-page online shop for handmade accessories. You can browse categories and best sellers, check product details, use the cart and checkout, and view user profiles.",
        stack: ["HTML", "CSS", "JavaScript"],
        href: "https://github.com/Cheemsburb/ecommerce-ccs114",
        liveUrl: "https://artisinalavenue.netlify.app/",
        images: [
          {
            src: "/projects/ecommerce.png",
            alt: "Home page of the Artisanal Avenue shop, with gold earrings behind the shop name and a Shop Now button.",
            caption: "Home page",
            width: 1439,
            height: 876,
          },
        ],
      },
    ],
  },
  {
    label: "3rd Year",
    projects: [
      {
        title: "Inventory Forecast Dashboard",
        tags: ["React", "TensorFlow.js", "Machine Learning"],
        summary:
          "An inventory dashboard where a TensorFlow.js model runs right in the browser. It reads stock levels, weekly sales, and restocking lead times, then flags sample products that may need reordering.",
        stack: ["React", "TensorFlow.js"],
        liveUrl: "https://forecast-taupe.vercel.app/",
        images: [
          {
            src: "/projects/forecast.png",
            alt: "Inventory Predictor table listing products with stock levels, average weekly sales, lead time, and a sufficient or reorder status.",
            caption: "Predictions across the product list",
            width: 1910,
            height: 945,
          },
        ],
      },
      {
        title: "Salary Management System",
        tags: ["Full-stack", "React", "Express", "MySQL"],
        summary:
          "A full-stack payroll system with separate portals for admins and employees. It handles employee records, salary structures, payroll, deductions, bonuses, payroll history, and payslips.",
        stack: ["React", "Express", "MySQL"],
        href: "https://github.com/Cheemsburb/salary-management",
        images: [
          {
            src: "/projects/salary%20management/admin%20dashboard.png",
            alt: "Admin dashboard with total and active employees, highest and average net salary, and quick action buttons.",
            caption: "Admin dashboard",
            width: 1920,
            height: 1080,
          },
          {
            src: "/projects/salary%20management/employee%20list.png",
            alt: "Employee management page with a searchable list and a form to add a new employee.",
            caption: "Employee records",
            width: 1920,
            height: 1080,
          },
          {
            src: "/projects/salary%20management/salary%20structures.png",
            alt: "Salary structure management listing base salary, tax rate, and SSS, PhilHealth, and Pag-IBIG contributions.",
            caption: "Salary structures and contributions",
            width: 1920,
            height: 1080,
          },
          {
            src: "/projects/salary%20management/payroll%20records.png",
            alt: "Payroll page for starting a payroll run and viewing generated payroll records with status.",
            caption: "Running payroll",
            width: 1920,
            height: 1080,
          },
          {
            src: "/projects/salary%20management/employee%20dashboard.png",
            alt: "Employee dashboard showing the latest pay period with gross salary, deductions, bonuses, and net salary.",
            caption: "Employee dashboard",
            width: 1920,
            height: 1080,
          },
          {
            src: "/projects/salary%20management/payroll%20history.png",
            alt: "Employee payroll history listing past pay periods with gross salary, deductions, bonuses, net salary, and payslip links.",
            caption: "Payroll history and payslips",
            width: 1920,
            height: 1080,
          },
        ],
      },
      {
        title: "Life Planner",
        tags: ["React", "Vite", "Data Visualization"],
        summary:
          "A web app that shows how many weeks you've lived and how many you have left, based on your birthdate, country, and life expectancy. It also has statistics, time breakdowns, and milestone tracking, and it saves your profile.",
        stack: ["React", "Vite"],
        href: "https://github.com/Cheemsburb/LifeInWeeks",
        images: [
          {
            src: "/projects/life%20in%20weeks/desktop%201.png",
            alt: "Life in Weeks start screen with fields for birthdate and country and a Calculate My Weeks button.",
            caption: "Start screen — birthdate and country",
            width: 1440,
            height: 900,
          },
          {
            src: "/projects/life%20in%20weeks/desktop%20dashboard.png",
            alt: "Life in Weeks desktop dashboard showing weeks lived and remaining, time remaining in hours and days, and a grid of every week of a life.",
            caption: "Desktop dashboard — weeks lived vs. remaining",
            width: 1440,
            height: 1701,
          },
          {
            src: "/projects/life%20in%20weeks/mobile%20dashboard.png",
            alt: "The same Life in Weeks dashboard on a phone, with stacked stat cards and the week grid.",
            caption: "Mobile dashboard",
            width: 390,
            height: 2000,
          },
        ],
      },
      {
        title: "NutriJuan",
        tags: ["App", "Nutrition", "Filipino Food"],
        summary:
          "A mobile app for tracking Filipino food. Point your camera at a dish and it works out what it is, then logs the calories and macros, so you don't have to guess. It also has a community feed of meals and a map of healthy spots nearby.",
        stack: ["React", "Computer Vision"],
        images: [
          {
            src: "/projects/Nutrijuan/649048164_920129357593775_2157908583780127660_n.jpg",
            alt: "Camera screen framing a plate of fried egg with an AI active indicator.",
            caption: "Scanning a dish with the camera",
            width: 946,
            height: 2048,
          },
          {
            src: "/projects/Nutrijuan/648159402_1674899637283069_2226490540747794773_n.jpg",
            alt: "Detected dish showing pritong itlog at 200 kcal with 14g protein and 16g fat, ready to log.",
            caption: "Detected dish with calories and macros",
            width: 946,
            height: 2048,
          },
          {
            src: "/projects/Nutrijuan/647411355_1277400840932965_3035026489110416830_n.jpg",
            alt: "Community feed of Filipino meals with streaks, captions, and proud counts.",
            caption: "Community feed of meals",
            width: 946,
            height: 2048,
          },
          {
            src: "/projects/Nutrijuan/646464483_1282134420499173_6422882209701584550_n.jpg",
            alt: "New post sheet with fields for what you ate and a caption.",
            caption: "Posting a meal to the feed",
            width: 946,
            height: 2048,
          },
          {
            src: "/projects/Nutrijuan/646502039_1644918033452164_7054382667823589383_n.jpg",
            alt: "Saved recipes tab showing a saved sinigang na baboy recipe at 450 kcal.",
            caption: "Saved recipes",
            width: 946,
            height: 2048,
          },
          {
            src: "/projects/Nutrijuan/649070617_2110168163096426_6658540577833862703_n.jpg",
            alt: "Healthy spots sheet showing a cafe with its rating, distance, and a popular healthy option.",
            caption: "Healthy spots nearby",
            width: 946,
            height: 2048,
          },
          {
            src: "/projects/Nutrijuan/650415157_26211521161803922_5633022638046066432_n.jpg",
            alt: "Map of healthy food spots around Cabuyao with pins for nearby places.",
            caption: "Map of healthy food spots",
            width: 946,
            height: 2048,
          },
        ],
      },
    ],
  },
  {
    label: "4th Year",
    projects: [
      {
        title: "RatingSense",
        tags: ["Movies", "TMDB API", "Empirical Bayes"],
        summary:
          "A movie discovery and recommendation app. It uses the TMDB API for search, popular movies, movie details, and recommendations. Its rating system uses empirical Bayes, so movies with only a few ratings don't get unfairly high or low scores.",
        stack: ["TMDB API", "Empirical Bayes"],
        href: "https://github.com/Cheemsburb/movie-recommender",
        images: [
          {
            src: "/projects/ratingsense.png",
            alt: "RatingSense trending movies grid, ranked by true score, with search.",
            caption: "Trending titles ranked by true score",
            width: 1918,
            height: 943,
          },
        ],
      },
      {
        title: "ASL Translator",
        tags: ["Python", "OpenCV", "Keras"],
        summary:
          "A Python ASL translator built with OpenCV, CVZone hand tracking, and a Keras image-classification model. It reads hand signs from a live webcam. It also comes with a tool for collecting data, so you can train it on your own dataset.",
        stack: ["Python", "OpenCV", "CVZone", "Keras"],
        href: "https://github.com/Cheemsburb/ASL-Translator-Project",
      },
      {
        title: "KLIRANS",
        tags: ["Unity", "Game", "Horror"],
        summary:
          "A first-person survival horror game set in a Philippine university during a campus lockdown. Built in Unity, it blends stealth, puzzles, and enemy AI as players navigate the dark halls to complete their clearance and escape.",
        stack: ["Unity"],
        href: "https://github.com/R9jin/Klirans",
        links: [
          {
            label: "Download game",
            href: "https://drive.google.com/file/d/1SbTKv0zaU6B6nB2CQW44KoCulK79JxrH/view",
          },
        ],
        images: [
          {
            src: "/projects/Klirans/mAV7EFR1.jpg",
            alt: "KLIRANS main menu over a dark campus gate lit by a red EXIT sign, with Play, Free Roam, How to Play, Settings, Credits, and Quit.",
            caption: "Main menu at the campus gate",
            width: 1400,
            height: 867,
          },
          {
            src: "/projects/Klirans/751134583_1664178644681456_3402722721227219942_n.png",
            alt: "KLIRANS screenshot of a dark school hallway lit by ceiling lights, with a locked door puzzle along the bottom.",
            caption: "Dark halls during the lockdown",
            width: 876,
            height: 523,
          },
          {
            src: "/projects/Klirans/UNGoqXZc.jpg",
            alt: "KLIRANS screenshot of a character standing by a stairwell at the end of a dim hallway.",
            caption: "Someone else in the hallway",
            width: 1400,
            height: 865,
          },
          {
            src: "/projects/Klirans/PsJ4S7br.jpg",
            alt: "KLIRANS screenshot of a dark corridor with a red EXIT sign, the clearance objective note, hotbar, and stamina bar on screen.",
            caption: "Working through the clearance list",
            width: 1396,
            height: 868,
          },
          {
            src: "/projects/Klirans/VwFlfBHQ.jpg",
            alt: "KLIRANS screenshot of the Head Librarian behind a desk with a prompt to press E to talk.",
            caption: "Talking to the Head Librarian",
            width: 1386,
            height: 868,
          },
        ],
      },
    ],
  },
];

export const credentials: CredentialGroup[] = [
  {
    heading: "Education",
    entries: [
      {
        title: "BS Computer Science",
        details: [
          "I'm focusing on data engineering and machine learning.",
          "Dean's Lister every semester.",
          "Top 2 overall in CS in my 1st semester.",
        ],
        meta: "Expected 2027 · GWA 1.471",
      },
      {
        title: "Senior High School, Valedictorian",
        details: ["Average: 98", "Rank 1 of 800+", "Best in Thesis"],
        meta: "SHS",
      },
    ],
  },
  {
    heading: "Scholarships & Honors",
    entries: [
      {
        title: "DOST-SEI Undergrad Merit Scholarship Passer",
        details: [
          "A merit scholarship from the Department of Science and Technology – Science Education Institute.",
          "9,776 out of 79,585 (12.28%) qualified for the 2023 DOST-SEI Undergraduate Scholarship Program.",
        ],
        meta: "National",
      },
      {
        title: "DICT SPARK Scholar",
        details: [
          "Selected as a scholar under DICT SPARK, the program behind the Data Analytics and Visualization training.",
        ],
        meta: "DICT",
      },
      {
        title: "DataCamp Scholar",
        institution: "Data Engineering Pilipinas",
        details: ["A DataCamp scholarship for the data engineering track."],
        meta: "Scholarship",
      },
    ],
  },
  {
    heading: "Trainings",
    entries: [
      {
        title: "DICT Data Analytics and Visualization",
        institution: "DICT SPARK",
        details: [
          "A program covering analytics foundations, Excel, business analysis, Python, SQL, Tableau, and a capstone presentation.",
        ],
        meta: "90 hours · Nov – Dec 2026",
      },
    ],
  },
  {
    heading: "Certificates",
    entries: [
      {
        title: "Databricks Academy",
        details: [
          "Data engineering certificates on the Databricks Lakehouse Platform.",
        ],
        meta: "Certification",
      },
      {
        title: "DataCamp",
        details: ["Certificates in SQL, Python, and data engineering."],
        meta: "Certification",
      },
      {
        title: "AWS Training",
        details: ["Basic cloud training on AWS."],
        meta: "Training",
      },
    ],
  },
];

export const certificateIssuers: CertificateIssuer[] = [
  {
    issuer: "Databricks Academy",
    certificates: [
      {
        title: "Databricks Fundamentals",
        issuer: "Databricks Academy",
        file: "/Databricks/Databricks Fundamentals.pdf",
      },
      {
        title: "AI Agent Fundamentals",
        issuer: "Databricks Academy",
        file: "/Databricks/AI Agent Fundamentals.pdf",
      },
      {
        title: "Databricks Generic",
        issuer: "Databricks Academy",
        file: "/Databricks/2308_3_1654028_1787017001_Databricks - Generic.pdf",
      },
    ],
  },
  {
    issuer: "AWS",
    certificates: [
      {
        title: "AWS Cloud Practitioner Essentials",
        issuer: "AWS",
        file: "/AWS/AWS Cloud Practitioner Essentials.pdf",
      },
      {
        title: "Data Engineering on AWS - Foundations",
        issuer: "AWS",
        file: "/AWS/Data Engineering on AWS - Foundations.pdf",
      },
      {
        title: "Introduction to Database Migration",
        issuer: "AWS",
        file: "/AWS/Introduction to Database Migration.pdf",
      },
    ],
  },
  {
    issuer: "DataCamp",
    certificates: [
      {
        title: "Introduction to SQL",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to SQL.pdf",
      },
      {
        title: "Intermediate SQL",
        issuer: "DataCamp",
        file: "/Data Camp/Intermediate SQL.pdf",
      },
      {
        title: "Joining Data in SQL",
        issuer: "DataCamp",
        file: "/Data Camp/Joining Data in SQL.pdf",
      },
      {
        title: "Introduction to Relational Databases in SQL",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to Relational Databases in SQL.pdf",
      },
      {
        title: "Introduction to Snowflake SQL",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to Snowflake SQL.pdf",
      },
      {
        title: "Database Design",
        issuer: "DataCamp",
        file: "/Data Camp/Database Design.pdf",
      },
      {
        title: "Data Warehousing Concepts",
        issuer: "DataCamp",
        file: "/Data Camp/Data Warehousing Concepts.pdf",
      },
      {
        title: "Understanding Data Engineering",
        issuer: "DataCamp",
        file: "/Data Camp/Understanding Data Engineering.pdf",
      },
      {
        title: "Introduction to Data Engineering",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to Data Engineering.pdf",
      },
      {
        title: "Understanding Modern Data Architecture",
        issuer: "DataCamp",
        file: "/Data Camp/Understanding Modern Data Architecture.pdf",
      },
      {
        title: "ETL and ELT in Python",
        issuer: "DataCamp",
        file: "/Data Camp/ETL and ELT in Python.pdf",
      },
      {
        title: "Streamlined Data Ingestion with pandas",
        issuer: "DataCamp",
        file: "/Data Camp/Streamlined Data Ingestion with pandas.pdf",
      },
      {
        title: "Introduction to Apache Airflow in Python",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to Apache Airflow in Python.pdf",
      },
      {
        title: "Introduction to PySpark",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to PySpark.pdf",
      },
      {
        title: "Cleaning Data in Python",
        issuer: "DataCamp",
        file: "/Data Camp/Cleaning Data in Python.pdf",
      },
      {
        title: "Software Engineering Principles in Python",
        issuer: "DataCamp",
        file: "/Data Camp/Software Engineering Principles in Python.pdf",
      },
      {
        title: "Introduction to Python for Developers",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to Python for Developers.pdf",
      },
      {
        title: "Intermediate Python for Developers",
        issuer: "DataCamp",
        file: "/Data Camp/Intermediate Python for Developers.pdf",
      },
      {
        title: "Introduction to Importing Data in Python",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to Importing Data in Python.pdf",
      },
      {
        title: "Intermediate Importing Data in Python",
        issuer: "DataCamp",
        file: "/Data Camp/Intermediate Importing Data in Python.pdf",
      },
      {
        title: "Introduction to Git",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to Git.pdf",
      },
      {
        title: "Intermediate Git",
        issuer: "DataCamp",
        file: "/Data Camp/Intermediate Git.pdf",
      },
      {
        title: "Introduction to Github Concepts",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to Github Concepts.pdf",
      },
      {
        title: "Intermediate Github Concepts",
        issuer: "DataCamp",
        file: "/Data Camp/Intermediate Github Concepts.pdf",
      },
      {
        title: "Intro to Cloud Computing",
        issuer: "DataCamp",
        file: "/Data Camp/Intro to Cloud Computing.pdf",
      },
      {
        title: "Understanding Data Visualization",
        issuer: "DataCamp",
        file: "/Data Camp/Understanding Data Visualization.pdf",
      },
      {
        title: "Introduction to Power BI",
        issuer: "DataCamp",
        file: "/Data Camp/Introduction to Power BI.pdf",
      },
      {
        title: "Intro to Data Literacy",
        issuer: "DataCamp",
        file: "/Data Camp/Intro to Data Literacy.pdf",
      },
    ],
  },
];
