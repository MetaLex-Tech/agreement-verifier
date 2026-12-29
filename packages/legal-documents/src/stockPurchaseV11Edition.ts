// The identity and the fields of the stock purchase agreement V1.1, without its
// words (stockPurchaseV11.ts), so that a page can read them without the text.

import { registeredStock } from "./registeredStock";

export const stockPurchaseV11Title = "metalex_cyberstock_reg_d_v1_1";
export const stockPurchaseV11Id =
  "0x6d6574616c65785f637962657273746f636b5f7265675f645f76315f31000000";

/** The global fields to register. The first five are those of V1.0, in its
 * order; the last three name the issuer's documents (stockRoundDocuments.ts). */
export const stockPurchaseV11Fields = [
  "purchasePricePerShare",
  "numTokenizedShares",
  "governingJurisdiction",
  "disputeResolution",
  "customProvisions",
  "certificateOfIncorporation",
  "bylaws",
  "transactionAgreements",
] as const;
export const stockPurchaseV11PartyFields = [
  "name",
  "evmAddress",
  "contactDetails",
  "investorType",
  "investorJurisdiction",
] as const;

/** The registered (dark) PDF, as cyberstock-v1.1-publication.json records it.
 * It attaches no document, so it has no attachment pages. */
export const stockPurchaseV11Paper = {
  id: stockPurchaseV11Id,
  title: stockPurchaseV11Title,
  printedTitle: "CYBER STOCK PURCHASE AGREEMENT (simultaneous sign/close)",
  cid: "bafkreifz4nhk4czvb4zusasml3johbxkxvkoxqe6gjzmt3ts2ogsv5csau",
  sha256: "b9e34eae0b350f3349024c5ed2e386eabd54ebc09e3272c9ee72d38d2af45205",
  size: 251_703,
} as const;

/** The edition in the shape of the cyberFORMS edition tables, which the
 * registration tools read. */
export const stockPurchaseV11Edition = {
  id: stockPurchaseV11Id,
  title: stockPurchaseV11Title,
  instrument: "cyberSTOCK",
  regulation: "Reg D",
  edition: "1.1",
  globalFields: stockPurchaseV11Fields,
  partyFields: stockPurchaseV11PartyFields,
  publication: {
    cid: stockPurchaseV11Paper.cid,
    sha256: stockPurchaseV11Paper.sha256,
  },
} as const;

/** A stock purchase agreement of MetaLeX: the registered V1.0, or V1.1. */
export const isStockPurchaseTemplate = (templateId: string | undefined) => {
  const id = templateId?.toLowerCase();
  return id === registeredStock.id || id === stockPurchaseV11Id;
};
