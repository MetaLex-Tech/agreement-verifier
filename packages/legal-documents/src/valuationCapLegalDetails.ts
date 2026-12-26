import { formatUnits, maxUint256, parseUnits } from "viem";

/** The separator between `Label: value` items in a certificate's `legalDetails`. */
export const legalDetailsSeparator = "|";

/*
 * The cap labels that the v2.0 editions read. A secondary sale copies
 * `legalDetails` to the buyer's lot but zeroes its
 * `issuerUSDValuationAtTimeOfInvestment`, so each cap that the registered
 * text reads from that field must also be in `legalDetails`.
 */
/** The SAFE's "Post-Money Valuation Cap". */
export const postMoneyValuationCapLabel = "Post-Money Valuation Cap" as const;
/** The SAFT's "Protocol Valuation Cap". The SAFTE's term of that name reads extensionData and has no label. */
export const protocolValuationCapLabel = "Protocol Valuation Cap" as const;
/** The SAFTE's "Post-Money Equity Valuation Cap". */
export const postMoneyEquityValuationCapLabel =
  "Post-Money Equity Valuation Cap" as const;

export const valuationCapLabels = [
  postMoneyValuationCapLabel,
  protocolValuationCapLabel,
  postMoneyEquityValuationCapLabel,
] as const;
export type ValuationCapLabel = (typeof valuationCapLabels)[number];

/** Splits `legalDetails` into its items: `|`, the legacy two-character `\n`, or a line break. */
const legalDetailsItems = (legalDetails: string) =>
  legalDetails.split(/\\n|[|\r\n]/).filter(Boolean);

/**
 * Formats an 18-decimal certificate valuation as exact decimal U.S. dollars:
 * no symbol, no separators, no trailing fractional zeros.
 */
export const formatValuationCap = (valuation: bigint) => {
  if (valuation < 0n || valuation > maxUint256)
    throw new Error("The valuation cap is outside the supported range.");
  return formatUnits(valuation, 18);
};
export const formatPostMoneyValuationCap = formatValuationCap;

export type ValuationCapReading =
  | { status: "present"; value: bigint }
  | { status: "absent" }
  | { status: "malformed"; reason: string };
export type PostMoneyValuationCapReading = ValuationCapReading;

/**
 * Reads one cap label from `legalDetails` as an 18-decimal value. A string
 * without the label is "absent" (lots issued before the label existed); a
 * repeated label or a value that is not exact decimal U.S. dollars is
 * "malformed", which a reader must not treat as absent.
 */
export const readValuationCap = (
  legalDetails: string,
  label: ValuationCapLabel,
): ValuationCapReading => {
  const items = legalDetailsItems(legalDetails).filter((item) =>
    item.startsWith(`${label}:`),
  );
  if (items.length === 0) return { status: "absent" };
  if (items.length > 1)
    return { status: "malformed", reason: "The label appears more than once." };
  const value = items[0].slice(label.length + 1);
  const match = /^ ((?:0|[1-9][0-9]*)(?:\.[0-9]{1,18})?)$/.exec(value);
  if (!match)
    return {
      status: "malformed",
      reason:
        "The value is not decimal U.S. dollars with at most 18 decimal places.",
    };
  const amount = parseUnits(match[1], 18);
  if (amount > maxUint256)
    return { status: "malformed", reason: "The value is out of range." };
  return { status: "present", value: amount };
};

/**
 * Appends `<label>: <value>` after the existing items. `valuation` must be
 * the exact `issuerUSDValuationAtTimeOfInvestment` that the same issuance
 * sends, so that the two values cannot differ. Refuses details that already
 * state any cap label.
 */
export const appendValuationCap = (
  legalDetails: string,
  label: ValuationCapLabel,
  valuation: bigint,
) => {
  if (
    valuationCapLabels.some(
      (existing) =>
        readValuationCap(legalDetails, existing).status !== "absent",
    )
  )
    throw new Error("The legal details already state a valuation cap.");
  const item = `${label}: ${formatValuationCap(valuation)}`;
  return legalDetails ? `${legalDetails}${legalDetailsSeparator}${item}` : item;
};

export const readPostMoneyValuationCap = (legalDetails: string) =>
  readValuationCap(legalDetails, postMoneyValuationCapLabel);
export const readProtocolValuationCap = (legalDetails: string) =>
  readValuationCap(legalDetails, protocolValuationCapLabel);
export const readPostMoneyEquityValuationCap = (legalDetails: string) =>
  readValuationCap(legalDetails, postMoneyEquityValuationCapLabel);

export const appendPostMoneyValuationCap = (
  legalDetails: string,
  valuation: bigint,
) => appendValuationCap(legalDetails, postMoneyValuationCapLabel, valuation);
