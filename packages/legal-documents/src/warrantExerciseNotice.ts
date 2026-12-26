import type { AgreementNode } from "./agreementReferences";

type ExerciseField =
  | { kind: "company" | "unchecked" }
  | { kind: "future"; label: string };

const future = (
  length: number,
  label: string,
): AgreementNode<ExerciseField> => ({
  registered: "_".repeat(length),
  reference: { kind: "future", label },
});

// The holder completes this notice on exercise. The purchase signatures precede that election.
export const warrantExerciseNotice: AgreementNode<ExerciseField>[][] = [
  ["EXHIBIT A TO TOKEN WARRANT"],
  ["FORM OF EXERCISE NOTICE"],
  ["(To be completed and signed only upon each exercise of the Warrant)"],
  [
    "To: ",
    { registered: "_".repeat(14), reference: { kind: "company" } },
    " (the “Company”)",
  ],
  [
    "We refer to that certain Warrant to Purchase Tokens of the Company issued on ",
    future(8, "Warrant issue date"),
    " (the “Warrant”). All terms used but not defined herein have the meanings given to them in the Warrant.",
  ],
  ["Select one of the following two alternatives:"],
  [
    { registered: "\uf06f", reference: { kind: "unchecked" } },
    "Cash Exercise. On the terms and conditions set forth in the Warrant, the undersigned Holder hereby elects to purchase its Portion of the Tokens (the “Warrant Tokens”), pursuant to the terms of the attached Warrant, and tenders herewith payment of the Warrant Exercise Price in full.",
  ],
  [
    { registered: "\uf06f", reference: { kind: "unchecked" } },
    "Net Exercise Election. On the terms and conditions set forth in the Warrant, the undersigned Holder elects to convert the Warrant into Tokens by net exercise election pursuant to Section 2.5 of the Warrant.",
  ],
  [
    "In exercising the Warrant, the undersigned Holder hereby confirms and acknowledges that the representations and warranties set forth in the Token Warrant as they apply to the undersigned Holder are true and complete in all material respects as of the date on which Holder exercises the Warrant. Please (i) issue and deliver the Warrant Tokens to Holder at the network address set forth below and (ii) deliver to Holder, at Holder’s address as set forth below, evidence that the Warrant Tokens have been registered in Holder’s name and allocated to Holder using the network address set forth below.",
  ],
  [future(30, "Holder’s street address")],
  ["(Address)"],
  [future(31, "City, state and ZIP code")],
  ["(City, State, Zip Code)"],
  [future(32, "Holder’s federal tax identification number")],
  ["(Federal Tax Identification Number)"],
  [future(32, "Holder’s network address")],
  ["(Network Address)"],
  [
    "WHEREFORE, the undersigned Holder has executed and delivered the Warrant and this Exercise Notice as of the date set forth below.",
  ],
  ["HOLDER:"],
  ["IF AN INDIVIDUAL:"],
  ["By: ", future(24, "Holder’s signature")],
  ["(duly authorized signature)"],
  ["Name: ", future(24, "Holder’s name")],
  ["(please print or type full name)"],
  ["Date: ", future(28, "Exercise date")],
  ["IF AN ENTITY:"],
  [future(32, "Entity name")],
  ["(please print or type complete name of entity)"],
  ["By: ", future(29, "Authorized signer’s signature")],
  ["(duly authorized signature)"],
  ["Name: ", future(28, "Authorized signer’s name")],
  ["(please print or type full name)"],
  ["Title: ", future(28, "Authorized signer’s title")],
  ["(please print or type full title)"],
  ["Date: ", future(28, "Exercise date")],
];

export function readWarrantExerciseNotice(company: string) {
  return warrantExerciseNotice.map((paragraph) => ({
    heading:
      paragraph.length === 1 &&
      typeof paragraph[0] === "string" &&
      [
        "EXHIBIT A TO TOKEN WARRANT",
        "FORM OF EXERCISE NOTICE",
        "HOLDER:",
        "IF AN INDIVIDUAL:",
        "IF AN ENTITY:",
      ].includes(paragraph[0]),
    content: paragraph.map((node) => {
      if (typeof node === "string") return node;
      if (node.reference.kind === "future")
        return {
          text: "[" + node.reference.label + "]",
          future: true as const,
        };
      return node.reference.kind === "company" ? company : "☐ ";
    }),
  }));
}
