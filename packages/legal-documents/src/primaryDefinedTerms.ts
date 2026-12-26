import registered from "../templates/primary-round/registered-definitions.json";
import { type AgreementNode, agreementNodes } from "./agreementReferences";
import { negotiatedEdition } from "./negotiatedEdition";

const sources = { ...registered, negotiated: negotiatedEdition };

// Each position is measured in its registered paragraph, before inserting any values.
const references = {
  proposal: [
    "proposeAndSignDeal() or proposeDeal() function",
    "operation for proposing and signing a deal or proposing it for signature",
  ],
  allocate: ["allocate() function", "operation for allocating an investment"],
  proposeAndSign: [
    "proposeAndSignDeal() function",
    "operation for proposing and signing a deal",
  ],
  escrowSignature: [
    "signContractWithEscrow() function",
    "operation for applying an escrowed signature",
  ],
  settleOrPay: [
    "signAndFinalizeDeal() or signDealAndPay() function",
    "operation for signing and finalizing a deal or signing and paying",
  ],
  settle: [
    "signAndFinalizeDeal() function",
    "operation for signing and finalizing a deal",
  ],
  interest: [
    "submitEOI() function",
    "operation for submitting an expression of interest",
  ],
  partySignature: [
    "signContractFor() function",
    "operation for recording a party’s signature",
  ],
  agreementId: ["a unique agreementId", "a unique agreement identifier"],
  registryContract: [
    "CyberAgreementRegistry.sol",
    "the Agreement Registry contract",
  ],
  paperField: [
    "as its legalContractUri string variable",
    "in its registered document record",
  ],
  paperLink: ["an IPFS URI", "the registered IPFS link"],
  templateId: ["a template ID", "the template identifier"],
  schemas: [
    "as its globalFields variable and partyFields variables",
    "in its descriptions of agreement terms and party details",
  ],
  dealManager: ["DealManager.sol", "the Deal Manager contract"],
  roundManager: ["RoundManager.sol", "the Round Manager contract"],
  arbitration: ["“bindingArbitration”", "binding arbitration"],
  court: ["“courtResolution”", "court resolution"],
  disputeCurrent: [
    "the value of the disputeResolution field referred to in Section 5.2(a)(v)",
    "the dispute procedure chosen in this Agreement",
  ],
  disputeLegacy: [
    "the value of the disputeResolutionMethod variable referred to in Section 5.2(a)(v)",
    "the dispute procedure chosen in this Agreement",
  ],
  disputeNegotiated: [
    "the value of the disputeResolution variable referred to in Section 5.2(a)(v)",
    "the dispute procedure chosen in this Agreement",
  ],
  consensus: [
    "https://github.com/ethereum/consensus-specs",
    "https://github.com/ethereum/consensus-specs",
  ],
  execution: [
    "https://github.com/ethereum/execution-specs",
    "https://github.com/ethereum/execution-specs",
  ],
  protocol: [
    "https://github.com/MetaLex-Tech",
    "https://github.com/MetaLex-Tech",
  ],
  app: ["https://www.app.metalex.tech/", "https://www.app.metalex.tech/"],
  site: ["https://www.metalex.tech/", "https://www.metalex.tech/"],
  legal: [
    "https://github.com/MetaLex-Tech/publicDocs/tree/main/MetaLeX%20Legal%20Docs",
    "https://github.com/MetaLex-Tech/publicDocs/tree/main/MetaLeX%20Legal%20Docs",
  ],
  wrappedLegal: [
    "https://github.com/MetaLex- Tech/publicDocs/tree/main/MetaLeX%20Legal%20Docs",
    "https://github.com/MetaLex-Tech/publicDocs/tree/main/MetaLeX%20Legal%20Docs",
  ],
} as const;

type Reference = keyof typeof references;
type Edition = keyof typeof sources;
type Section = "adoption" | "definitions";
type Content =
  | string
  | { text: string; href: string }
  | { text: string; future: true };

export function registeredDefinitionSection(
  edition: Edition,
  section: Section,
) {
  return sources[edition][section].map(
    (paragraph): AgreementNode<Reference>[] => {
      if (typeof paragraph === "string") return [paragraph];
      return agreementNodes(
        paragraph.text,
        paragraph.references.map(({ start, key }) => {
          if (!Object.hasOwn(references, key))
            throw Error("The definition has an unknown registered reference.");
          const reference = key as Reference;
          return { start, registered: references[reference][0], reference };
        }),
      );
    },
  );
}

export function readPrimaryDefinitionSection(
  edition: Edition,
  section: Section,
  source: { templateId: string; legalContractUri: string },
  agreementId: string | undefined,
) {
  return registeredDefinitionSection(edition, section).map((nodes) => ({
    heading: false,
    content: nodes.flatMap((node): Content[] => {
      if (typeof node === "string") return [node];
      const label = references[node.reference][1];
      switch (node.reference) {
        case "agreementId":
          if (agreementId === undefined)
            return [
              { text: "[Agreement identifier]", future: true },
              " as the unique identifier",
            ];
          return [
            agreementId
              ? label + " (" + agreementId + ")"
              : label + " (unavailable in this record)",
          ];
        case "templateId":
          return [label + " (" + source.templateId + ")"];
        case "paperLink":
          return [
            {
              text: label,
              href: source.legalContractUri.replace(
                /^ipfs:\/\//i,
                "https://ipfs.io/ipfs/",
              ),
            },
          ];
        default:
          return label.startsWith("https://")
            ? [{ text: label, href: label }]
            : [label];
      }
    }),
  }));
}
