// The verifier reads the published standard editions only. The build uses this
// module in place of the application's negotiatedEdition and negotiatedDealData.
const none: Record<string, undefined> = {};

export const negotiatedEdition = {
  name: "negotiated",
  safe: "negotiated SAFE",
  adoption: [],
  definitions: [],
  provisions: none,
  exhibits: none,
  notices: [],
  precision: [],
  fundingSources: [
    "as the value corresponding to the governingJurisdiction field",
    "as the value corresponding to the disputeResolution field",
  ],
  party: [[], [], [], []],
} as const;

export function withNegotiatedDealData(): never {
  throw Error("The verifier does not read a negotiated agreement.");
}
