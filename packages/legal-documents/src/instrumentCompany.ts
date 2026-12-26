import type { AgreementNode } from "./agreementReferences";

const sections = {
  "{{registeredCompanyDefinition}}": "",
  "{{registeredAceCompanyDefinition}}": "",
  "{{registeredSafteCompanyDefinition}}": "2.9 ",
  "{{registeredWarrantCompanyDefinition}}": "1.5 ",
} as const;

export type CompanyDefinition = keyof typeof sections;

export function isCompanyDefinition(value: string): value is CompanyDefinition {
  return Object.hasOwn(sections, value);
}

export function instrumentCompanyDefinition(
  key: CompanyDefinition,
  ledgerEntry: boolean,
): AgreementNode<"issuer">[] {
  const location = ledgerEntry
    ? "of the Company’s associated CyberCorp smart contract, as included in the Ledger Entry Token’s metadata"
    : key === "{{registeredAceCompanyDefinition}}"
      ? "stored in the CyberCert Mapping"
      : "stored in the Mapping";
  const identity =
    "the entity identified by the values of the cyberCORPName, cyberCORPJurisdiction, and cyberCORPType variables " +
    location;
  return [
    sections[key] + "“Company” means ",
    { registered: identity, reference: "issuer" },
    key === "{{registeredWarrantCompanyDefinition}}"
      ? " and shall include, in addition to such entity, any corporation or other entity that succeeds to the Company’s obligations under this Token Warrant, whether by permitted assignment, by merger or consolidation or otherwise."
      : ".",
  ];
}
