import type { AgreementNode } from "./agreementReferences";

export type AceInstrumentTerm = { aceTerm: AgreementNode<string>[] };
type ReadingPart = string | { text: string; future: true };
type EvidenceSource =
  | "proposed terms"
  | "round terms"
  | "certificate"
  | "external record";

function ownershipPercentage(details: string, source: EvidenceSource) {
  const values = new Set<string>();
  let incomplete = false;
  for (const part of details.split(/\\n|[|\r\n]/)) {
    const label = /^\s*Current Token (?:Percentage|Precentage)\b\s*/i.exec(
      part,
    );
    if (!label) continue;
    const item = part.slice(label[0].length);
    const value = item.startsWith(":") ? item.slice(1).trim() : "";
    if (value) values.add(/^\d+(?:\.\d+)?$/.test(value) ? value + "%" : value);
    else incomplete = true;
  }
  if (values.size > 1)
    return (
      "an undetermined percentage (conflicting entries in the " + source + ")"
    );
  const [value] = values;
  if (value)
    return source === "external record"
      ? "the reported percentage (" +
          value +
          "), unverified for the certificate"
      : value;
  if (incomplete)
    return "the percentage that could not be read from the " + source;
  return source === "external record"
    ? "the percentage recorded in the external certificate, which could not be independently verified"
    : "the percentage to be taken from the " +
        source +
        " (no value could be identified)";
}

export function readAceTerm(
  paragraph: AceInstrumentTerm,
  evidence: {
    draft?: { denomination?: string; ownershipPercentage?: string };
    denomination?: string;
    certificateTerms: string;
    source: EvidenceSource;
  },
) {
  const { draft, source } = evidence;
  const content: ReadingPart[] = [];
  const draftFields: Record<number, string> = {};
  for (const node of paragraph.aceTerm) {
    if (typeof node === "string") {
      content.push(node);
      continue;
    }
    switch (node.reference) {
      case "unsignedInteger":
        content.push("unsigned 256-bit integers");
        break;
      case "percentageName":
        content.push("Current Token Percentage");
        break;
      case "denomination": {
        if (draft) {
          const value = draft.denomination;
          content.push(
            "identified in the proposed terms as ",
            value?.trim()
              ? value
              : { text: "[Denomination token]", future: true },
          );
          break;
        }
        if (source === "external record") {
          content.push(
            "identified by the external certificate, which could not be independently verified",
          );
          break;
        }
        const where =
          source === "certificate" ? "on the certificate" : "in the " + source;
        content.push(
          evidence.denomination?.trim()
            ? "identified " + where + " as " + evidence.denomination
            : "to be identified " +
                where +
                " (no denomination token is specified there)",
        );
        break;
      }
      case "ownership": {
        if (draft) {
          const value = draft.ownershipPercentage?.trim();
          draftFields[content.length] = "aceOwnership";
          content.push(
            value
              ? value.endsWith("%")
                ? value
                : value + "%"
              : { text: "[Current token percentage]", future: true },
          );
        } else {
          content.push(ownershipPercentage(evidence.certificateTerms, source));
        }
        break;
      }
      default:
        throw Error("The registered ACE SAFE contains an unknown reference.");
    }
  }
  return Object.keys(draftFields).length
    ? { content, draftFields }
    : { content };
}
