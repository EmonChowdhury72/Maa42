export type Question = {
  question: string;
  answer: string;
  href: string;
  label: string;
};
export const faq: { id: string; topic: string; items: Question[] }[] = [
  {
    id: "company",
    topic: "About Maa42",
    items: [
      {
        question: "What is Maa42?",
        answer:
          "Maa42 is an emerging maternal health technology company founded in Dhaka, Bangladesh, in 2025. We’re developing tools for everyday questions, recovery tracking and support during pregnancy and after birth.",
        href: "/about",
        label: "Our story",
      },
      {
        question: "Does Maa42 provide healthcare?",
        answer:
          "Maa42 provides information and digital tools. It cannot examine you, diagnose a condition or provide treatment. A qualified healthcare professional can help you make decisions about your care.",
        href: "/medical-disclaimer",
        label: "Medical disclaimer",
      },
    ],
  },
  {
    id: "product",
    topic: "Product availability",
    items: [
      {
        question: "Which tools are available?",
        answer:
          "The beta includes Sophia AI for general questions, the Recovery Tracker and Care Circle. Features may change, and some daily entries are temporary.",
        href: "/product",
        label: "Product overview",
      },
      {
        question: "Does Care Circle automatically share my information?",
        answer:
          "Saving a contact does not automatically send them your information. Review any summary and its recipient before sharing. Copies may remain with the recipient.",
        href: "/product/care-circle",
        label: "Sharing and Care Circle",
      },
    ],
  },
  {
    id: "beta",
    topic: "Using the beta",
    items: [
      {
        question: "Can I open the maternal app from this site?",
        answer:
          "No. The maternal beta is a separate service. You can read about the tools and their limits here. Access from this site is paused while the prototype privacy concern remains open.",
        href: "/product",
        label: "Explore the tools",
      },
      {
        question: "Can I rely on the tracker as my medical record?",
        answer:
          "No. Some controls are temporary, and the tracker does not provide a complete medical record or a validated recovery score.",
        href: "/product/recovery-tracker",
        label: "What the tracker does",
      },
    ],
  },
  {
    id: "professionals",
    topic: "Professional registration",
    items: [
      {
        question: "How can doctors and medical students contribute?",
        answer:
          "The proposed network has separate pathways for doctors and medical students. Applications are closed. Do not send credentials or patient information by email.",
        href: "/professionals/join",
        label: "Compare the pathways",
      },
      {
        question: "Can medical students give advice through Maa42?",
        answer:
          "No. Students cannot diagnose, prescribe, provide independent clinical advice or access patient records. Proposed educational work requires supervision.",
        href: "/professionals/students",
        label: "Student responsibilities",
      },
    ],
  },
  {
    id: "research",
    topic: "Research collaborations",
    items: [
      {
        question: "Can institutions suggest research questions?",
        answer:
          "Yes. The research page outlines topics for discussion. Email only a nonconfidential question. Do not send participant information or datasets.",
        href: "/research/collaborations",
        label: "Explore collaborations",
      },
      {
        question: "Where can I find published research?",
        answer:
          "The publications library lists work with a verified Maa42 contribution. Proposed research topics and corporate insights are separate from research findings.",
        href: "/research/publications",
        label: "Publication library",
      },
    ],
  },
  {
    id: "safety",
    topic: "Privacy and safety",
    items: [
      {
        question: "Can Sophia AI be wrong?",
        answer:
          "Yes. AI can miss important details or sound certain when it is wrong. It cannot contact emergency services or alert a doctor. If you or your baby may be in danger, call your local emergency number or go to the nearest hospital now.",
        href: "/safety",
        label: "Safety and responsible AI",
      },
      {
        question: "What should I keep private?",
        answer:
          "Leave identifying details out of AI questions. Questions and summary requests may go to an AI provider. Other users may be able to see MaterniBot entries. Do not enter personal or health information there.",
        href: "/privacy",
        label: "Read the draft privacy information",
      },
    ],
  },
  {
    id: "contact",
    topic: "General inquiries",
    items: [
      {
        question: "Can I send an inquiry here?",
        answer:
          "Choose a topic on the contact page to open your email app. Review the draft before sending it. Keep health, financial and credential information private.",
        href: "/contact",
        label: "View inquiry options",
      },
      {
        question: "Where can I find accessibility information?",
        answer:
          "Our accessibility page explains keyboard navigation, reduced motion, test coverage and the limits of our checks.",
        href: "/accessibility",
        label: "Accessibility information",
      },
    ],
  },
];
