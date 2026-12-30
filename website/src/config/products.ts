import { groups } from "./navigation";

export const modules = groups.find((group) => group.id === "product")!.links;
export const [overview, sophia, tracker, circle, bot] = modules;
export const tools = [
  {
    ...sophia,
    benefit:
      "Ask a question in your own words and get an AI explanation that takes your stage into account.",
  },
  {
    ...tracker,
    benefit:
      "Follow the weeks of pregnancy or the first 42 days after birth, and keep notes about your mood.",
  },
  {
    ...circle,
    benefit:
      "Organize your contacts and prepare a summary to share with someone you choose.",
  },
];
export const questions = [
  {
    label: "Next visit",
    question: "What can I bring to my next appointment?",
    answer:
      "You could bring your questions and a note about what has changed since your last visit. Put the most important question first.",
  },
  {
    label: "Family support",
    question: "How can I ask my family for help after birth?",
    answer:
      "Try asking for one specific thing. For example, “Could you bring dinner on Tuesday so I have time to rest?”",
  },
  {
    label: "Daily notes",
    question: "How can I keep track of questions as they come up?",
    answer:
      "Write down the question when you think of it. You could keep a short list to take to your next appointment.",
  },
];
export const days = [1, 9, 21, 42];
export const faq = {
  sophia: [
    [
      "Is Sophia a healthcare professional?",
      "No. Sophia is an AI companion for general information. It can make mistakes and cannot examine you, diagnose a condition or prescribe treatment.",
    ],
    [
      "What goes into a reply?",
      "The beta sends your question with profile details including your name and stage. An AI service may process the request. Avoid adding identifying information or medical records.",
    ],
    [
      "Will Sophia contact someone for me?",
      "No. Contact your own healthcare professional directly. Never wait for a chat reply if you need urgent help.",
    ],
  ],
  tracker: [
    [
      "Which check-ins are saved?",
      "The beta has a save action for mood and symptom notes. The daily sliders and hydration count are temporary. Don’t rely on them as a record for a visit.",
    ],
    [
      "What does the circle measure?",
      "It shows calendar time. It cannot measure your health, predict complications or tell you how quickly you should heal.",
    ],
    [
      "What happens after day 42?",
      "The calendar covers the first six weeks. Recovery can take longer. Keep your follow-up appointments and ask your healthcare professional about any concerns.",
    ],
  ],
  circle: [
    [
      "Does saving a contact share my information?",
      "Adding a contact puts them on your list. It does not give them a shared view of your account. To share a summary, you choose how and where to send the downloaded copy.",
    ],
    [
      "Can I take a PDF back after sharing it?",
      "Do not assume you can revoke an exported file. A recipient may keep or forward a copy. Check the contents and the recipient before sending anything.",
    ],
    [
      "Does Care Circle send alerts or book care?",
      "Do not rely on automatic alerts, appointment updates or calls. Contact the people you need directly. Saving your doctor’s details does not arrange a consultation.",
    ],
  ],
};
export const steps = {
  sophia: [
    [
      "Ask a focused question",
      "Try a practical question about pregnancy, recovery or preparing for a visit. Leave out personal identifiers.",
    ],
    [
      "Read the answer in context",
      "Sophia uses your pregnancy week or postpartum day. Some replies may be prepared in advance. AI can misunderstand a question or miss a warning sign.",
    ],
    [
      "Check with your clinician",
      "Use the reply to prepare for a conversation. Make medical decisions with a qualified professional.",
    ],
  ],
  tracker: [
    [
      "See where you are",
      "The pregnancy view counts weeks. After birth, the tracker shows the day and how many days remain in the 42-day window.",
    ],
    [
      "Pause for a check-in",
      "Use the daily sliders for a moment’s reflection on energy and postpartum bleeding. Those selections aren’t saved.",
    ],
    [
      "Write down what matters",
      "Save a separate mood check-in with a note about how you feel. Use your own words to describe changes at your next visit.",
    ],
  ],
  circle: [
    [
      "Build your list",
      "Add a partner, relative, friend or your own doctor. Ask permission before saving another person’s contact details.",
    ],
    [
      "Request a draft",
      "If you request a summary, your latest logged information and stage may go to an AI service. Check the draft carefully for mistakes or missing details.",
    ],
    [
      "Decide what to send",
      "Preview and download a PDF if you want a copy. Review it before sending it yourself. Share only what you’re comfortable disclosing.",
    ],
  ],
};
