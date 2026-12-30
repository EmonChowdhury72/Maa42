import { groups, network, contact, trust } from "./navigation";
import {
  BrainCircuit,
  HeartHandshake,
  Microscope,
  CalendarDays,
  NotebookPen,
  MessagesSquare,
} from "@lucide/astro";

export const hero = {
  title: "Maternal health through pregnancy and postpartum",
  intro:
    "At Maa42, we’re bringing technology, human expertise and research together to support mothers through pregnancy and postpartum recovery.",
  explore: { label: "Explore Maa42", href: "#explore" },
  professionals: { label: "For Healthcare Professionals", href: network.href },
};
export const gap = {
  label: "The care gap",
  heading: "Motherhood happens between visits.",
  paragraphs: [
    "A question comes up after the appointment. A change in recovery feels hard to describe. A family member wants to help but doesn’t know where to start.",
    "In those moments, it helps to have reliable information, a way to remember what changed and a plan for the next conversation with a doctor.",
  ],
  photo: "pregnancy",
  alt: "A mother resting her hand on her belly in the afternoon sun. AI-generated illustration.",
} as const;
export const pillars = [
  {
    icon: BrainCircuit,
    title: "Intelligent Technology",
    text: "Our beta uses AI to explain common questions in the context of a pregnancy week or a day after birth.",
  },
  {
    icon: HeartHandshake,
    title: "Human Expertise",
    text: "We’re developing a network where doctors and supervised medical students could help shape maternal health education.",
  },
  {
    icon: Microscope,
    title: "Scientific Research",
    text: "We plan to work with researchers to test how clearly our tools explain information and where they need to improve.",
  },
];
const productLinks = groups.find((group) => group.id === "product")!.links;
const stories = [
  {
    id: "sophia",
    text: "Ask a question about pregnancy or recovery. Sophia uses your stage to give a plain-language answer. AI can make mistakes, so check medical decisions with your doctor.",
  },
  {
    id: "recovery-tracker",
    text: "Keep a record of how you feel over the first 42 days after birth. A daily check-in can help you remember changes to discuss at your next visit.",
  },
  {
    id: "care-circle",
    text: "Keep contact details for family, friends and your own doctor together. Prepare a visit summary and choose what to share. Contacts are not notified automatically.",
  },
] as const;
export const products = stories.map((story) => ({
  ...story,
  ...productLinks.find((link) => link.href.endsWith("/" + story.id))!,
}));
export const prototypeWarning =
  "MaterniBot is a prototype under privacy review. Other users may see entries. Do not enter personal or health information there.";
export const steps = [
  {
    icon: CalendarDays,
    title: "Choose your stage",
    text: "Start with your due date or how many days it’s been since birth.",
  },
  {
    icon: NotebookPen,
    title: "Check in with yourself",
    text: "Ask Sophia a general question or use the tracker to record how you feel.",
  },
  {
    icon: MessagesSquare,
    title: "Prepare for your visit",
    text: "Review your summary for accuracy. Decide what to show your doctor or the people helping you.",
  },
];
export const professionals = {
  label: "For professionals",
  heading: "Bring your expertise to maternal health.",
  paragraphs: [
    "We’re developing a professional network for doctors and medical students interested in education, content review and research. Students would contribute under supervision.",
    "Applications are not open yet. Maa42 does not offer clinical consultations.",
  ],
  photo: "discussion",
  alt: "Two people discussing a project at a table. AI-generated illustration of a fictional conversation.",
  cta: { href: network.href, label: "Explore the Professional Network" },
} as const;
export const research = {
  href: groups.find((group) => group.id === "research")!.links[0].href,
  intro:
    "Our proposed Clinical Research Unit would bring clinicians, AI researchers and designers together to compare product guidance with published evidence. We’re seeking collaborators to explore two questions.",
  questions: [
    "Can mothers tell when an AI answer may be unreliable?",
    "What makes a recovery summary useful during a visit?",
  ],
};
export const safety = {
  href: trust.find((item) => item.href === "/safety")!.href,
  points: [
    [
      "AI has limits",
      "Maa42 offers information. It cannot diagnose, prescribe or replace a qualified healthcare professional. AI can miss warning signs.",
    ],
    [
      "Share with care",
      "Sophia questions and summary requests go to an AI provider. Leave out identifying details. Our goals include collecting less data and giving people more control over deletion.",
    ],
    [
      "In an emergency",
      "Maa42 cannot provide emergency help or alert your care circle. Call your local emergency number or go to the nearest hospital immediately.",
    ],
  ],
};
export const partnerships = {
  href: contact.href + "#partnerships",
  label: "Partner with Maa42",
  text: "We welcome conversations with healthcare organizations, NGOs, universities and researchers, as well as investors and strategic partners interested in maternal health.",
};
