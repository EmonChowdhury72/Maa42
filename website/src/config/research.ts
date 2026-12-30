// Public, English-language plans. No private contacts, drafts or participant records.
export const areas = [
  "Maternal and Postpartum Health",
  "Artificial Intelligence in Healthcare",
  "Maternal Mental Wellbeing",
  "Health Economics and Healthcare Accessibility",
  "Clinical Safety and Product Evaluation",
  "Digital Health and Connected Technologies",
] as const;

export type Entry = { title: string; text: string };
export const priorities: {
  title: (typeof areas)[number];
  question: string;
  approach: string;
}[] = [
  {
    title: areas[0],
    question: "What makes a recovery summary useful during a visit?",
    approach:
      "Compare two fictional summaries. Ask which details would help a mother explain what changed between appointments.",
  },
  {
    title: areas[1],
    question: "Can mothers tell when an AI answer may be unreliable?",
    approach:
      "Compare ways of explaining uncertainty. Look for wording that makes an uncertain answer sound like a diagnosis.",
  },
  {
    title: areas[2],
    question: "Which words make it easier to ask for emotional support?",
    approach:
      "Review the language used in public postpartum resources and identify phrases that could make a reader feel judged.",
  },
  {
    title: areas[3],
    question: "What does it cost a family to attend a follow-up visit?",
    approach:
      "Consider travel, childcare, time away from work and mobile data alongside the price of the appointment.",
  },
  {
    title: areas[4],
    question: "When could a reassuring message delay care?",
    approach:
      "Ask qualified reviewers to examine fictional examples for missed warnings and unclear instructions about seeking help.",
  },
  {
    title: areas[5],
    question: "What happens when two people share one phone?",
    approach:
      "Test how previews, notifications and interrupted connections affect privacy on a shared device using fictional accounts.",
  },
];

export const methods: Entry[] = [
  {
    title: "Review the evidence",
    text: "Write down the question, sources, search terms and criteria for including studies. Compare study quality and record disagreements, gaps and relevance to families in Bangladesh.",
  },
  {
    title: "Plan clinical and ethical review",
    text: "Ask qualified clinicians to review potential harms. Before involving people, identify the responsible institution and obtain any required ethics approvals and informed consent. Define when to pause the work.",
  },
  {
    title: "Minimize and protect data",
    text: "Start with public sources and fictional examples. Justify each additional field, define who may see it and set deletion dates before collection. Review the risk that a combination of details could identify someone.",
  },
  {
    title: "Combine quantitative and qualitative methods",
    text: "Choose measures and comparisons before analysis. A task completion rate could show where people struggle. Interviews could help explain why. Report who was missing from the sample and how that affects interpretation.",
  },
  {
    title: "Evaluate AI with human oversight",
    text: "Use a fixed set of fictional questions and record model versions. Have qualified reviewers check accuracy, missed risks, bias and false reassurance across different ways of asking the same question. Investigate serious errors before expanding use.",
  },
  {
    title: "Test usability and accessibility",
    text: "Check keyboard use, screen readers, contrast and low-bandwidth behavior. With appropriate review, ask mothers with different access needs to explain what a message means and what they would do next.",
  },
  {
    title: "Report enough to repeat the work",
    text: "Describe the protocol, changes, analysis and limitations, including findings that challenge expectations. Share reusable materials where permissions allow. Keep identifiable records private and publish corrections visibly.",
  },
];

export const responsibilities: Entry[] = [
  {
    title: "Set priorities",
    text: "Start with a question a mother might bring to an appointment. Review what is already known and decide whether a new study would be useful.",
  },
  {
    title: "Design evaluations",
    text: "Define what a useful outcome would look like, choose a comparison and ask which families a study might overlook.",
  },
  {
    title: "Review risks",
    text: "Identify where a product could mislead someone or expose private information. Refer clinical, privacy and ethics decisions to qualified reviewers.",
  },
  {
    title: "Explain findings",
    text: "Prepare a plain-language account alongside the technical report. State what the evidence supports and where uncertainty remains.",
  },
];

export const opportunities: Entry[] = [
  {
    title: "Maternal health research",
    text: "Universities, medical colleges and hospitals could compare the questions families bring to postpartum visits with the topics covered in published guidance.",
  },
  {
    title: "Health economics and access",
    text: "Public health organizations and health economists could design a study of travel costs, waiting time and barriers to follow-up care.",
  },
  {
    title: "Independent AI evaluation",
    text: "Research institutions and independent researchers could design tests for uncertainty, bias and missed warnings in fictional maternal health scenarios.",
  },
  {
    title: "Product development",
    text: "Healthcare technology companies and accessibility specialists could compare low-bandwidth prototypes on shared devices using synthetic accounts.",
  },
  {
    title: "Interdisciplinary projects",
    text: "Clinicians, social scientists and designers could work together on how family members interpret recovery information, including where the mother’s preferences should guide sharing.",
  },
];

export const reading = [
  {
    by: "WHO",
    label: "Ethics and governance of artificial intelligence for health",
    href: "https://www.who.int/publications/i/item/9789240029200",
  },
  {
    by: "W3C",
    label: "Web Content Accessibility Guidelines (WCAG) 2.2",
    href: "https://www.w3.org/TR/WCAG22/",
  },
  {
    by: "EQUATOR Network",
    label: "Search reporting guidelines",
    href: "https://equator-network.org/reporting-guidelines/",
  },
] as const;
