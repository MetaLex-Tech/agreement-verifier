import { formatUnits } from "viem";
import { readNamedBuyerMetadata } from "./namedBuyer";
import type { OnchainOffer, OnchainQuote } from "./onchainSales";
import { exemptionPathwayLabel } from "./secondaryTradeEnums";

type PurchaseOffer = Pick<
  OnchainOffer["offer"],
  | "globalValues"
  | "spvAddress"
  | "offeror"
  | "paymentToken"
  | "certPrinter"
  | "tokenId"
  | "validUntil"
  | "counterpartyRestrictions"
> & { side?: number };
export function salePurchaseTerms(
  sale: Pick<OnchainOffer, "target" | "decimals"> & { offer: PurchaseOffer },
  fill: Pick<
    OnchainQuote,
    "buyer" | "units" | "payment" | "agreementId" | "pathway"
  > & {
    seller?: OnchainOffer["offer"]["offeror"];
    counterparty?: OnchainOffer["offer"]["offeror"];
    tokenId?: bigint;
  },
  window: bigint,
  sellerValues: readonly (string | null)[],
  buyerValues: readonly (string | null)[],
) {
  const isBuy = sale.offer.side === 1;
  const sellerWallet = isBuy
    ? (fill.seller ?? fill.counterparty)
    : (fill.seller ?? sale.offer.offeror);
  const purchaserWallet = isBuy ? sale.offer.offeror : fill.buyer;
  const sourceTokenId = isBuy
    ? fill.tokenId
    : (fill.tokenId ?? sale.offer.tokenId);
  if (!sellerWallet)
    throw new Error("The seller wallet is required for a buy bid.");
  if (sourceTokenId === undefined || sourceTokenId < 0n)
    throw new Error("A valid seller LET token ID is required for a buy bid.");
  return {
    globals: sale.offer.globalValues,
    issuerWallet: sale.offer.spvAddress,
    purchaser: {
      wallet: purchaserWallet,
      values: buyerValues,
    },
    seller: {
      wallet: sellerWallet,
      values: sellerValues,
    },
    units: formatUnits(fill.units, 18),
    payment: formatUnits(fill.payment, sale.decimals),
    paymentToken: sale.offer.paymentToken,
    printer: sale.offer.certPrinter,
    tokenId: String(sourceTokenId),
    manager: sale.target.manager,
    offerId: sale.target.offerId,
    chainId: sale.target.chainId,
    agreementId: fill.agreementId,
    expires: offerExpiry(sale.offer.validUntil),
    settlementWindowSeconds: String(window),
    pathway: exemptionPathwayLabel(fill.pathway),
    namedBuyer:
      isBuy && buyerValues.length === 8
        ? purchaserWallet
        : readNamedBuyerMetadata(sale.offer.counterpartyRestrictions),
  };
}

export function offerExpiry(expiry: bigint) {
  return expiry < 0n || expiry > 8640000000000n
    ? `Unix time ${expiry}`
    : new Date(Number(expiry) * 1000)
        .toISOString()
        .replace("T", " ")
        .replace(".000Z", " UTC");
}

export function saleSignatureName(row: readonly string[]) {
  if (!row[2]?.trim())
    throw new Error("The signer's recorded name is unavailable.");
  return !row[3] || row[3] === "Individual capacity"
    ? row[2]
    : `${row[2]}, ${row[3]}`;
}
