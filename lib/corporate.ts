import {
  AppWindow,
  PanelsTopLeft,
  Workflow,
  MessagesSquare,
  GraduationCap,
  Megaphone,
} from "lucide-react";

export const offers = [
  {
    title: "AI agents & integration",
    text: "Give customers an assistant that answers questions from your approved content and hands complex requests to staff.",
    price: "Free 20-minute consultation",
    path: "ai-software-systems",
    icon: MessagesSquare,
  },
  {
    title: "Business process automation",
    text: "Route new leads to the right person, schedule follow-ups and prepare reports from the tools your team already uses.",
    price: "Quoted by workflow",
    path: "ai-agents-automation",
    icon: Workflow,
  },
  {
    title: "Website development",
    text: "A complete website with a year of hosting, an eligible domain and a month of complimentary updates.",
    price: "From UGX 230,000",
    path: "web-development",
    icon: PanelsTopLeft,
  },
  {
    title: "Application development",
    text: "Replace scattered spreadsheets with a web app for bookings, reporting or stock control. Integrations are quoted separately.",
    price: "From UGX 800,000",
    path: "custom-software",
    icon: AppWindow,
  },
  {
    title: "AI education & training",
    text: "Hands-on learning for individuals, school groups and professional teams through Nile AI Academy.",
    price: "Individual programmes UGX 200,000–500,000",
    path: "ai-consulting-training",
    icon: GraduationCap,
  },
  {
    title: "Digital marketing & content",
    text: "Plan campaigns and commission promotional graphics or short-form content for your business.",
    price: "Quoted by deliverable",
    path: "digital-marketing",
    icon: Megaphone,
  },
];

export const productScreens: Record<string, string> = {
  nilestock: "nilestock",
  gulako: "gulako",
  applypilot: "applypilot",
  "zabuni-ai": "zabuni",
  nileflow: "nileflow",
};
