import { agreementNodes, renderReferences } from "./agreementReferences";
import { draftTerm, financingParagraph } from "./draftFinancingFields";
import { negotiatedEdition } from "./negotiatedEdition";

const introduction = agreementNodes(
  "(b) as the partyValues variables of the Registered Deal, data structures setting forth the following data about the Parties, which shall correspond to the applicable data fields specified in the partyFields variable of the Agreement Template:",
  [
    {
      start: 7,
      registered: "the partyValues variables",
      reference: "the recorded party details",
    },
    { start: 57, registered: "data structures", reference: "records" },
    {
      start: 155,
      registered:
        "applicable data fields specified in the partyFields variable",
      reference:
        "applicable party details specified in the registered description",
    },
  ],
);

// The 32 standard and ACE registrations share the incorporation wording.
const standard = [
  introduction,
  agreementNodes<string>(
    "(i) a blockchain address of the Company (the “Company Blockchain Address”), the legal name of the Company, details of where the Company can be contacted for purposes of giving notices under this Agreement ,the entity type of the Company, the jurisdiction of incorporation of the Company, and",
    [],
  ),
  agreementNodes<string>(
    "(ii) a blockchain address of the Investor (the “Investor Blockchain Address”), the legal name of the Investor, details of where the Investor can be contacted for purposes of giving notices under this Agreement, and, if the Investor is an entity, the entity type of the Investor and the jurisdiction of incorporation of the Investor;",
    [],
  ),
  agreementNodes(
    "(iii) the contactDetails setting forth electronic or mailing addresses for the Company and the Investor for purposes of receiving legal notices.",
    [{ start: 10, registered: "contactDetails", reference: "contact details" }],
  ),
] as const;

export const primaryPartySections = {
  standard,
  negotiated: negotiatedEdition.party,
};

export function readPrimaryPartySection(
  edition: keyof typeof primaryPartySections,
  record: {
    company: string;
    companyNotice: string;
    investor?: { party: string; notice: string };
    draftCompany?: ReturnType<typeof financingParagraph>;
    draftInvestor?: ReturnType<typeof financingParagraph>;
  },
) {
  const [intro, company, investor, contacts] = primaryPartySections[edition];
  type Part = string | { text: string; future: true };
  const paragraph = (...content: Part[]) => ({ heading: false, content });
  const source = (nodes: typeof intro) =>
    paragraph(renderReferences(nodes, (label) => label));
  const future = (label: string) => ({
    text: "[" + label + "]",
    future: true as const,
  });
  const notice = (party: string, address: string) =>
    address.trim()
      ? "Notice contact for the " + party + " — " + address
      : "The agreement records no notice address for the " + party + ".";
  return [
    source(intro),
    source(company),
    record.draftCompany ?? paragraph(record.company),
    source(investor),
    record.investor
      ? (record.draftInvestor ?? paragraph(record.investor.party))
      : paragraph(
          future("Investor"),
          " will supply its name, signing wallet and applicable entity details when signing.",
        ),
    source(contacts),
    record.draftCompany
      ? financingParagraph([
          "Notice contact for the Company — ",
          draftTerm(
            "companyContact",
            record.companyNotice || {
              future: true,
              text: "[Company notice address]",
            },
          ),
        ])
      : paragraph(notice("Company", record.companyNotice)),
    record.investor
      ? record.draftInvestor
        ? financingParagraph([
            "Notice contact for the Investor — ",
            draftTerm(
              "investorContact",
              record.investor.notice || {
                future: true,
                text: "[Investor notice address]",
              },
            ),
          ])
        : paragraph(notice("Investor", record.investor.notice))
      : paragraph(
          "The Investor will supply ",
          future("Investor notice address"),
          " when signing.",
        ),
  ];
}
