import blockchainNotices from "../templates/primary-round/blockchain-notices.json";
import exhibits from "../templates/primary-round/dispute-exhibits.json";
import provisions from "../templates/primary-round/purchase-provisions.json";
import { type AgreementNode, agreementNodes } from "./agreementReferences";
import { negotiatedEdition } from "./negotiatedEdition";

const addressOfRecipient =
  "contactDetails (set during the Adoption Procedures) of the Party to be notified";
const contact = "contactDetails";
type NoticeReference = "recipient" | "contact";

function noticeReferences(text: string, mailing: number, electronic: number) {
  return agreementNodes<NoticeReference>(text, [
    { start: 312, registered: addressOfRecipient, reference: "recipient" },
    { start: mailing, registered: contact, reference: "contact" },
    { start: electronic, registered: contact, reference: "contact" },
  ]);
}

const purchaseNotices = {
  standard: noticeReferences(
    "4.3 Notices. All notices and other communications required or permitted pursuant to this Agreement shall be in writing and shall be deemed effectively given upon the earlier of: (i) personal delivery to the Party to be notified; or (ii) on the third business day after being sent, if sent in accordance with the contactDetails (set during the Adoption Procedures) of the Party to be notified and the sending party preserves clear and convincing evidence (such as a certified mail receipts, if the contactDetails included a physical mailing address that was used for the notice, or such as timestamped data records if the contactDetails included an email or digital messaging address that was used for the notice).",
    497,
    621,
  ),
  negotiated: negotiatedEdition.notices,
};

export function readPurchaseNotices(
  nodes: AgreementNode<NoticeReference>[],
  company: string,
  investor: string | undefined,
) {
  type Part = string | { text: string; future: true };
  return nodes.flatMap((node): Part[] => {
    if (typeof node === "string") return [node];
    if (node.reference === "contact") return ["notice contact details"];
    return [
      "notice contact details (set during the Adoption Procedures) of the Party to be notified (Company — ",
      company.trim() ? company : "no address recorded",
      ", Investor — ",
      investor === undefined
        ? { text: "[Investor notice address]", future: true }
        : investor.trim()
          ? investor
          : "no address recorded",
      ")",
    ];
  });
}

// PDF text extraction flattens superscripts and can insert spaces before them.
// Keep the edition’s extracted text at the anchors and restore the printed powers in the reading.
function precisionReferences(
  text: string,
  powers: readonly [number, string, string][],
) {
  return agreementNodes(text, [
    { start: 116, registered: "uint256", reference: "unsigned 256-bit" },
    ...powers.map(([start, registered, reference]) => ({
      start,
      registered,
      reference,
    })),
  ]);
}

const purchasePrecision = {
  legacy: precisionReferences(
    "(j) Decimal Precision and Truncation. All token values in the smart contracts referred to herein are represented as uint256 integers with 18-decimal-place precision (1018). Percentages, multipliers and rates are stored with 4-decimal-place precision (104). Precision of mathematic operations will be normalized to 18 decimals of precisions (1018) and any operations exceeding that will be truncated.",
    [
      [165, "(1018)", "(10¹⁸)"],
      [250, "(104)", "(10⁴)"],
      [340, "(1018)", "(10¹⁸)"],
    ],
  ),
  standard: precisionReferences(
    "(j) Decimal Precision and Truncation. All token values in the smart contracts referred to herein are represented as uint256 integers with 18-decimal-place precision (10 18). Percentages, multipliers and rates are stored with 4-decimal-place precision (10 4). Precision of mathematic operations will be normalized to 18 decimals of precisions (10 18) and any operations exceeding that will be truncated.",
    [
      [165, "(10 18)", "(10¹⁸)"],
      [251, "(10 4)", "(10⁴)"],
      [342, "(10 18)", "(10¹⁸)"],
    ],
  ),
  negotiated: negotiatedEdition.precision,
};

type PurchaseEdition = "negotiated" | "ace" | "1.3" | "1.4" | "1.5" | "1.6";
type PurchaseParagraph =
  | string
  | { notices: AgreementNode<NoticeReference>[] }
  | { precision: AgreementNode<string>[] };

function purchaseFamily(edition: PurchaseEdition) {
  return edition === "negotiated" || edition === "ace"
    ? edition
    : edition === "1.3"
      ? "legacy"
      : "standard";
}

export function registeredBlockchainNotices(edition: PurchaseEdition) {
  return edition === "1.5" || edition === "1.6"
    ? [blockchainNotices[edition], ...blockchainNotices.common]
    : [];
}

export function registeredPurchaseProvisions(
  edition: PurchaseEdition,
): PurchaseParagraph[] {
  const family = purchaseFamily(edition);
  return provisions.flatMap((p, i): PurchaseParagraph[] => {
    if (typeof p !== "string")
      return [
        (family === "negotiated"
          ? negotiatedEdition.provisions[i]
          : p[family]) ?? p.standard,
      ];
    if (p === "{{blockchainNotices}}")
      return registeredBlockchainNotices(edition);
    if (p === "{{registeredPurchaseNotices}}")
      return [
        {
          notices:
            purchaseNotices[family === "negotiated" ? family : "standard"],
        },
      ];
    if (p === "{{registeredPurchasePrecision}}")
      return [
        { precision: purchasePrecision[family === "ace" ? "legacy" : family] },
      ];
    return [p];
  });
}

const protocolLink = "https://github.com/MetaLex-Tech/";
const wrappedProtocolLink = "https://github.com/MetaLex- Tech/";

export function registeredPurchaseExhibits(edition: PurchaseEdition) {
  const family = purchaseFamily(edition);
  return exhibits.map((p, i) => {
    if (typeof p === "string") return p;
    const original =
      (family === "negotiated" ? negotiatedEdition.exhibits[i] : p[family]) ??
      p.standard;
    if (!p.license) return original;
    const negotiated = family === "negotiated";
    // The PDF may wrap the printed URL across lines. All three link annotations
    // in each license point to the same repository organization.
    return {
      links: agreementNodes(original, [
        {
          start: negotiated ? 685 : 584,
          registered: negotiated ? protocolLink : wrappedProtocolLink,
          reference: protocolLink,
        },
        {
          start: negotiated ? 1291 : 1191,
          registered: protocolLink,
          reference: protocolLink,
        },
        {
          start: negotiated ? 1663 : 1563,
          registered: negotiated ? wrappedProtocolLink : protocolLink,
          reference: protocolLink,
        },
      ]),
    };
  });
}

// The v1.3 papers list the instruments. Later editions incorporate the attachments collectively.
export function registeredSecuritiesExhibit(
  modern: boolean,
  instrument: string,
) {
  const title = ["EXHIBIT A", "SECURITIES BEING SOLD"];
  if (modern)
    return [
      ...title,
      "The Security(ies) being sold pursuant to this Agreement are those set forth in the instrument(s) attached hereto.",
    ];
  if (instrument === "SAFT")
    return [
      ...title,
      "• The Simple Agreement for Future Tokens (SAFT) set forth as an Exhibit hereto.",
    ];
  if (instrument === "SAFTE")
    return [
      ...title,
      "• The Simple Agreement for Future Equity and/or Tokens (SAFTE) set forth as an Exhibit hereto.",
    ];
  const safe =
    "• The Simple Agreement for Future Equity (SAFE) set forth as an Exhibit hereto.";
  if (instrument === "SAFE with Token Warrant")
    return [
      ...title,
      safe,
      "• The Warrant to Purchase Tokens set forth as an Exhibit hereto.",
    ];
  if (instrument === "SAFE") return [...title, safe];
  throw Error(
    "The registered securities exhibit is unavailable for this instrument.",
  );
}
