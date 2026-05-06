export const contactInfo = {
  name: "Abdul Aziz",
  phone1: "0345-2489424",
  phone2: "03180390007",
  email: "abdulrehmanau23@gmail.com",
  whatsapp: "923452489424",
};

export const electricServices = [
  { icon: "🔌", title: "Home Appliance Repairs" },
  { icon: "🔧", title: "Household Electrical Maintenance" },
  { icon: "🔋", title: "Battery & Inverter Setup" },
  { icon: "☀️", title: "Solar Power System Installation" },
];

export const techServices = [
  { icon: "🛒", title: "Ecommerce Website Development" },
  { icon: "💼", title: "Professional Portfolios" },
  { icon: "🤖", title: "AI Chatbot Integration" },
  { icon: "📝", title: "Blog Website Design" },
  { icon: "🏢", title: "Company Portfolios" },
];

export type Project = {
  title: string;
  tags: string[];
  type: "tech" | "electric";
  status?: "coming-soon" | "live";
};

export const projects: Project[] = [
  { title: "E-Commerce Store", tags: ["Next.js", "Tailwind"], type: "tech", status: "coming-soon" },
  { title: "Solar System Install", tags: ["Solar", "Installation"], type: "electric", status: "coming-soon" },
  { title: "AI Chatbot", tags: ["AI", "React"], type: "tech", status: "coming-soon" },
  { title: "Business Portfolio", tags: ["Next.js", "Design"], type: "tech", status: "coming-soon" },
  { title: "Inverter Setup", tags: ["Battery", "Inverter"], type: "electric", status: "coming-soon" },
  { title: "Blog Website", tags: ["CMS", "Next.js"], type: "tech", status: "coming-soon" },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];
