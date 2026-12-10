// ALL TEXT ON THE SITE LIVES HERE. Edit this file to change wording — no need to touch components.
// Taken from Min_Chan_Myae_Resume.pdf.

export const PROFILE = {
  name: "MIN CHAN MYAE",
  identity: "Design × Technology × Business",
  headline: ["Where Design", "Meets Technology."],
  heroText:
    "Creative professional with 5+ years of design experience, currently studying IT and exploring the intersection of digital design, technology and business.",
  email: "minchanmyae.contact@gmail.com",
  phones: ["+66 8147 909 26", "+95 979 5235 715"],
  location: "Bang Wa, Phasi Charoen, Bangkok",
  linkedin: "https://www.linkedin.com/in/min-chan-myae-2b4a99451",
  linkedinLabel: "linkedin.com/in/min-chan-myae-2b4a99451",
  cv: "/Min_Chan_Myae_Resume.pdf",
  languages: [["Myanmar", "Native"], ["English", "Professional working proficiency"]]
};

// Small facts under the hero. Keep it to five.
export const HERO_FACTS = [
  ["5+ years", "Design experience bacjground"],
  ["IT student", "Siam International University"],
  ["Design & Branding", "Visual identity, creative direction"],
  ["Digital & Technology", "Interfaces, web, programming basics"],
  ["Business & Marketing", "Campaigns, positioning"]
];

export const ABOUT_PARAGRAPHS = [
  "I'm a multidisciplinary creative professional with over five years of experience in design and visual communication. My background has taken me across branding, marketing, creative content and digital design.",
  "I'm currently studying Information Technology at Siam International University in Bangkok, building my technical knowledge and exploring how design and technology can work together.",
  "Good digital experiences need more than attractive visuals. They need thoughtful design, technical understanding and a clear business purpose. My goal is to bring these together to create meaningful products, experiences and solutions."
];

// The three questions I ask of every project.
export const PILLARS = [
  ["Design", "How should it look?", "My foundation: 5+ years in branding, visual communication and creative direction."],
  ["Technology", "How should it work?", "My next direction: IT studies, web development and programming fundamentals."],
  ["Business", "Why should it exist?", "The perspective that connects them: marketing, positioning and commercial purpose."]
];

export const EXPERIENCE = [
  {
    period: "2025 – Present", title: "Founder & Head Designer", org: "Graphixel Branding & Design Studio",
    points: [
      "Founded and managed an independent creative design studio",
      "Supervised design workflows, client communication and project planning",
      "Led branding and advertising projects for startups and growing businesses",
      "Managed creative teams and delegated design tasks efficiently",
      "Ensured completion within deadlines and quality standards"
    ]
  },
  {
    period: "2024 – Present", title: "Freelance Branding Designer", org: "Independent",
    points: [
      "Led branding and identity projects for businesses across various industries",
      "Developed logos, brand guidelines, marketing visuals and advertising materials",
      "Managed multiple client projects while keeping visual consistency",
      "Provided creative direction for social media campaigns and promotions",
      "Turned client business goals into strong visual branding systems"
    ]
  },
  {
    period: "2023 – 2024", title: "In-house Graphic Designer", org: "Future Urban Real Estate",
    points: [
      "Designed marketing materials for real estate promotions and property campaigns",
      "Managed social media creatives, advertisements, brochures and branding visuals",
      "Collaborated with marketing teams to keep brand identity consistent",
      "Produced digital and print-ready materials under tight deadlines"
    ]
  },
  {
    period: "2021 – 2022", title: "Junior Freelance Graphic Designer", org: "Fashion Tique",
    points: [
      "Created fashion promotional materials and social media visuals",
      "Developed branding-related assets for online marketing campaigns",
      "Worked with small business owners to improve visual presentation"
    ]
  }
];

export const MAJOR_PROJECTS = [
  {
    title: "NOVA EV Taxi",
    points: ["Led nationwide branding direction and visual identity development", "Designed logo systems, vehicle sticker graphics and promotional materials", "Kept branding consistent across marketing and operational platforms"]
  },
  {
    title: "Me 1 Myanmar Education Consulting Group Ltd.",
    points: ["Led logo design and visual identity for a nationwide project", "Developed comprehensive branding guidelines", "Ensured brand consistency across nationwide platforms"]
  },
  {
    title: "Lucky Sein Tar Co.Ltd.,",
    points: ["Designed logo and visual identity for Lucky Sein Tar Construction", "Developed brand color palette and visual guidelines", "Created branded applications, including helmet mockups and social media graphics"]
  }
];

export const SKILLS = {
  "Creative & Design": ["Branding & Visual Identity", "Creative Direction", "Advertising Design", "Social Media Design", "Typography & Layout", "Print & Digital Design"],
  "Technology (studying)": ["Web development coursework", "Basic programming", "Database management", "Design-to-interface thinking"],
  Software: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Canva Pro", "Figma"],
  "Leadership & Professional": ["Team Leadership", "Creative Problem Solving", "Project & Deadline Management", "Communication", "Client Presentation", "Creative Strategy"]
};

export const EDUCATION = [
  ["Bachelor of Information Technology", "Siam International University, Bangkok · 2024 – Present"],
  ["High School", "Matriculation Standard Passed · 2019"]
];

export const QUALIFICATIONS = [
  "GCTI — Basic Design Course", "ASG — Graphic Design Internship", "StrategyFirst — Marketing Management",
  "NxGen — Web Developing", "NxGen — Database Management"
];

export const INDUSTRIES = ["Real estate", "Automotive", "Fashion", "Sneaker stores", "Construction & mining", "Education", "Local retail", "Startups"];

// WORK CATEGORIES (6, equal weight).
// Images are picked up automatically from  src/assets/portfolio/<category.id>/<sub.id>/
// A sub can name another folder as a 3rd value, e.g. ["graphixel-studio", "Graphixel Studio", "leadership/graphixel-studio"]
// (used so images you already placed in older folders keep working).
// `note` is shown under the description — used to be honest about work-in-progress areas.
export const CATEGORIES = [
  {
    id: "graphic-design", no: "01", label: "Graphic Design & Visual Communication", short: "Graphic Design",
    blurb: "Posters, advertising, social media, creative campaigns, packaging and visual content.",
    subs: [["poster", "Poster"], ["advertising", "Advertising"], ["social-media", "Social Media"], ["packaging", "Packaging"], ["campaigns", "Creative Campaigns"]]
  },
  {
    id: "brand-identity", no: "02", label: "Branding & Visual Identity", short: "Branding",
    blurb: "Logo systems, brand guidelines, brand strategy, identity systems and visual consistency.",
    subs: [["national-brands", "Nationwide Brands"], ["personal-brands", "Personal Brands"], ["logo-systems", "Logo Systems"], ["brand-guidelines", "Brand Guidelines"], ["mockups", "Mock-ups"]]
  },
  {
    id: "interface", no: "03", label: "UI/UX & Digital Product Design", short: "UI/UX",
    blurb: "Website interfaces, dashboards, application concepts, user experience and digital product interfaces.",
    subs: [["website-ui", "Website UI"], ["application-ui", "Application UI"], ["dashboards", "Dashboards"], ["front-end", "Front-end"], ["banking-system", "Banking System"]]
  },
  {
    id: "technology", no: "04", label: "Technology & Development", short: "Technology",
    blurb: "Web development experiments, programming projects, technical explorations and digital solutions.",
    note: "I'm currently studying IT. Items here are learning projects and experiments, labelled as such — not finished commercial products.",
    subs: [["web-development", "Web Development"], ["programming", "Programming"], ["experiments", "Technical Experiments"]]
  },
  {
    id: "marketing", no: "05", label: "Business & Marketing Strategy", short: "Business",
    blurb: "Marketing campaigns, brand positioning, business analysis, marketing communication and strategic projects — including running my own TikTok Shop and leading the Graphixel studio.",
    subs: [
      ["tiktok-shop", "TikTok Shop"], ["campaigns", "Marketing Campaigns"], ["strategy", "Positioning & Strategy"],
      ["graphixel-studio", "Graphixel Studio", "leadership/graphixel-studio"],
      ["team-management", "Team Management", "leadership/team-management"],
      ["project-management", "Project Management", "leadership/project-management"]
    ]
  },
  {
    id: "creative-projects", no: "06", label: "Creative Projects & Experiments", short: "Creative Lab",
    blurb: "Personal projects, experimental concepts, AI-assisted creative work and other explorations.",
    note: "Experimental and personal work. AI-assisted pieces are labelled as such.",
    subs: [["personal", "Personal Projects"], ["concepts", "Experimental Concepts"], ["ai-assisted", "AI-assisted"]]
  }
];

export const folderOf = (cat, sub) => sub[2] || `${cat.id}/${sub[0]}`;
