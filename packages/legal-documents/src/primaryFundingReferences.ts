import { type AgreementNode, agreementNodes } from "./agreementReferences";
import { draftTerm } from "./draftFinancingFields";
import { negotiatedEdition } from "./negotiatedEdition";

// All 34 primary purchase papers share the first five paragraphs of §5.2.
// The final two funding references identify different registered fields by edition.
type FundingReference =
  | "recordedTerms"
  | "termDescriptions"
  | "purchase"
  | "conversion"
  | "secretType"
  | "law"
  | "procedures"
  | "resolution";
type RegisteredParagraph = readonly [
  string,
  readonly (readonly [number, string, FundingReference])[],
];

const common: RegisteredParagraph[] = [
  [
    "5.2 The “Registered Deal Data” means the specific data used to parameterize the Agreement Template and must include at least the following information:",
    [],
  ],
  [
    "(a) as the globalValues variable of the Registered Deal, a data structure setting forth the following data, which shall correspond to the data fields specified in the globalFields variable of the Agreement Template:",
    [
      [11, "globalValues variable", "recordedTerms"],
      [
        138,
        "data fields specified in the globalFields variable",
        "termDescriptions",
      ],
    ],
  ],
  [
    "(i) the amount of U.S. dollar equivalents (e.g., units of USDC or another stablecoin) being paid to purchase each Security;",
    [[109, "each Security", "purchase"]],
  ],
  [
    "(ii) the amount of U.S. dollars intended to serve as the valuation of the Company for determining conversion of the Security(ies);",
    [[98, "conversion of the Security(ies)", "conversion"]],
  ],
  [
    "(iii) optionally, a secret bytes32 variable set by the Company in order to restrict who may sign this Agreement as an Investor;",
    [[27, "bytes32 variable", "secretType"]],
  ],
];

function fundingSection(lawSource: string, resolutionSource: string) {
  const choices =
    "the string “bindingArbitration,” the string “courtResolution” or another string";
  const paragraphs: RegisteredParagraph[] = [
    ...common,
    [
      "(iv) the name of the jurisdiction whose law will govern this Agreement (the “Governing Jurisdiction”), " +
        lawSource +
        ";",
      [[103, lawSource, "law"]],
    ],
    [
      "(v) " +
        choices +
        " specifying an alternative dispute resolution, " +
        resolutionSource +
        ";",
      [
        [4, choices, "procedures"],
        [130, resolutionSource, "resolution"],
      ],
    ],
  ];
  return paragraphs.map(([text, annotations]) => ({
    funding: agreementNodes(
      text,
      annotations.map(([start, registered, reference]) => ({
        start,
        registered,
        reference,
      })),
    ),
  }));
}

export const primaryFundingSections = {
  standard: fundingSection(
    "as the value corresponding to the governingJurisdiction field",
    "as the value corresponding to the disputeResolution field",
  ),
  legacy: fundingSection(
    "as the governingLaw string variable",
    "as the disputeResolutionMethod string variable",
  ),
  negotiated: fundingSection(...negotiatedEdition.fundingSources),
};

export function readPrimaryFundingParagraph(
  nodes: AgreementNode<FundingReference>[],
  terms: {
    amount: string;
    valuation: string;
    law: string;
    resolution?: string;
    source: "draft" | "round approval" | "offer" | "signature request";
    roundApproval?: { minimum: string; maximum: string };
  },
) {
  type Part =
    | string
    | { future: true; text: string }
    | ReturnType<typeof draftTerm>;
  return nodes.flatMap((node): Part[] => {
    if (typeof node === "string") return [node];
    switch (node.reference) {
      case "recordedTerms":
        return ["recorded agreement terms"];
      case "termDescriptions":
        return ["terms specified in the registered description"];
      case "purchase":
        if (terms.roundApproval) {
          const { minimum, maximum } = terms.roundApproval;
          if (terms.source === "draft") {
            const range: Part[] = [];
            if (minimum)
              range.push(
                maximum ? ", between " : ", at least ",
                draftTerm("minimum", minimum),
              );
            if (maximum)
              range.push(
                minimum ? " and " : ", up to ",
                draftTerm("maximum", maximum),
              );
            return [
              node.registered + " (the Investor may commit ",
              { future: true, text: "[Investment amount]" },
              ...range,
              ")",
            ];
          }
          const range =
            minimum && maximum
              ? ", between " + minimum + " and " + maximum
              : minimum
                ? ", at least " + minimum
                : maximum
                  ? ", up to " + maximum
                  : "";
          return [
            node.registered + " (the Investor may commit ",
            { future: true, text: "[Investment amount]" },
            range + ")",
          ];
        }
        if (terms.source === "draft")
          return [
            node.registered +
              (terms.amount ? " (the total purchase amount is " : " ("),
            draftTerm(
              "purchaseAmount",
              terms.amount || { future: true, text: "[Investment amount]" },
            ),
            ")",
          ];
        return [
          node.registered +
            (terms.amount
              ? " (the total purchase amount is " + terms.amount + ")"
              : " (the " + terms.source + " specifies no purchase amount)"),
        ];
      case "conversion":
        if (terms.source === "draft")
          return [
            node.registered + " (",
            draftTerm(
              "valuation",
              terms.valuation || { future: true, text: "[Valuation cap]" },
            ),
            ")",
          ];
        return [
          node.registered +
            (terms.valuation
              ? " (" + terms.valuation + ")"
              : " (the " + terms.source + " specifies no valuation)"),
        ];
      case "secretType":
        return ["32-byte value"];
      case "law":
        if (terms.source === "draft")
          return [
            "recorded as ",
            draftTerm(
              "governingJurisdiction",
              terms.law || { future: true, text: "[Governing jurisdiction]" },
            ),
          ];
        return [
          terms.law
            ? "recorded as " + terms.law
            : "which the " + terms.source + " leaves unspecified",
        ];
      case "procedures":
        return ["binding arbitration, court resolution or another choice"];
      case "resolution":
        if (terms.source === "draft")
          return [
            "recorded as ",
            draftTerm(
              "disputeResolution",
              terms.resolution || {
                future: true,
                text: "[Dispute resolution]",
              },
            ),
          ];
        return [
          terms.resolution
            ? "recorded as " + terms.resolution
            : "which the " + terms.source + " leaves unspecified",
        ];
      default:
        throw Error(
          "The funding reference does not belong to the registered agreement.",
        );
    }
  });
}
