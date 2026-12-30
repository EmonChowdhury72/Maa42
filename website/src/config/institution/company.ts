// Historical facts checked against the official About page. Aspirations are stated separately.
export const company = {
  name: "Maa42",
  founded: 2025,
  city: "Dhaka",
  country: "Bangladesh",
  purpose:
    "Maa42 is an emerging maternal health technology company building tools to support mothers during pregnancy and after birth.",
  mission:
    "Help mothers put everyday questions into words, keep track of changes and prepare for conversations with a healthcare professional.",
  vision:
    "A future where every mother can find information she understands and choose how the people around her support her.",
  principles: [
    [
      "Start with the mother",
      "A recovery tool should fit around a mother’s day. We want her to choose what she records, what she shares and who is involved.",
    ],
    [
      "Make limits visible",
      "An AI answer can sound convincing and still be wrong. We explain what our tools can do and where a qualified professional needs to step in.",
    ],
    [
      "Test what matters",
      "We want to find out whether a summary is understandable and useful in a real conversation. Answering that question takes careful evaluation.",
    ],
  ],
} as const;

export const leadershipAreas = [
  [
    "Founding team",
    "Define the problem we are working on and keep mothers’ experiences central to the company’s direction.",
  ],
  [
    "Executive leadership",
    "Set priorities for the business, allocate resources and take responsibility for decisions that affect families.",
  ],
  [
    "Engineering and product",
    "Design and build accessible tools, protect sensitive information and make limitations clear in the interface.",
  ],
  [
    "Clinical and research",
    "Shape proposals for clinical review, research ethics and product evaluation. The Clinical Research Unit remains a proposal.",
  ],
] as const;
export const advisoryAreas = [
  [
    "Clinical medicine",
    "Where might a digital tool give a mother false reassurance?",
  ],
  [
    "Artificial intelligence and technology",
    "How should the product explain uncertainty and handle mistakes?",
  ],
  [
    "Scientific research",
    "Which questions need independent evaluation, and what evidence would answer them?",
  ],
  [
    "Business and entrepreneurship",
    "How can a growing company make responsible decisions about access and cost?",
  ],
  [
    "Public health",
    "Which families might be left out by the way a service is designed?",
  ],
] as const;
export const disciplines = [
  [
    "Technology and product",
    "Design, engineering and accessibility work could make a pregnancy or recovery tool easier to use on a shared phone or a slow connection.",
  ],
  [
    "Research and internships",
    "Potential projects include evidence reviews, research methods and product evaluation. Any research internship would have its own scope and supervisor.",
  ],
  [
    "Clinical and interdisciplinary work",
    "Clinical reviewers, writers and designers could work together to check how clearly a feature explains its limits. These activities confer no authority to provide care.",
  ],
] as const;
