import type { AgreementNode } from "./agreementReferences";
import { draftTerm } from "./draftFinancingFields";

// Each registered clause carries its literal runs and the exact source words
// for each lookup. The same literal runs are used in the review and download.
export type InstrumentDefinition = { definition: AgreementNode<string>[] };

type ReadingPart =
  | string
  | { text: string; future: true }
  | ReturnType<typeof draftTerm>;

type Evidence = {
  draft?: boolean;
  companyContact: string;
  // An absent row is a future party. An empty field in a reviewed row is final
  // for that review. Values supplied here have passed the caller's read rules.
  investor: readonly string[] | undefined;
  matchedEndorsements?: { security: boolean; warrant: boolean };
  certificateLaw: string;
  warrantLaw: string;
};

export function readInstrumentDefinition(
  clause: InstrumentDefinition,
  evidence: Evidence,
): ReadingPart[] {
  const { investor } = evidence;
  return clause.definition.flatMap((node): ReadingPart[] => {
    if (typeof node === "string") return [node];
    switch (node.reference) {
      case "warrantEndorsementName":
      case "endorsementName":
      case "certificateName": {
        const name = investor?.[0];
        const matched =
          node.reference === "warrantEndorsementName"
            ? evidence.matchedEndorsements?.warrant
            : node.reference === "endorsementName" &&
              evidence.matchedEndorsements?.security;
        const record =
          node.reference === "certificateName"
            ? "named on the certificate"
            : "named in the issuance endorsement on the Ledger Entry Token";
        if (matched && name?.trim()) return [record + " as " + name];
        if (investor && !name?.trim())
          return [record + " (the purchase agreement gives no name)"];
        // A signature identifies the purchaser. Only a matching original
        // endorsement establishes that the certificate records the same name.
        return [
          record + " (the Investor shown in this purchase agreement is ",
          investor
            ? evidence.draft
              ? draftTerm("investorName", investor[0]!)
              : investor[0]!
            : { text: "[Investor]", future: true },
          ")",
        ];
      }
      case "endorsementEntity":
      case "certificateEntity": {
        const record =
          node.reference === "endorsementEntity"
            ? "the purchase agreement identified by that endorsement"
            : "the certificate";
        const type = investor?.[3];
        const jurisdiction = investor?.[4];
        const source =
          "its type and jurisdiction of formation recorded in " + record;
        if (!investor) {
          return [
            source + " (",
            { text: "[Entity type]", future: true },
            ", ",
            { text: "[Jurisdiction of formation]", future: true },
            ")",
          ];
        }
        if (type === "Natural person") return [source];
        if (evidence.draft && (type?.trim() || jurisdiction?.trim()))
          return [
            source + " (in this purchase agreement, ",
            ...(type?.trim()
              ? ["entity type ", draftTerm("investorType", type)]
              : []),
            ...(type?.trim() && jurisdiction?.trim() ? [", "] : []),
            ...(jurisdiction?.trim()
              ? [
                  "jurisdiction ",
                  draftTerm("investorJurisdiction", jurisdiction),
                ]
              : []),
            ")",
          ];
        const details: string[] = [];
        if (type?.trim()) details.push("entity type " + type);
        if (jurisdiction?.trim()) details.push("jurisdiction " + jurisdiction);
        return [
          details.length
            ? source +
              " (in this purchase agreement, " +
              details.join(", ") +
              ")"
            : source,
        ];
      }
      case "certificateCompanyContact":
      case "certificateInvestorContact":
      case "companyContact":
      case "investorContact": {
        const company =
          node.reference === "companyContact" ||
          node.reference === "certificateCompanyContact";
        const certificate =
          node.reference === "certificateCompanyContact" ||
          node.reference === "certificateInvestorContact";
        const party = company ? "Company" : "Investor";
        const contact = company ? evidence.companyContact : investor?.[2];
        const source = certificate
          ? "recorded for the " + party + " on the certificate"
          : "recorded for the " +
            party +
            " in the purchase agreement identified by the Ledger Entry Token’s issuance endorsement";
        if (!company && !investor) {
          return [
            source + " (the Investor will supply ",
            { text: "[Investor notice address]", future: true },
            " in this purchase agreement)",
          ];
        }
        if (evidence.draft && contact?.trim())
          return [
            source + " (this purchase agreement gives ",
            draftTerm(company ? "companyContact" : "investorContact", contact),
            ")",
          ];
        return [
          source +
            (contact?.trim()
              ? " (this purchase agreement gives " + contact + ")"
              : " (this purchase agreement gives no notice address)"),
        ];
      }
      case "certificateLaw":
        return [evidence.certificateLaw];
      case "warrantLaw":
        return [evidence.warrantLaw];
      default:
        throw Error("The registered instrument contains an unknown reference.");
    }
  });
}
