export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  details: string[];
}

export const practiceAreasData: PracticeArea[] = [
  {
    id: "1",
    title: "Arbitration & Litigation",
    description:
      "Our team has extensive experience in handling complex domestic and international arbitrations, as well as corporate and commercial litigation.",
    details: [
      "Representing clients before various courts, tribunals, and arbitral forums.",
      "Expertise in handling disputes related to contracts, shareholder agreements, and construction projects.",
      "Advising on pre-litigation strategy and risk assessment.",
    ],
  },
  {
    id: "2",
    title: "Anti-Corruption & Compliance",
    description:
      "We assist clients in navigating the complex landscape of anti-corruption laws and ensuring compliance with regulatory requirements.",
    details: [
      "Conducting internal investigations and risk assessments.",
      "Developing and implementing compliance programs and policies.",
      "Representing clients in proceedings before regulatory authorities.",
    ],
  },
  {
    id: "3",
    title: "Banking & Finance",
    description:
      "Our Banking & Finance practice offers comprehensive legal services to banks, financial institutions, and corporate borrowers.",
    details: [
      "Advising on acquisition finance, project finance, and structured finance.",
      "Handling regulatory and compliance matters for financial institutions.",
      "Assisting with debt restructuring and insolvency proceedings.",
    ],
  },
  {
    id: "4",
    title: "Capital Markets",
    description:
      "We have a leading Capital Markets practice, advising on a wide range of equity and debt offerings.",
    details: [
      "Assisting with initial public offerings (IPOs), follow-on offerings, and rights issues.",
      "Advising on private placements and qualified institutional placements (QIPs).",
      "Handling regulatory filings and compliance with SEBI and stock exchanges.",
    ],
  },
  {
    id: "5",
    title: "Corporate and M&A",
    description:
      "Our Corporate and M&A team provides strategic advice on a full spectrum of corporate transactions.",
    details: [
      "Handling mergers, acquisitions, joint ventures, and corporate restructurings.",
      "Advising on corporate governance and compliance.",
      "Conducting legal due diligence.",
    ],
  },
];
