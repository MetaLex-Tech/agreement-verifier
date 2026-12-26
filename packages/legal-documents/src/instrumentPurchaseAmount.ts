import type { AgreementNode } from "./agreementReferences";

export function instrumentPurchaseAmount(
  basis: "dollars" | "denomination tokens" | "represented units",
): AgreementNode<string>[] {
  if (basis === "represented units")
    return [
      "“Purchase Amount” means, as of any time, the amount of U.S. dollars equal to the current value (as of such time) of ",
      {
        registered: "the unitsRepresented variable stored in the Mapping",
        reference: "the units represented by the Ledger Entry Token",
      },
      ", using 18-decimal-place precision.",
    ];

  const tokens = basis === "denomination tokens";
  return [
    "“Purchase Amount” means an amount of " +
      (tokens ? "Denomination Tokens" : "U.S. dollars") +
      " equal to ",
    {
      registered:
        "the value of the investmentAmountUSD variable stored in the " +
        (tokens ? "CyberCert Mapping" : "Mapping"),
      reference: "the investment amount recorded on the certificate",
    },
    ".",
  ];
}
