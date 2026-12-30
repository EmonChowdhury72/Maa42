import { pathOf } from "./path";
import {
  Layers,
  Sparkles,
  CalendarDays,
  Users,
  Bot,
  Network,
  Stethoscope,
  GraduationCap,
  UserRoundPlus,
  Microscope,
  FlaskConical,
  ClipboardList,
  BookOpen,
  Handshake,
  BuildingComplex,
  Contact,
  HeartHandshake,
  BriefcaseBusiness,
  Library,
  Newspaper,
  CircleQuestionMark,
} from "@lucide/astro";

// Only the label strings depend on locale. Paths and section IDs are stable.
type Link = { label: string; href: string };
type Item = Link & {
  icon: typeof Layers;
  footer?: string | false;
  title?: string;
};
export type Group = {
  id: string;
  label: string;
  footer?: string;
  links: Item[];
};
export const home = { label: "Maa42 home", href: "/" };
export const contact = { label: "Get in Touch", href: "/contact" };
export const app = { label: "Our tools", href: "/product" };
export const network = {
  label: "Professional Network Overview",
  href: "/professionals",
  icon: Network,
  footer: false,
} as const;
export const groups: Group[] = [
  {
    id: "product",
    label: "Product",
    links: [
      {
        label: "Overview",
        href: "/product",
        icon: Layers,
        footer: "Product Overview",
        title: "Product Overview",
      },
      { label: "Sophia AI", href: "/product/sophia", icon: Sparkles },
      {
        label: "Recovery Tracker",
        href: "/product/recovery-tracker",
        icon: CalendarDays,
      },
      { label: "Care Circle", href: "/product/care-circle", icon: Users },
      { label: "MaterniBot", href: "/product/maternibot", icon: Bot },
    ],
  },
  {
    id: "professionals",
    label: "For Professionals",
    footer: "Professionals",
    links: [
      network,
      {
        label: "For Doctors",
        href: "/professionals/doctors",
        icon: Stethoscope,
      },
      {
        label: "For Medical Students",
        href: "/professionals/students",
        icon: GraduationCap,
      },
      {
        label: "Participation",
        href: "/professionals/join",
        icon: UserRoundPlus,
      },
    ],
  },
  {
    id: "research",
    label: "Science & Research",
    links: [
      {
        label: "Research Overview",
        href: "/research",
        icon: Microscope,
        footer: false,
      },
      {
        label: "Clinical Research Unit",
        href: "/research/clinical-research-unit",
        icon: FlaskConical,
      },
      {
        label: "Methodology",
        href: "/research/methodology",
        icon: ClipboardList,
      },
      { label: "Publications", href: "/research/publications", icon: BookOpen },
      {
        label: "Research Collaborations",
        href: "/research/collaborations",
        icon: Handshake,
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    links: [
      {
        label: "About Maa42",
        href: "/about",
        icon: BuildingComplex,
        footer: "About",
      },
      { label: "Leadership", href: "/about/leadership", icon: Contact },
      {
        label: "Advisory Council",
        href: "/about/advisory-council",
        icon: HeartHandshake,
      },
      {
        label: "Careers & Internships",
        href: "/careers",
        icon: BriefcaseBusiness,
        footer: "Careers",
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    links: [
      {
        label: "Resources Overview",
        href: "/resources",
        icon: BookOpen,
        footer: false,
      },
      {
        label: "Maternal Health Library",
        href: "/resources/maternal-health",
        icon: Library,
      },
      { label: "Insights", href: "/resources/insights", icon: Newspaper },
      { label: "FAQs", href: "/faq", icon: CircleQuestionMark },
    ],
  },
];
export const trust: Link[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Medical Disclaimer", href: "/medical-disclaimer" },
  { label: "Safety & Responsible AI", href: "/safety" },
  { label: "Accessibility", href: "/accessibility" },
];
export const footerGroups = groups.map((group) => {
  const links = group.links.flatMap(
    ({ label, href, footer }): [string, string][] =>
      footer === false ? [] : [[footer || label, href]],
  );
  if (group.id === "resources") links.push(["Contact", contact.href]);
  return { title: group.footer || group.label, links };
});
export { pathOf } from "./path";
export const activeGroup = (path: string) =>
  groups.find((group) => group.links.some((l) => pathOf(l.href) === path))?.id;
