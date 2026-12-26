import type { AgreementNode } from "./agreementReferences";
import { describeTokenTerm, unlockIntervalCount } from "./safteTerms";

export type TokenInstrumentDefinition = {
  tokenTerms: AgreementNode<{ field: string } | { choice: string }>[];
};

const tokenFieldLabels = {
  exercisePrice: "Exercise price",
  exerciseMethod: "Exercise price method",
  latestExpiry: "Latest expiration time",
  calculation: "Token calculation method",
  reserve: "Minimum company reserve",
  premium: "Token valuation premium",
  cliffPercent: "Unlocking cliff percentage",
  cliffPeriod: "Unlocking cliff period",
  interval: "Unlocking interval",
  period: "Unlocking period",
  startBasis: "Unlocking start event",
  startDate: "Unlocking start time",
};

type TokenField = keyof typeof tokenFieldLabels;
type TokenValues = Partial<Record<TokenField, string>>;

function isTokenField(key: string): key is TokenField {
  return Object.hasOwn(tokenFieldLabels, key);
}

const valueSource = {
  draft: "the proposed terms",
  proposal: "the proposed terms",
  round: "the round terms",
  "external purchase": "the purchase terms",
};

export function readTokenInstrumentDefinition(
  paragraph: TokenInstrumentDefinition,
  instrument: "warrant" | "SAFT" | "SAFTE",
  values: TokenValues,
  formatted: TokenValues,
  source: keyof typeof valueSource | "certificate",
) {
  type Part = string | { text: string; future: true };
  const prefix =
    (source === "certificate"
      ? "the " + instrument + " terms"
      : valueSource[source]) + " (";
  const suffix =
    source === "external purchase"
      ? ", unverified for the " + instrument + " certificate)"
      : ")";
  const content: Part[] = [];
  const draftFields: Record<number, string> = {};
  for (const node of paragraph.tokenTerms) {
    if (typeof node === "string") {
      content.push(node);
      continue;
    }
    if ("choice" in node.reference) {
      content.push("“" + describeTokenTerm(node.reference.choice) + "”");
      continue;
    }
    const key = node.reference.field;
    if (!isTokenField(key)) throw Error("Unknown token instrument term.");
    const raw = values[key];
    const display = formatted[key];
    if (typeof raw !== "string" || typeof display !== "string")
      throw Error("The token instrument term could not be verified.");
    let value: Part;
    if (raw.trim()) {
      if (key === "startDate") value = raw;
      else if (key === "period" || key === "cliffPeriod")
        value = unlockIntervalCount(display);
      else value = display;
    } else if (
      key === "startDate" &&
      [
        "tokenWarrantTime",
        "agreementExecutionTime",
        "agreementDateTime",
        "tgeTime",
      ].includes(values.startBasis ?? "")
    ) {
      value = "no separate time specified";
    } else if (
      (key === "cliffPeriod" || key === "cliffPercent") &&
      values.cliffPeriod?.trim() === "" &&
      values.cliffPercent?.trim() === ""
    ) {
      value = "no unlocking cliff specified";
    } else {
      value =
        source === "draft"
          ? { text: "[" + tokenFieldLabels[key] + "]", future: true }
          : "unspecified";
    }
    if (source === "draft" && (raw.trim() || typeof value !== "string")) {
      content.push(prefix);
      draftFields[content.length] = key;
      content.push(value, suffix);
    } else {
      content.push(prefix + value + suffix);
    }
  }
  return Object.keys(draftFields).length
    ? { content, draftFields }
    : { content };
}
