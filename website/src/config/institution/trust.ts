import { trust } from "../navigation";
type Chapter = {
  id: string;
  title: string;
  paragraphs: string[];
  link?: [string, string];
};
type Notice = {
  label: string;
  description: string;
  intro: string;
  sections: Chapter[];
};
const emergency =
  "Maa42 does not provide emergency services. If you think you or your baby are in danger, call your local emergency number or go to the nearest hospital now. The app cannot send help or alert your doctor.";
const prototype =
  "Other app users may be able to see MaterniBot entries. The prototype’s privacy review remains unresolved. Do not enter personal or health information there. Its readings are not medical-grade and must not guide care decisions.";
const oversight =
  "Information on this website and in the beta cannot replace advice, diagnosis, examination or treatment from a qualified healthcare professional.";
const ai =
  "AI replies can be incomplete or wrong. The beta’s urgent-word check covers some English phrases and can miss important details. An answer or the absence of a warning cannot tell you that you are safe.";
const notices: Record<string, Notice> = {
  "/privacy": {
    label: "Draft · Legal review pending",
    description:
      "How Maa42’s website and separate maternal beta handle information, including known limitations and unresolved privacy concerns.",
    intro:
      "This draft describes the website and the separate maternal beta. Review the prototype privacy warning before sharing any information.",
    sections: [
      {
        id: "data",
        title: "Prototype privacy warning",
        paragraphs: [prototype],
      },
      {
        id: "website",
        title: "Website and email",
        paragraphs: [
          "This website does not accept forms, applications or files. The hosting service receives ordinary web requests that may include network and device information. We use no advertising trackers or session recordings.",
          "Contact links open your email app. If you send a message, your email provider and Google’s Gmail service process your address and the contents. The inbox is shared across inquiry topics. Do not send symptoms, medical records, patient identifiers, credentials or sensitive attachments.",
        ],
      },
      {
        id: "applications",
        title: "Professional applications",
        paragraphs: [
          "Applications are closed. This website has no applicant or staff sign-in and cannot receive professional credentials.",
          "Professional registration and research involvement grant no access to the maternal app or patient data.",
        ],
        link: ["Professional Network", "/professionals"],
      },
      {
        id: "app",
        title: "Maternal beta and sharing",
        paragraphs: [
          "The beta has its own sign-in. The app’s draft describes Firebase for authentication and storage of account details, stage, tracking entries, contacts and messages. Signed-in members may find a name and Maa42 ID. A notification may include a message preview, even after message deletion.",
          "Adding a care contact does not automatically send them your records. Check the recipient and content before sharing. Copies can remain outside the app. Third-party avatar, font or image services may receive network details.",
          "The beta can keep you signed in through browser storage. Sign out on a shared device. The website does not sign you into the maternal app.",
        ],
      },
      {
        id: "ai",
        title: "AI processing",
        paragraphs: [
          "Sophia questions can be sent with a name and stage to an AI provider identified in the app’s draft as Groq. A summary request can include the latest vitals entry and stage. Avoid identifying details. The provider’s retention and training terms still need confirmation.",
        ],
      },
      {
        id: "retention",
        title: "Retention and deletion",
        paragraphs: [
          "The current draft describes no automatic account deletion or self-service account deletion button. Saved vitals may not be editable or removable in the beta. If available, use the app’s request for data deletion option. The corporate website cannot delete maternal app records.",
          "The responsible legal entity, privacy contact, applicable rights, age and consent rules, processors, international transfers, retention periods, verification and deletion procedures require confirmation. No response deadline is promised.",
        ],
      },
    ],
  },
  "/terms": {
    label: "Draft · Legal review pending",
    description:
      "Draft terms overview for the Maa42 website and maternal beta, including availability, acceptable use and limits of AI.",
    intro:
      "This is a draft for review. It does not establish final service terms or ask you to accept an agreement.",
    sections: [
      {
        id: "beta",
        title: "Beta availability",
        paragraphs: [
          "Features may change, become unavailable or stop working. Some tracker controls do not save a permanent record. A visit to this website does not create a maternal app account.",
        ],
      },
      {
        id: "limits",
        title: "Health and AI limits",
        paragraphs: [oversight, ai, emergency],
        link: ["Read the medical disclaimer", "/medical-disclaimer"],
      },
      {
        id: "conduct",
        title: "Accounts and respectful use",
        paragraphs: [
          "Protect your password. Do not impersonate others, harass people, send spam, share private information without permission or try to access someone else’s records. The beta’s draft describes blocking controls and limited reporting options.",
          "Keep confidential records, credentials and financial information out of public messages. Do not email sensitive information or attach records.",
        ],
      },
      {
        id: "review",
        title: "Items still under review",
        paragraphs: [
          "Counsel needs to confirm the service provider, eligible ages, parental consent, content rights, intellectual property, account closure, applicable law, liability, dispute handling, notices of changes and contact arrangements.",
        ],
        link: ["Draft privacy information", "/privacy"],
      },
    ],
  },
  "/medical-disclaimer": {
    label: "Draft · Clinical and legal review pending",
    description:
      "Important limits of Maa42’s information, beta features, AI summaries and prototype readings. Maa42 does not provide emergency services.",
    intro: oversight,
    sections: [
      { id: "emergencies", title: "Emergencies", paragraphs: [emergency] },
      {
        id: "guidance",
        title: "General information",
        paragraphs: [
          "Maa42 does not diagnose or treat any condition. Seek qualified medical advice for concerns about pregnancy or recovery. Do not delay care because of anything on this website or in the app.",
          "Warning-sign information in the beta may be incomplete and awaits clinical review. Relaxation exercises cannot assess your health.",
        ],
      },
      {
        id: "summaries",
        title: "AI replies and summaries",
        paragraphs: [
          ai,
          "An AI summary is a draft based on information provided. Check it against the source before using it in a conversation or sharing it.",
        ],
      },
      {
        id: "prototype",
        title: "Prototype limitations",
        paragraphs: [prototype],
        link: ["Safety and responsible AI", "/safety"],
      },
    ],
  },
  "/safety": {
    label: "Clinical review pending",
    description:
      "Understand app limitations, emergency support boundaries, AI uncertainty, prototype privacy risks and safety reporting.",
    intro:
      "The beta can help organize information and questions. It cannot examine you, assess an emergency or contact a clinician for you.",
    sections: [
      {
        id: "seek-care",
        title: "When to seek urgent help",
        paragraphs: [
          emergency,
          "Do not wait for a reply from Maa42. General information cannot cover every concern. Speak to a qualified professional about your own situation.",
        ],
      },
      {
        id: "ai",
        title: "Responsible AI",
        paragraphs: [
          ai,
          "A summary may leave out information. Review it against your own notes. A risk label is not a diagnosis. Responsible evaluation requires human review, including checks for missed risks and false reassurance.",
        ],
        link: ["Proposed evaluation methods", "/research/methodology"],
      },
      {
        id: "data",
        title: "Data and privacy",
        paragraphs: [
          prototype,
          "AI requests may include your question, name and stage, or a recent tracking entry and stage. Keep identifying details out of questions. Review what you share and who will receive it.",
        ],
        link: ["Privacy information", "/privacy"],
      },
      {
        id: "report",
        title: "Reporting a concern",
        paragraphs: [
          "For a non-urgent product concern, describe only the feature and what went wrong. Do not email identifying details or health information. Email cannot provide emergency help or guarantee a response time.",
        ],
        link: ["Contact Maa42", "/contact#general"],
      },
    ],
  },
  "/accessibility": {
    label: "Website information",
    description:
      "Keyboard navigation, motion preferences, current accessibility checks and remaining review work for the Maa42 website.",
    intro:
      "We aim to make Maa42 usable with a keyboard, on small screens and with reduced motion. Accessibility work is ongoing.",
    sections: [
      {
        id: "keyboard",
        title: "Keyboard navigation",
        paragraphs: [
          "Use Tab to reach the skip link, then Enter to move to the main content. Use Enter or Space on a menu heading to expand it. Escape closes the main navigation panel or dropdown. Use Shift and Tab together to move back.",
        ],
      },
      {
        id: "display",
        title: "Reading and motion",
        paragraphs: [
          "You can enlarge text with browser zoom. The website respects your device’s reduced-motion preference. Links and controls have visible focus indicators. The current website is in English and uses a light theme.",
        ],
      },
      {
        id: "coverage",
        title: "What we check",
        paragraphs: [
          "We test layouts, keyboard interactions and color contrast, and use automated checks against selected WCAG criteria. These checks do not establish full conformance. Additional testing with assistive technology and disabled users is needed. The maternal beta is separate.",
        ],
      },
      {
        id: "feedback",
        title: "Accessibility feedback",
        paragraphs: [
          "When describing a barrier, include the page and the task you were trying to complete. Omit any personal or health information.",
        ],
        link: ["General inquiries", "/contact#general"],
      },
    ],
  },
};
export const trustPages = trust.map(({ href, label }) => ({
  href,
  title: label,
  ...notices[href],
}));
