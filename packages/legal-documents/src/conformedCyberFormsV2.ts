import { formatUnits } from "viem";
import {
  type CyberFormsV2Block,
  type CyberFormsV2Inline,
  type CyberFormsV2Instrument,
  type CyberFormsV2PacketKind,
  type CyberFormsV2ReferenceKey,
  type CyberFormsV2Regulation,
  cyberFormsV2PacketParts,
  parseCodeTerms,
  stripCodeTerms,
} from "./cyberFormsV2";
import { cyberFormsV2Editions } from "./cyberFormsV2Editions";
import { cyberFormsV21 } from "./cyberFormsV21";
import {
  cyberFormsInstrumentNames,
  cyberFormsV21InstrumentEditions,
} from "./cyberFormsV21Editions";
import { cyberFormsV22 } from "./cyberFormsV22";
import {
  draftTerm,
  financingParagraph,
  type PartStyle,
} from "./draftFinancingFields";
import { readInstrumentProvisions } from "./instrumentProvisions";
import {
  readPostMoneyEquityValuationCap,
  readPostMoneyValuationCap,
  readProtocolValuationCap,
  type ValuationCapReading,
} from "./valuationCapLegalDetails";

// The natural reading of the natively authored editions: the v2.0 SAFE
// packet and the v2.1 packets (the SAFE, the SAFE with token warrant, the
// SAFT and the SAFTE). Each reference node is resolved where it stands, so a
// recorded value appears once, in its definition: "“Governing Jurisdiction”
// means the Cayman Islands." Every other word is the registered word. No
// section number or character offset is hardcoded: the edition source
// carries the structure.

/**
 * - draft: an officer prepares a round or ticket; nothing is recorded yet.
 * - review: a party reviews before signing (an investor before it signs, the
 *   Company approving a round); values recorded later are future values.
 * - completed: the Registered Deal is finalized and the certificate issued;
 *   every value must be present.
 */
export type CyberFormsV2Stage = "draft" | "review" | "completed";

/** A value the reader may not open (agreement-party access rules). */
export type Opened<T> = T | "confidential";

export type CyberFormsV2Investor = {
  name: string;
  contactDetails: string;
  investorType: string;
  investorJurisdiction: string;
};

/**
 * The token terms decoded from a certificate's extensionData, as the app's
 * decoders give them: enum names ("perToken", "monthly"), counts of
 * intervals ("48"), percentages and multipliers with their 4-decimal
 * precision applied ("25%", "1.5×"), U.S. dollar amounts ("$0.5 USD") and
 * times (ISO 8601 or "Unix time N"). In a draft, the officer's entries in
 * the signed formats of the purchase agreement.
 */
export type CyberFormsV2TokenTerms = {
  exercisePrice?: string;
  exerciseMethod?: string;
  latestExpiry?: string;
  startBasis?: string;
  startDate?: string;
  period?: string;
  cliffPeriod?: string;
  cliffPercent?: string;
  interval?: string;
  calculation?: string;
  reserve?: string;
  premium?: string;
  /** The SAFTE's protocolUSDValuationAtTimeofInvestment. */
  protocolValuation?: string;
};

/** The first Endorsement stored for a Ledger Entry Token (index 0). */
export type CyberFormsFirstEndorsement = {
  /** Unix seconds. */
  timestamp: number;
  endorsee: string;
  agreementId: string;
  registry: string;
};

export type CyberFormsV2Certificate = {
  /**
   * The holder of record on the Ledger Entry Token's register. v2.1 also
   * names its `ownerAddress`.
   */
  holderOfRecord?: Opened<{ name: string; address?: string }>;
  /** unitsRepresented, formatted as U.S. dollars. */
  units?: string;
  /** The token's legalDetails. */
  legalDetails?: string;
  /** issuerUSDValuationAtTimeOfInvestment at issuance. */
  originalValuation?: string;
  originalLot?: { contract: string; tokenId: string };
  ledgerContract?: string;
  /** Notice contact in the agreement named by the issuance endorsement. */
  investorContact?: Opened<string>;
  /** customProvisions decoded from extensionData; "" when none. */
  customProvisions?: string;
  /** The token warrant, SAFT and SAFTE terms decoded from extensionData. */
  terms?: CyberFormsV2TokenTerms;
  /** v2.1: the token's first Endorsement, read after issuance. */
  firstEndorsement?: CyberFormsFirstEndorsement;
};

export type CyberFormsV2Evidence = {
  regulation: CyberFormsV2Regulation;
  /** The edition; v2.0 when absent. */
  edition?: "2.0" | "2.1";
  /** v2.1: the purchase agreement of the packet; V3.1 when absent. */
  purchaseAgreement?: "3.2";
  /** The registered full agreement; the SAFE packet when absent. */
  packet?: CyberFormsV2PacketKind;
  stage: CyberFormsV2Stage;
  /** "round": the finalizer is a RoundManager; "deal": a DealManager (direct ticket). */
  route: "round" | "deal";
  chainId: number;
  /** The Agreement Registry Smart Contract that stores the Registered Deal. */
  registry?: string;
  /** The finalizer recorded in the Registered Deal. */
  manager?: string;
  agreementId?: string;
  /** The CyberCorp Smart Contract and its variables. */
  company: {
    contract?: string;
    name?: string;
    type?: string;
    jurisdiction?: string;
    /** cyberCORPContactDetails. */
    contactDetails?: string;
  };
  /** The second party row of the Registered Deal, opened under the existing access rules. */
  investor?: Opened<CyberFormsV2Investor>;
  /** The legalDetails the Company recorded for the security. */
  legalDetails?: string;
  /** Unix seconds: the expiry recorded in the Registered Deal. */
  expiry?: number;
  /** v2.1: the Registered Deal records an `expiry` of zero (no Expiry Time). */
  noExpiry?: true;
  /** v2.1: the round identifier of the Round, for a round ticket. */
  roundId?: string;
  /** Unix seconds: the block timestamp of the finalization. */
  closingTime?: number;
  /** computeFee() of the finalizer for the Purchase Amount Tokens at the Closing. */
  platformFee?: { amount: string; decimals: number; symbol: string };
  /**
   * Before the Closing: the rate that computeFee() of the finalizer applies
   * now, as a percentage of the Purchase Amount Tokens ("1" for 1%).
   */
  feePercentage?: string;
  /** The U.S. dollar amount recorded in the Ledger Entry Token(s) at issuance. */
  purchaseAmount?: string;
  /** The certificate of the SAFE, SAFT or SAFTE. */
  certificate?: CyberFormsV2Certificate;
  /** The SAFE with token warrant packet only: the token warrant's certificate. */
  warrantCertificate?: CyberFormsV2Certificate;
  /** Draft only: the officer's entries, bound to the editor fields. */
  draft?: {
    governingJurisdiction?: string;
    disputeResolution?: string;
    /** The SAFE's cap, or the SAFTE's Post-Money Equity Valuation Cap. */
    postMoneyValuationCap?: string;
    /** The SAFT's cap. */
    protocolValuationCap?: string;
    expiry?: number;
    /** The SAFE's or SAFT's custom provisions. */
    provisions?: string;
    /** The token warrant's or SAFTE's custom provisions. */
    tokenProvisions?: string;
    /** The token warrant, SAFT or SAFTE terms. */
    terms?: CyberFormsV2TokenTerms;
  };
};

export class CyberFormsV2EvidenceError extends Error {}

export type Resolution =
  /**
   * `marked`: the resolver wrote code-term backticks into `text` around the
   * literals it names (`perToken`); a reader sets them as code terms.
   */
  | { kind: "value"; text: string; field?: string; marked?: true }
  | { kind: "future"; text: string; field?: string }
  | { kind: "confidential"; text: string }
  | { kind: "registered" };

const chains: Record<number, string> = {
  1: "Ethereum",
  8453: "Base",
  84532: "Base Sepolia",
  11155111: "Sepolia",
  42161: "Arbitrum One",
  324: "ZKsync Era",
  4663: "Robinhood Chain",
};
export function chainName(chainId: number) {
  return chains[chainId] ?? `the network with chain ID ${chainId}`;
}

/** The registry address that Section 5.2 names on every supported chain. */
export const cyberFormsV2RegistryAddress =
  "0xa9E808B8eCBB60Bb19abF026B5b863215BC4c134";

// Names of jurisdictions that read with "the".
const articled =
  /^(?:Cayman Islands|British Virgin Islands|Virgin Islands|Marshall Islands|Bahamas|Netherlands|United Kingdom|United States(?: of America)?|United Arab Emirates|Philippines|Czech Republic|Republic of .+|Isle of Man|Commonwealth of .+|State of .+|District of Columbia)$/i;
export function jurisdictionText(value: string) {
  const trimmed = value.trim();
  return articled.test(trimmed) ? `the ${trimmed}` : trimmed;
}

/** "Example Corp, a Delaware corporation"; a natural person is named alone. */
export function entityText(name: string, type?: string, jurisdiction?: string) {
  const kind = type?.trim() ?? "";
  if (!kind || /natural person|individual/i.test(kind) || !jurisdiction?.trim())
    return name.trim();
  const place = jurisdiction.trim();
  // "Limited Partnership" reads in lower case; an acronym ("LLC") keeps its case.
  const noun = kind
    .split(/\s+/)
    .map((word) =>
      word.length > 1 && word === word.toUpperCase()
        ? word
        : word.toLowerCase(),
    )
    .join(" ");
  const article = /^[aeiou]/i.test(place) ? "an" : "a";
  return `${name.trim()}, ${article} ${place} ${noun}`;
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
export function utcTime(seconds: number) {
  if (!Number.isSafeInteger(seconds) || seconds < 0)
    throw new CyberFormsV2EvidenceError("A recorded time is not valid.");
  const d = new Date(seconds * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}, ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`;
}

/** An exact 18-decimal U.S. dollar amount: "$20,000,000" or "$1,234.5". */
const groupThousands = (whole: string) =>
  whole.replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/**
 * A U.S. dollar amount as the natural view shows it: "$" and the exact
 * decimal value, grouped in thousands ("$1,234,567.5"). It accepts a plain
 * decimal, with or without "$", separators or a trailing "USD", and works
 * on the digits only, never through floating point. Any other text (an
 * officer's unfinished entry, a word) is returned as written.
 */
export function dollarText(text: string) {
  const plain = text
    .trim()
    .replace(/^\$\s*/, "")
    .replace(/\s*USD$/i, "")
    .replace(/,/g, "");
  if (!/^\d+(\.\d+)?$/.test(plain)) return text;
  const [whole, fraction] = plain.split(".");
  const grouped = groupThousands(whole!);
  return `$${fraction ? `${grouped}.${fraction}` : grouped}`;
}

/** An 18-decimal certificate value as dollars. */
export function usdText(value: bigint) {
  return dollarText(formatUnits(value, 18));
}

/**
 * Groups, in recorded text such as the signing record, each amount marked as
 * money: after "$", or before "USD", "USDC" or "USDG". Other numbers (chain
 * IDs, times, identifiers) stay as written.
 */
export function groupMoneyAmounts(text: string) {
  return text
    .replace(/\$\d+(?:\.\d+)?\b/g, (amount) => dollarText(amount))
    .replace(
      /(?<![\d.,$])(\d+)((?:\.\d+)?)(?= USD[CG]?\b)/g,
      (_, whole: string, fraction: string) => groupThousands(whole) + fraction,
    );
}

export function tokenAmount(fee: {
  amount: string;
  decimals: number;
  symbol: string;
}) {
  if (!/^[0-9]+$/.test(fee.amount))
    throw new CyberFormsV2EvidenceError("The platform fee is not valid.");
  const [whole, fraction] = formatUnits(BigInt(fee.amount), fee.decimals).split(
    ".",
  );
  const grouped = (whole ?? "0").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${fraction ? `${grouped}.${fraction}` : grouped} ${fee.symbol}`;
}

/** A labeled value in a legalDetails string; a label recorded twice with different values conflicts. */
export function legalDetailsLabel(details: string | undefined, label: string) {
  if (details === undefined) return undefined;
  const values = new Set(
    details
      .split(/\\n|[|\r\n]/)
      .map((term) => term.trim())
      .filter((term) => term.startsWith(`${label}:`))
      .map((term) => term.slice(label.length + 1).trim()),
  );
  if (values.size > 1)
    throw new CyberFormsV2EvidenceError(
      `The recorded legal details give two values for “${label}”.`,
    );
  const [value] = values;
  return value || undefined;
}

const futureLabels: Record<CyberFormsV2ReferenceKey, string> = {
  registryContract: "Agreement Registry",
  dealFinalized: "Closing",
  closingTime: "Closing Time",
  companyIdentity: "Company",
  corpContract: "CyberCorp contract",
  dealManager: "Deal Manager contract",
  chain: "Blockchain",
  disputeCurrent: "Dispute resolution procedure",
  disputeSelection: "Dispute resolution method",
  expiryTime: "Expiry Time",
  securityLaw: "Governing law",
  investorIdentity: "Investor",
  companyContact: "Company notice contact",
  investorDealContact: "Investor notice contact",
  platformFee: "Platform Fee",
  purchaseAmount: "Purchase Amount",
  agreementId: "Registered Deal",
  registeredValues: "Registered Deal Data",
  round: "Round",
  roundManager: "Round Manager contract",
  holderOfRecord: "Investor",
  certificateCompany: "Company",
  certificateCorpContract: "CyberCorp contract",
  originalLot: "Original Ledger Entry Token",
  certificateUnits: "Purchase Amount",
  certificateValuation: "Post-Money Valuation Cap",
  certificateLaw: "Governing law",
  investorContact: "Investor notice contact",
  warrantLaw: "Governing law",
  exercisePrice: "Exercise Price",
  exerciseMethod: "Exercise Price Method",
  latestExpiry: "Latest Expiration Time",
  calculation: "Token Calculation Method",
  reserve: "Token Minimum Company Reserve",
  premium: "Token Valuation Premium",
  cliffPercent: "Unlocking Cliff Percentage",
  cliffPeriod: "Unlocking Cliff Period",
  interval: "Unlocking Interval Type",
  period: "Unlocking Period",
  unlockStart: "Unlocking Start Time",
  protocolValuationCap: "Protocol Valuation Cap",
  protocolValuation: "Protocol Valuation",
  equityValuationCap: "Post-Money Equity Valuation Cap",
  priorLot: "Prior Ledger Entry Token",
  issueDate: "Issue Date",
  acquisitionAgreement: "Acquisition Agreement",
  originalHolder: "Original Holder",
  originalUnits: "Original Units",
};

export function futureMarker(key: CyberFormsV2ReferenceKey) {
  return `[${futureLabels[key]}]`;
}

/**
 * A recorded time in UTC words. It accepts Unix seconds, an ISO 8601 or RFC
 * 1123 date (the app's decoders and the signed purchase terms) and returns
 * any other text, such as "Unix time N" beyond the calendar range, as written.
 */
export function timeText(text: string) {
  const trimmed = text.trim();
  if (/^\d+$/.test(trimmed)) {
    const seconds = Number(trimmed);
    return Number.isSafeInteger(seconds) ? utcTime(seconds) : text;
  }
  const ms = Date.parse(trimmed);
  return Number.isNaN(ms) || ms < 0 || /^Unix time/i.test(trimmed)
    ? text
    : utcTime(Math.floor(ms / 1000));
}

/** A count of intervals: "48" from "48", "48 months" or "48  months". */
export function intervalCount(text: string) {
  const match = /^\s*0*(\d+)(?:\s+[a-z]+)?\s*$/i.exec(text);
  return match ? match[1]! : text;
}

/** A percentage stored with 4-decimal precision: "25%" from "25" or "25%". */
export function percentText(text: string) {
  const trimmed = text.trim();
  return /^\d+(?:\.\d+)?$/.test(trimmed) ? `${trimmed}%` : text;
}

/** A multiplier stored with 4-decimal precision: "1.5" from "1.5" or "1.5×". */
export function multiplierText(text: string) {
  return text.trim().replace(/\s*[×x]$/i, "");
}

// The form's and the decoders' names for an enum value, mapped to the value
// that v2.1 names. The SAFT and SAFTE extensions render the stored
// `tokenWarrantTime` as `agreementExecutionTime` and `agreementDateTime`
// (decisions A8); the record stores `tokenWarrantTime`.
const enumNames: Readonly<Record<string, string>> = {
  byBlock: "blockly",
  bySeconds: "secondly",
  safteFixedEquityProRataToCompanyReserve: "equityProRataToCompanyReserve",
  agreementDateTime: "tokenWarrantTime",
  agreementExecutionTime: "tokenWarrantTime",
};
function enumName(value: string) {
  return Object.hasOwn(enumNames, value) ? enumNames[value]! : value;
}

const zeroId = /^0x0{64}$/i;
const sameHex = (a: string | undefined, b: string | undefined) =>
  !!a && !!b && a.toLowerCase() === b.toLowerCase();

/**
 * v2.1: whether a certificate's first Endorsement records the original
 * issuance under this purchase agreement (its `agreementId` and registry).
 * Then the Ledger Entry Token has no Prior Ledger Entry Token and its
 * Acquisition Agreement is this agreement. A buyer's lot, a replacement or
 * a token without that record is not resolved: those terms keep their
 * registered words.
 */
function issuedUnderThisAgreement(
  evidence: CyberFormsV2Evidence,
  certificate: CyberFormsV2Certificate | undefined,
) {
  const first = certificate?.firstEndorsement;
  return (
    !!first &&
    !zeroId.test(first.agreementId) &&
    sameHex(first.agreementId, evidence.agreementId) &&
    (!evidence.registry || sameHex(first.registry, evidence.registry))
  );
}

const governingLaw = (evidence: CyberFormsV2Evidence) =>
  legalDetailsLabel(evidence.legalDetails, "Governing law");
const disputeSelection = (evidence: CyberFormsV2Evidence) =>
  legalDetailsLabel(evidence.legalDetails, "Dispute resolution method");

function disputeProcedure(selection: string) {
  if (/^(?:Binding Arbitration|bindingArbitration)$/.test(selection))
    return "the dispute resolution procedures set forth on Exhibit B";
  if (/^(?:Court Resolution|courtResolution)$/.test(selection))
    return "the dispute resolution procedures set forth on Exhibit C";
  return "the dispute resolution procedure that the Dispute Resolution Selection sets forth or refers to";
}

/** Where a reference stands, and its registered words. */
export type ReferenceContext = {
  /**
   * The instrument whose block the reference stands in: a certificate
   * reference reads that instrument's certificate (the token warrant's in
   * the warrant's block). A purchase agreement reference passes none.
   */
  instrument?: CyberFormsV2Instrument;
  /** The registered words of the reference, without code-term marks. */
  registered?: string;
};

/**
 * Resolves one reference of a v2 text. A missing value is a future value
 * before the Closing and refuses the completed copy; conflicting evidence
 * always refuses. In v2.1, a term that the token's history determines (the
 * Prior Ledger Entry Token, the Issue Time, the Original Holder, the
 * Acquisition Agreement) keeps its registered words whenever that history is
 * not read as an original issuance under this agreement.
 */
export function resolveCyberFormsV2Reference(
  key: CyberFormsV2ReferenceKey,
  input: CyberFormsV2Evidence,
  context: ReferenceContext = {},
): Resolution {
  const { instrument } = context;
  const evidence =
    instrument === "warrant"
      ? { ...input, certificate: input.warrantCertificate }
      : input;
  const { stage, company, draft } = evidence;
  const value = (text: string | undefined, field?: string): Resolution => {
    if (text?.trim())
      return field && stage === "draft"
        ? { kind: "value", text, field }
        : { kind: "value", text };
    if (stage === "completed")
      throw new CyberFormsV2EvidenceError(
        `The completed agreement is missing its ${futureLabels[key]}.`,
      );
    return field && stage === "draft"
      ? { kind: "future", text: futureMarker(key), field }
      : { kind: "future", text: futureMarker(key) };
  };
  const at = (address: string | undefined, contract: string) =>
    address
      ? `the ${contract} instance at ${address} on ${chainName(evidence.chainId)}`
      : undefined;
  const law = () => {
    const recorded = governingLaw(evidence);
    const certificate = legalDetailsLabel(
      evidence.certificate?.legalDetails,
      "Governing law",
    );
    if (recorded && certificate && recorded !== certificate)
      throw new CyberFormsV2EvidenceError(
        "The purchase agreement and the certificate record different governing laws.",
      );
    const text = recorded ?? certificate ?? draft?.governingJurisdiction;
    return value(text && jurisdictionText(text), "governingJurisdiction");
  };
  if (evidence.edition === "2.1") {
    const resolved = resolveV21(key, evidence, context, value);
    if (resolved) return resolved;
  }
  switch (key) {
    case "warrantLaw":
    case "exercisePrice":
    case "exerciseMethod":
    case "latestExpiry":
    case "calculation":
    case "reserve":
    case "premium":
    case "cliffPercent":
    case "cliffPeriod":
    case "interval":
    case "period":
    case "unlockStart":
    case "protocolValuationCap":
    case "protocolValuation":
    case "equityValuationCap":
    case "priorLot":
    case "issueDate":
    case "acquisitionAgreement":
    case "originalHolder":
    case "originalUnits":
    // Token warrant, SAFT and SAFTE terms and the v2.1 token history: the
    // v2.0 SAFE has none of them; resolveV21 reads them for v2.1.
    case "dealFinalized":
    case "registeredValues":
    case "round":
      // Rules for finding a record, not values: the registered words read correctly.
      return { kind: "registered" };
    case "registryContract":
      return value(
        `the Smart Contract at address ${evidence.registry ?? cyberFormsV2RegistryAddress} on ${chainName(evidence.chainId)}`,
      );
    case "chain":
      return value(chainName(evidence.chainId));
    case "agreementId":
      // Before the offer is posted there is no record to name. The draft and
      // the reviews read the definition's own words, which say which record
      // it will be; a completed copy needs the recorded ID.
      if (!evidence.agreementId && stage !== "completed")
        return { kind: "registered" };
      return value(
        evidence.agreementId &&
          `the record with agreement ID ${evidence.agreementId} in the Agreement Registry Smart Contract`,
      );
    case "closingTime":
      // Before the Closing there is no block to time. The draft and the
      // reviews read the definition's own words; a completed copy needs the
      // recorded time.
      if (evidence.closingTime === undefined && stage !== "completed")
        return { kind: "registered" };
      return value(
        evidence.closingTime === undefined
          ? undefined
          : utcTime(evidence.closingTime),
      );
    case "expiryTime": {
      const expiry = evidence.expiry ?? draft?.expiry;
      return value(expiry === undefined ? undefined : utcTime(expiry));
    }
    case "companyIdentity":
    case "certificateCompany":
      return value(
        company.name &&
          entityText(company.name, company.type, company.jurisdiction),
        "companyName",
      );
    case "corpContract":
    case "certificateCorpContract":
      return value(at(company.contract, "CyberCorp.sol"));
    case "dealManager":
    case "roundManager": {
      const mine = key === "dealManager" ? "deal" : "round";
      if (evidence.route !== mine)
        return {
          kind: "value",
          text: `none, as the Registered Deal records the ${mine === "deal" ? "Round" : "Deal"} Manager Smart Contract as its finalizer`,
        };
      return value(
        at(
          evidence.manager,
          mine === "deal" ? "DealManager.sol" : "RoundManager.sol",
        ),
      );
    }
    case "disputeSelection":
      return value(
        disputeSelection(evidence) ?? draft?.disputeResolution,
        "disputeResolution",
      );
    case "disputeCurrent": {
      const selection = disputeSelection(evidence) ?? draft?.disputeResolution;
      return value(
        selection && disputeProcedure(selection),
        "disputeResolution",
      );
    }
    case "securityLaw":
    case "certificateLaw":
      return law();
    case "investorIdentity": {
      const investor = evidence.investor;
      if (investor === "confidential")
        return {
          kind: "confidential",
          text: "the Investor recorded confidentially",
        };
      return value(
        investor?.name &&
          entityText(
            investor.name,
            investor.investorType,
            investor.investorJurisdiction,
          ),
        "investorName",
      );
    }
    case "investorDealContact": {
      const investor = evidence.investor;
      if (investor === "confidential")
        return {
          kind: "confidential",
          text: "notice contact recorded confidentially",
        };
      return value(investor?.contactDetails, "investorContact");
    }
    case "companyContact":
      return value(company.contactDetails, "companyContact");
    case "platformFee": {
      if (evidence.platformFee) return value(tokenAmount(evidence.platformFee));
      // Before the Closing no amount exists. Where the app read the rate
      // that computeFee() of the finalizer applies now, the copy states that
      // rate. Like every other value of a draft, it is the present value.
      if (!evidence.feePercentage || stage === "completed")
        return value(undefined);
      return {
        kind: "value",
        text: `${evidence.feePercentage}% of the Purchase Amount Tokens`,
      };
    }
    case "purchaseAmount":
      return value(
        evidence.purchaseAmount && dollarText(evidence.purchaseAmount),
        "purchaseAmount",
      );
    case "certificateUnits": {
      // A ticket's new certificate represents one unit for each dollar of the
      // amount the officer enters, so its draft reads that amount.
      const units =
        evidence.certificate?.units ??
        (stage === "draft" ? evidence.purchaseAmount : undefined);
      return value(units && dollarText(units), "purchaseAmount");
    }
    case "certificateValuation": {
      // The cap label that new SAFE certificates carry (#2915); a lot issued
      // before the label falls back to the Original Ledger Entry Token.
      const details =
        evidence.certificate?.legalDetails ?? evidence.legalDetails;
      const cap =
        details === undefined
          ? ({ status: "absent" } as const)
          : readPostMoneyValuationCap(details);
      if (cap.status === "malformed")
        throw new CyberFormsV2EvidenceError(
          `The recorded valuation cap cannot be read: ${cap.reason}`,
        );
      const fallback =
        evidence.certificate?.originalValuation ?? draft?.postMoneyValuationCap;
      return value(
        cap.status === "present"
          ? usdText(cap.value)
          : fallback && dollarText(fallback),
        "valuation",
      );
    }
    case "holderOfRecord": {
      const holder = evidence.certificate?.holderOfRecord;
      if (holder === "confidential")
        return {
          kind: "confidential",
          text: "the holder of record recorded confidentially",
        };
      return value(holder?.name);
    }
    case "originalLot": {
      const lot = evidence.certificate?.originalLot;
      return value(
        lot &&
          `Ledger Entry Token ${lot.tokenId} of the Smart Contract at ${lot.contract} on ${chainName(evidence.chainId)}`,
      );
    }
    case "investorContact": {
      const contact = evidence.certificate?.investorContact;
      if (contact === "confidential")
        return {
          kind: "confidential",
          text: "notice contact recorded confidentially",
        };
      return value(contact, "investorContact");
    }
  }
}

type Value = (text: string | undefined, field?: string) => Resolution;

/**
 * The v2.1 meanings that differ from v2.0, and the v2.1 terms that v2.0 does
 * not have. Returns undefined where the v2.0 resolution is right for the
 * v2.1 words.
 */
function resolveV21(
  key: CyberFormsV2ReferenceKey,
  evidence: CyberFormsV2Evidence,
  { registered }: ReferenceContext,
  value: Value,
): Resolution | undefined {
  const { stage, draft } = evidence;
  const certificate = evidence.certificate;
  const original = issuedUnderThisAgreement(evidence, certificate);
  const terms = stage === "draft" ? draft?.terms : certificate?.terms;
  // A literal the resolver names is a code term; anything else it reads
  // (an officer's unfinished entry) shows as written.
  const literal = (text: string) =>
    /^[A-Za-z][A-Za-z0-9]*$/.test(text) ? `\`${text}\`` : text;
  // The reader sets the marks as code terms, or drops them where the value
  // is bound to an editor field.
  const marked = (resolution: Resolution): Resolution =>
    resolution.kind === "value" ? { ...resolution, marked: true } : resolution;
  const term = (
    name: keyof CyberFormsV2TokenTerms,
    format: (text: string) => string,
    field?: string,
  ) => {
    const recorded = terms?.[name]?.trim();
    return marked(value(recorded ? format(recorded) : undefined, field));
  };
  const enumValue = (text: string) => `the value ${literal(enumName(text))}`;
  // A cap that the certificate's legalDetails label records. Without the
  // label, a completed copy reads `issuerUSDValuationAtTimeOfInvestment`
  // only for an original issuance (otherwise the cap of the Prior Ledger
  // Entry Token governs, which is not read); a review reads the offered
  // valuation and a draft the officer's entry, as v2.0 does.
  const cap = (
    read: (details: string) => ValuationCapReading,
    entry: string | undefined,
  ) => {
    const details = certificate?.legalDetails ?? evidence.legalDetails;
    const reading: ValuationCapReading =
      details === undefined ? { status: "absent" } : read(details);
    if (reading.status === "malformed")
      throw new CyberFormsV2EvidenceError(
        `The recorded valuation cap cannot be read: ${reading.reason}`,
      );
    if (reading.status === "present")
      return value(usdText(reading.value), "valuation");
    if (stage === "completed" && !original)
      return { kind: "registered" } as const;
    const fallback = certificate?.originalValuation ?? entry;
    return value(fallback && dollarText(fallback), "valuation");
  };
  switch (key) {
    case "chain":
      return value(
        `${chainName(evidence.chainId)} (chain ID ${evidence.chainId})`,
      );
    case "agreementId":
      // As v2.0: no record to name before the offer is posted.
      if (!evidence.agreementId && evidence.stage !== "completed")
        return { kind: "registered" };
      return marked(
        value(
          evidence.agreementId &&
            `the record stored in the Agreement Registry Smart Contract under the \`contractId\` value ${evidence.agreementId}`,
        ),
      );
    case "round":
      return evidence.route === "round" && evidence.roundId
        ? {
            kind: "value",
            text: `the offering by the Company recorded in the Round Manager Smart Contract under round identifier ${evidence.roundId}, on terms that refer to the Agreement Template`,
          }
        : { kind: "registered" };
    case "expiryTime":
      // "if any … if that value is not zero": a recorded zero means none.
      if (evidence.noExpiry && stage !== "draft")
        return marked({
          kind: "value",
          text: "none, as the `expiry` variable of the Registered Deal is zero",
        });
      return undefined;
    case "holderOfRecord": {
      const holder = certificate?.holderOfRecord;
      if (holder === "confidential")
        return {
          kind: "confidential",
          text: "the holder of record recorded confidentially",
        };
      return value(
        holder?.name &&
          (holder.address
            ? `${holder.name} (holder of record address ${holder.address})`
            : holder.name),
      );
    }
    case "certificateValuation":
      return cap(readPostMoneyValuationCap, draft?.postMoneyValuationCap);
    case "protocolValuationCap":
      return cap(readProtocolValuationCap, draft?.protocolValuationCap);
    case "equityValuationCap":
      return cap(readPostMoneyEquityValuationCap, draft?.postMoneyValuationCap);
    case "warrantLaw": {
      // The token warrant's own legalDetails, as its definition reads.
      const recorded =
        legalDetailsLabel(certificate?.legalDetails, "Governing law") ??
        (stage === "draft" ? draft?.governingJurisdiction : undefined);
      return value(
        recorded && jurisdictionText(recorded),
        "governingJurisdiction",
      );
    }
    case "priorLot":
      return original
        ? marked({
            kind: "value",
            text: "that other Ledger Entry Token; the Ledger Entry Token has none, as its first `Endorsement` records its original issuance under the Cyber-Securities Purchase Agreement",
          })
        : { kind: "registered" };
    case "issueDate":
      return original
        ? {
            kind: "value",
            text: utcTime(certificate!.firstEndorsement!.timestamp),
          }
        : { kind: "registered" };
    case "acquisitionAgreement": {
      if (!original) return { kind: "registered" };
      const first = certificate!.firstEndorsement!;
      return {
        kind: "value",
        text: `the agreement recorded under agreement ID ${first.agreementId} in the agreement registry at ${first.registry} on ${chainName(evidence.chainId)}, being the Cyber-Securities Purchase Agreement under which the Company issued the Ledger Entry Token`,
      };
    }
    case "originalHolder": {
      const holder = certificate?.holderOfRecord;
      if (!original || !holder) return { kind: "registered" };
      const endorsee = certificate!.firstEndorsement!.endorsee;
      if (holder === "confidential")
        return {
          kind: "confidential",
          text: `the person recorded confidentially in the first Endorsement (blockchain address ${endorsee})`,
        };
      return {
        kind: "value",
        text: `${holder.name} (blockchain address ${endorsee})`,
      };
    }
    case "originalUnits":
      return original && certificate?.units
        ? { kind: "value", text: dollarText(certificate.units) }
        : { kind: "registered" };
    case "investorContact": {
      // Limb (a), a written notice, is not a record: its words stay. Limb
      // (b) reads the Acquisition Agreement, which for an original issuance
      // is this agreement and its signed notice contact.
      const contact = certificate?.investorContact;
      const limb = registered?.match(
        /^([\s\S]*\(b\) if the \w+ has given no such notice)[\s\S]*$/,
      )?.[1];
      if (!original || !contact || !limb) return { kind: "registered" };
      return contact === "confidential"
        ? {
            kind: "confidential",
            text: `${limb}, the notice contact recorded confidentially in the Acquisition Agreement`,
          }
        : { kind: "value", text: `${limb}, ${contact}` };
    }
    case "exercisePrice":
      return term(
        "exercisePrice",
        (text) => `the value ${dollarText(text)}`,
        "exercisePrice",
      );
    case "exerciseMethod":
      return term("exerciseMethod", enumValue, "exerciseMethod");
    case "latestExpiry":
      return term("latestExpiry", (text) => `the value ${timeText(text)}`);
    case "calculation":
      return term("calculation", enumValue, "calculation");
    case "reserve":
      return term(
        "reserve",
        (text) => `the value ${percentText(text)}`,
        "reserve",
      );
    case "premium":
      return term(
        "premium",
        (text) => `the value ${multiplierText(text)}`,
        "premium",
      );
    case "cliffPercent":
      return term(
        "cliffPercent",
        (text) => `the value ${percentText(text)}`,
        "cliffPercent",
      );
    case "cliffPeriod":
      return term(
        "cliffPeriod",
        (text) => `the value ${intervalCount(text)}`,
        "cliffPeriod",
      );
    case "interval":
      return term("interval", enumValue, "interval");
    case "period":
      return term(
        "period",
        (text) => `the value ${intervalCount(text)}`,
        "period",
      );
    case "unlockStart": {
      const basis = terms?.startBasis?.trim();
      if (!basis) return value(undefined, "startBasis");
      const name = enumName(basis);
      // The meaning the registered words give that value, such as "for the
      // Issue Time" after `tokenWarrantTime`.
      const meaning = registered?.match(
        new RegExp(
          `\\b${name}\\b(?:, which [^,]+,)? (for [^,)]+?)(?:,| or |\\))`,
        ),
      )?.[1];
      const start = terms?.startDate?.trim();
      return marked(
        value(
          `the value ${literal(name)}${meaning ? `, ${meaning},` : ""} and ${start ? `the start time ${timeText(start)}` : "no separate start time"}`,
          "startBasis",
        ),
      );
    }
    case "protocolValuation":
      return term("protocolValuation", dollarText, "protocolValuationEvidence");
    default:
      return undefined;
  }
}

type Part =
  | string
  | { text: string; future: true }
  | { text: string; code: true }
  | { text: string; style: PartStyle }
  | { field: string; text: string; placeholder?: true };

/**
 * The words of an edition string. A code term (marked with backticks in the
 * source) is its own part, which readers set in a monospace face; the words
 * never show the backticks. A v2.0 string has no code terms.
 */
function words(value: string): Part[] {
  return parseCodeTerms(value).map((segment) =>
    segment.code ? { text: segment.text, code: true } : segment.text,
  );
}

function runs(
  text: CyberFormsV2Inline[],
  evidence: CyberFormsV2Evidence,
  instrument?: CyberFormsV2Instrument,
) {
  return text.flatMap((run): Part[] => {
    if (typeof run === "string") return words(run);
    // The edition sets these words as a defined term, in italics or in bold.
    // A code term inside them keeps its own face.
    const styled = (value: string, style: PartStyle) =>
      words(value).map((part) =>
        typeof part === "string" ? { text: part, style } : part,
      );
    if ("defined" in run) return styled(run.defined, "defined");
    if ("italic" in run) return styled(run.italic, "italic");
    if ("bold" in run) return styled(run.bold, "bold");
    const resolved = resolveCyberFormsV2Reference(run.reference, evidence, {
      instrument,
      registered: stripCodeTerms(run.registered),
    });
    if (resolved.kind === "registered") return words(run.registered);
    if (resolved.kind === "future")
      return [
        resolved.field
          ? draftTerm(resolved.field, { text: resolved.text, future: true })
          : { text: resolved.text, future: true },
      ];
    if (resolved.kind === "value" && resolved.field)
      return [
        draftTerm(
          resolved.field,
          resolved.marked ? stripCodeTerms(resolved.text) : resolved.text,
        ),
      ];
    if (resolved.kind === "value" && resolved.marked)
      return words(resolved.text);
    return [resolved.text];
  });
}

function paragraph(
  parts: Part[],
  heading = false,
): ReturnType<typeof financingParagraph> {
  // Join adjacent literal words so a paragraph reads as one run.
  const joined: Part[] = [];
  for (const part of parts) {
    const last = joined.at(-1);
    if (typeof part === "string" && typeof last === "string")
      joined[joined.length - 1] = last + part;
    else if (part !== "") joined.push(part);
  }
  // Every paragraph of a v2 edition carries `styleParts`, also when it marks
  // no words. A reader then takes the style of the words from the edition
  // and not from the wording.
  const made = financingParagraph(joined, heading);
  return { ...made, styleParts: made.styleParts ?? {} };
}

/**
 * `offset` is the index of `blocks[0]` in the whole packet. Each paragraph
 * records the packet index of the block it reads (`source`), which is also
 * the block's index in the position table of the registered PDF.
 */
function readBlocks(
  blocks: CyberFormsV2Block[],
  evidence: CyberFormsV2Evidence,
  instrument: CyberFormsV2Instrument | undefined,
  offset: number,
) {
  const v21 = evidence.edition === "2.1";
  const out: (ReturnType<typeof paragraph> & { source?: number })[] = [];
  let read = 0;
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i]!;
    const source = offset + i;
    switch (block.kind) {
      case "pagebreak":
        break;
      case "title":
      case "subtitle":
      case "heading":
        out.push(paragraph(words(block.text), true));
        break;
      case "running":
        out.push(paragraph(words(block.text)));
        break;
      case "exhibit":
        out.push(
          paragraph(words(block.label), true),
          paragraph(words(block.title), true),
        );
        break;
      case "article": {
        const next = blocks[i + 1];
        // Each instrument's Custom Provisions article shows the provisions
        // recorded on that instrument's own certificate (v2.0: the SAFE's).
        const provisionsArticle = v21
          ? !!instrument &&
            /^custom provisions$/i.test(stripCodeTerms(block.title))
          : block.title === "Custom Provisions";
        if (provisionsArticle && next?.kind === "paragraph") {
          const own = instrument ?? "safe";
          // The officer enters the token warrant's and the SAFTE's
          // provisions with the token terms; the SAFE's and SAFT's with the
          // security.
          const field =
            own === "warrant" || own === "safte"
              ? "tokenProvisions"
              : "provisions";
          const certificate =
            own === "warrant"
              ? evidence.warrantCertificate
              : evidence.certificate;
          const recorded =
            evidence.stage === "draft"
              ? (evidence.draft?.[field] ?? "")
              : certificate?.customProvisions;
          // An empty value omits the section; an unread value keeps the
          // registered pointer (the shared rule for every financing edition).
          const body = readInstrumentProvisions(
            "extension",
            cyberFormsInstrumentNames[own],
            recorded ?? null,
          )[1]?.content[0];
          i++;
          if (body === undefined) break;
          out.push(
            paragraph([`${block.number}. `, ...words(block.title)], true),
          );
          out.push(
            evidence.stage === "draft"
              ? financingParagraph([draftTerm(field, String(body))])
              : paragraph([String(body)]),
          );
          break;
        }
        out.push(paragraph([`${block.number}. `, ...words(block.title)], true));
        break;
      }
      case "section":
        out.push(
          paragraph([
            `${block.number} `,
            ...(block.caption
              ? [...words(block.caption), block.text ? " " : ""]
              : []),
            ...(block.text ? runs(block.text, evidence, instrument) : []),
          ]),
        );
        break;
      case "item":
        out.push(
          paragraph([
            ...words(block.label),
            " ",
            ...runs(block.text, evidence, instrument),
          ]),
        );
        break;
      case "paragraph":
      case "legend":
        out.push(paragraph(runs(block.text, evidence, instrument)));
        break;
      case "row":
        out.push(
          paragraph([
            block.cells.map((cell) => stripCodeTerms(cell.trim())).join("  "),
          ]),
        );
        break;
    }
    for (; read < out.length; read++) out[read]!.source = source;
  }
  return out;
}

/** The words after "Cyber-Securities Purchase Agreement V3.1" or "V3.2". */
const packetTitles: Record<CyberFormsV2PacketKind, string> = {
  safe: " and SAFE v2.1",
  safe_tw: ", SAFE v2.1 and Token Warrant v2.1",
  saft: " and SAFT v2.1",
  safte: " and SAFTE v2.1",
};

/** A v2 packet with its values in place, in the shared financing paragraph model. */
export function conformedCyberFormsV2(evidence: CyberFormsV2Evidence) {
  const packet = evidence.packet ?? "safe";
  const v21 = evidence.edition === "2.1";
  if (!v21 && packet !== "safe")
    throw new CyberFormsV2EvidenceError(
      "The natural v2.0 reading covers the SAFE packet only.",
    );
  const purchaseAgreement = evidence.purchaseAgreement ?? "3.1";
  const publication = v21
    ? cyberFormsV21InstrumentEditions.find(
        (entry) =>
          entry.purchaseAgreement === purchaseAgreement &&
          entry.packet === packet &&
          entry.regulation === evidence.regulation,
      )!.publication
    : cyberFormsV2Editions.find(
        (entry) => entry.regulation === evidence.regulation,
      )!.publication;
  // Each instrument's references resolve against its own certificate.
  const parts = v21
    ? (purchaseAgreement === "3.2" ? cyberFormsV22 : cyberFormsV21).packetParts(
        packet,
        evidence.regulation,
      )
    : cyberFormsV2PacketParts("safe", evidence.regulation);
  let offset = 0;
  const paragraphs = parts.flatMap((part) => {
    const read = readBlocks(part.blocks, evidence, part.instrument, offset);
    offset += part.blocks.length;
    return read;
  });
  return {
    title: v21
      ? `Cyber-Securities Purchase Agreement V${purchaseAgreement}${packetTitles[packet]} (${evidence.regulation})`
      : `Cyber-Securities Purchase Agreement V3.0 and SAFE v2.0 (${evidence.regulation})`,
    uri: publication ? `ipfs://${publication.cid}` : "",
    identification:
      evidence.stage === "draft"
        ? `Draft for review. These terms update as you edit the ${evidence.route === "round" ? "round" : "ticket"}.`
        : [
            evidence.agreementId
              ? `Agreement ${evidence.agreementId} on ${chainName(evidence.chainId)}.`
              : `${evidence.route === "round" ? "Round" : "Offer"} on ${chainName(evidence.chainId)}.`,
            publication
              ? ""
              : "This edition is not yet published or registered.",
          ]
            .filter(Boolean)
            .join(" "),
    paragraphs,
  };
}
