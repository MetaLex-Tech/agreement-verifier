import {
  stockPurchaseV11Fields,
  stockPurchaseV11Id,
  stockPurchaseV11Paper,
} from "./stockPurchaseV11Edition";

export const registeredStock = {
  id: "0x6d6574616c65785f637962657273746f636b5f7265675f645f76315f30000000",
  title: "metalex_cyberstock_reg_d_v1_0",
  printedTitle: "CYBER STOCK PURCHASE AGREEMENT (simultaneous sign/close)",
  cid: "bafybeih6uxz6xp2ncfow5achl6xz5yzz7hhicmi66embxk4wc7f5l6fhey",
  sha256: "3cf0a73c927c78049f7c3aaa537f64748c5997048f2c97c6511bd3134c722176",
  size: 5_243_827,
  pages: 197,
  firstAttachmentPage: 41,
} as const;

export type RegisteredStockSource = {
  templateId: string;
  legalContractUri: string;
  globalFields: readonly string[];
  partyFields: readonly string[];
};

/** The registered PDF of a stock purchase agreement. Only V1.0 has documents
 * attached to it. */
export type StockPurchasePaper =
  | typeof registeredStock
  | typeof stockPurchaseV11Paper;

/** The registered PDF of a template, or undefined for any other template. */
export const stockPurchasePaper = (
  templateId: string,
): StockPurchasePaper | undefined => {
  const id = templateId.toLowerCase();
  if (id === registeredStock.id) return registeredStock;
  if (id === stockPurchaseV11Id) return stockPurchaseV11Paper;
};

/** Refuse a template that is not exactly the registered V1.0 or V1.1. */
export function verifyRegisteredStock(
  source: RegisteredStockSource,
  title: string,
): StockPurchasePaper {
  const paper = stockPurchasePaper(source.templateId);
  // V1.1 adds its fields after the five of V1.0.
  const globals: readonly string[] =
    paper === registeredStock
      ? stockPurchaseV11Fields.slice(0, 5)
      : stockPurchaseV11Fields;
  const party = ["name", "evmAddress", "contactDetails"];
  const same = (a: readonly string[], b: readonly string[]) =>
    a.length === b.length && a.every((v, i) => v === b[i]);
  if (
    !paper ||
    source.legalContractUri.replace(/^ipfs:\/\//i, "ipfs://") !==
      "ipfs://" + paper.cid ||
    title !== paper.title ||
    !same(source.globalFields, globals) ||
    ![
      ["investorType", "investorJurisdiction"],
      ...(paper === registeredStock
        ? [["entityType", "entityJurisdiction"]]
        : []),
    ].some((names) => same(source.partyFields, [...party, ...names]))
  )
    throw Error(
      "The registered stock purchase agreement differs from the selected paper.",
    );
  return paper;
}
