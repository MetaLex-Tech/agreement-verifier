import type { AgreementNode } from "./agreementReferences";

const headings = {
  "{{safeInstrumentPrecision}}": "(i) ",
  "{{tokenAgreementPrecision}}": "6.13 Decimal Precision and Truncation. ",
  "{{warrantInstrumentPrecision}}": "8.14 Decimal Precision and Truncation. ",
} as const;

export type InstrumentPrecision = keyof typeof headings;

export function isInstrumentPrecision(
  key: unknown,
): key is InstrumentPrecision {
  return typeof key === "string" && Object.hasOwn(headings, key);
}

export function instrumentPrecision(
  key: InstrumentPrecision,
): AgreementNode<string>[] {
  return [
    headings[key] +
      "All token values in the smart contracts referred to herein are represented as ",
    { registered: "uint256", reference: "unsigned 256-bit" },
    " integers with 18-decimal-place precision (10¹⁸). Percentages, multipliers and rates are stored with 4-decimal-place precision (10⁴). Precision of mathematic operations will be normalized to 18 decimals of precisions (10¹⁸) and any operations exceeding that will be truncated.",
  ];
}
