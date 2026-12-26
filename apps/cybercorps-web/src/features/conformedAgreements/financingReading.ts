import {
  type ConformedPrimarySafe,
  conformedPrimarySafe,
} from "@metalex-web/legal-documents/conformed-primary-round";
import { type Address, isAddressEqual } from "viem";
import { z } from "zod";
import { readingDigest } from "../secondary-sales/standardSaleProof";
import {
  financingAnnotationSha256,
  financingRendererSha256,
} from "./financingReadingRevision";
import {
  checkStockReceiptDates,
  readingBodyNodes,
  readingSignatureNodes,
  stockReadingEvidenceSchema,
} from "./stockRoundReading";
import { readingRowField } from "./stockTicketReading";
import { unreadableDescriptions } from "./ticketInvestorValues";

type Input = Extract<
  Parameters<typeof conformedPrimarySafe>[0],
  { investor: readonly string[] }
>;

/**
 * The renderer inputs that the receipts, the edition and the party rows do not
 * supply. The evidence holds them as one JSON text, so each word that the
 * reader prints has an exact source and the digest format does not change.
 */
export const financingTermKeys = [
  "externalRound",
  "directOffer",
  "issuance",
  "certificateTerms",
  "certificateLaw",
  "certificateLegends",
  "warrantPair",
  "warrantLaw",
  "warrantLegalDetails",
  "safeCertificate",
  "saftCertificate",
  "safteCertificate",
  "cyberFormsV2",
] as const satisfies readonly (keyof Input)[];
type Terms = Pick<Input, (typeof financingTermKeys)[number]>;

const stock = stockReadingEvidenceSchema.shape;
const text = stock.certificate.shape.legalDetails;
const schema = z.strictObject({
  format: stock.format,
  renderer: z.literal("completed-standard-financing-v1"),
  stage: z.enum(["issued", "settled"]),
  scope: stock.scope,
  rendererSha256: z.literal(financingRendererSha256),
  annotationsSha256: z.literal(financingAnnotationSha256),
  receipts: stock.receipts,
  edition: z.strictObject({
    title: text,
    globalFields: z.array(text).max(64),
    partyFields: z.array(text).length(5),
  }),
  company: stock.company,
  officer: z.strictObject({
    name: text.min(1),
    title: text,
    wallet: stock.officer.shape.wallet,
  }),
  investorWallet: stock.investorWallet,
  companyRow: z.array(readingRowField).length(5),
  investorRow: z.array(readingRowField).length(5),
  globals: z.array(text).max(64),
  terms: z.string().max(4 * 1024 * 1024),
});
export type FinancingReadingEvidence = z.input<typeof schema>;
export const financingReadingProof = z.strictObject({
  evidence: schema,
  readingSha256: stock.secretHash,
});

function readTerms(json: string, ticket: boolean): Terms {
  const terms: unknown = JSON.parse(json);
  if (!terms || typeof terms !== "object" || Array.isArray(terms))
    throw Error("The recorded financing terms could not be read.");
  if (
    Object.keys(terms).some(
      (key) => !(financingTermKeys as readonly string[]).includes(key),
    ) ||
    "directOffer" in terms !== ticket ||
    "issuance" in terms === ticket
  )
    throw Error("The recorded financing terms describe a different purchase.");
  return terms as Terms;
}

/** The names and details that the copy printed for each party. */
function partyRows(
  e: Pick<
    z.output<typeof schema>,
    "companyRow" | "investorRow" | "investorWallet"
  >,
  ticket: boolean,
) {
  if (
    !ticket &&
    [...e.companyRow, ...e.investorRow].some((f) => !("value" in f))
  )
    throw Error("The issued agreement lacks a verified party detail.");
  const party = e.companyRow.map((f) =>
    "value" in f ? f.value : "details this copy cannot display",
  );
  const investor = e.investorRow.map((f, i) =>
    !("value" in f)
      ? unreadableDescriptions[i]!
      : ticket && f.source === "agreement-party-disclosure"
        ? f.value.trim().normalize("NFC")
        : f.value,
  );
  const name = e.investorRow[0]!;
  if (ticket && !("value" in name && name.value.trim()))
    investor[0] = e.investorWallet;
  return { party, investor };
}

/**
 * Print the wording of a completed standard SAFE, SAFT, SAFTE or SAFE with
 * token warrant again from its evidence. It uses no network. The app and the
 * standalone verifier call the same function.
 */
export function reconstructFinancing(input: FinancingReadingEvidence) {
  const e = schema.parse(input);
  const r = e.receipts;
  const ticket = r.kind === "ticket";
  if (
    e.stage !== (ticket ? "settled" : "issued") ||
    !isAddressEqual(r.company, e.company.address) ||
    !isAddressEqual(r.officer, e.officer.wallet) ||
    !isAddressEqual(r.investor, e.investorWallet)
  )
    throw Error(
      "The financing receipts identify a different purchase or signer.",
    );
  checkStockReceiptDates(r);
  const terms = readTerms(e.terms, ticket);
  const { party, investor } = partyRows(e, ticket);
  const identification = (
    (terms.directOffer ?? terms.issuance)?.identification ?? ""
  ).toLowerCase();
  if (
    !identification.includes(r.settlement.transactionHash) ||
    (r.kind === "round" && !identification.includes(r.roundId))
  )
    throw Error(
      "The financing receipts identify a different settlement of this purchase.",
    );
  const document: ConformedPrimarySafe = conformedPrimarySafe({
    ...terms,
    source: {
      templateId: r.templateId,
      legalContractUri: r.legalContractUri,
      globalFields: e.edition.globalFields,
      partyFields: e.edition.partyFields,
    },
    title: e.edition.title,
    chainId: r.chainId,
    agreementId: r.agreementId,
    globalValues: e.globals,
    company: {
      ...e.company,
      officer: e.officer.name,
      title: e.officer.title,
      wallet: e.officer.wallet,
      party,
    },
    investor,
    investorWallet: e.investorWallet,
  });
  const nodes = [
    ...readingBodyNodes(document),
    ...readingSignatureNodes(
      r,
      e.officer,
      investor[0]!,
      e.investorWallet as Address,
    ),
  ];
  return { document, nodes, digest: readingDigest({ evidence: e, nodes }) };
}
