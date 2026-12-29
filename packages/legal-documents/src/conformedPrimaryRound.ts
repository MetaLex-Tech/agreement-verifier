import acePaper from "../templates/primary-round/ace-safe-v1.json";
import aceV2Paper from "../templates/primary-round/ace-safe-v2.json";
import purchase16 from "../templates/primary-round/purchase-agreement-v1.6.json";
import purchaseAgreement from "../templates/primary-round/safe-purchase-agreement-v1.3.json";
import regD from "../templates/primary-round/safe-reg-d-v1.3.json";
import regS from "../templates/primary-round/safe-reg-s-v1.3.json";
import safe16 from "../templates/primary-round/safe-v1.6.json";
import legacySaft from "../templates/primary-round/saft-v1.3.json";
import saft16 from "../templates/primary-round/saft-v1.6.json";
import safteExhibit from "../templates/primary-round/safte-v1.3.json";
import safte16 from "../templates/primary-round/safte-v1.6.json";
import warrantExhibit from "../templates/primary-round/token-warrant-v1.3.json";
import warrant16 from "../templates/primary-round/token-warrant-v1.6.json";
import { type AceInstrumentTerm, readAceTerm } from "./aceInstrumentTerms";
import { type AgreementNode, renderReferences } from "./agreementReferences";
import { certificateLegendParagraphs } from "./certificateLegendParagraphs";
import {
  type CyberFormsV2Certificate,
  type CyberFormsV2Evidence,
  type CyberFormsV2TokenTerms,
  conformedCyberFormsV2,
  dollarText,
  groupMoneyAmounts,
} from "./conformedCyberFormsV2";
import { cyberFormsV2CertificateRefusal } from "./cyberFormsV2Editions";
import {
  type CyberFormsPaper,
  verifyCyberFormsPaper,
} from "./cyberFormsV21Editions";
import { draftTerm, financingParagraph } from "./draftFinancingFields";
import {
  type InstrumentDefinition,
  readInstrumentDefinition,
} from "./instrumentPartyDefinitions";
import {
  instrumentPrecision,
  isInstrumentPrecision,
} from "./instrumentPrecision";
import { readInstrumentProvisions } from "./instrumentProvisions";
import { instrumentPurchaseAmount } from "./instrumentPurchaseAmount";
import type { NegotiatedClause } from "./negotiatedClause";
import { withNegotiatedDealData } from "./negotiatedDealData";
import { negotiatedEdition } from "./negotiatedEdition";
import { readableCertificateTerms } from "./readableCertificateTerms";
import {
  readTokenInstrumentDefinition,
  type TokenInstrumentDefinition,
} from "./tokenInstrumentDefinitions";
import {
  signedWarrantSummary,
  signedWarrantValues,
  type TokenWarrantTerms,
  type WarrantPair,
  warrantDocumentTerms,
  warrantGlobalFields,
} from "./tokenWarrantTerms";
import { readWarrantExerciseNotice } from "./warrantExerciseNotice";

export type { WarrantPair } from "./tokenWarrantTerms";

import {
  instrumentCompanyDefinition,
  isCompanyDefinition,
} from "./instrumentCompany";
import { readPrimaryDefinitionSection } from "./primaryDefinedTerms";
import {
  primaryFundingSections,
  readPrimaryFundingParagraph,
} from "./primaryFundingReferences";
import { readPrimaryPartySection } from "./primaryPartySection";
import {
  readPurchaseNotices,
  registeredBlockchainNotices,
  registeredPurchaseExhibits,
  registeredPurchaseProvisions,
  registeredSecuritiesExhibit,
} from "./primaryPurchaseReferences";
import {
  naturalSafeRegistration,
  primarySafeRegistration,
} from "./primarySafeRegistration";
import {
  type SafteTerms,
  safteDocumentTerms,
  safteGlobalFields,
  saftGlobalFields,
  signedSafteTerms,
  signedSafteValues,
  signedSaftValues,
  signedUnlockSummary,
  type TokenUnlockTerms,
  unlockDocumentTerms,
} from "./safteTerms";

const globalFields = [
  "purchaseAmount",
  "postMoneyValuationCap",
  "expirationTime",
  "governingJurisdiction",
  "disputeResolution",
];
const partyFields = [
  "name",
  "evmAddress",
  "contactDetails",
  "investorType",
  "investorJurisdiction",
];

type InstrumentPassage = AceInstrumentTerm | MechanismPassage;
type MechanismPassage = {
  mechanism: AgreementNode<string>[];
  evidence?: string;
};
type InstrumentParagraph =
  | string
  | InstrumentDefinition
  | InstrumentPassage
  | TokenInstrumentDefinition;

export { isInstrumentProvisionsHeading } from "./instrumentProvisions";

type PrimaryParagraph = {
  draftFields?: Record<number, string>;
  /** The content parts that are code terms (v2.1 marks them in its source). */
  codeParts?: Record<number, true>;
  /**
   * The content parts that the edition sets as a defined term, in italics or
   * in bold (cyberFORMS v2). Where a paragraph has this map, also an empty
   * one, a reader takes the style of the words from it and not from the
   * wording.
   */
  styleParts?: Record<number, "defined" | "italic" | "bold">;
  /**
   * The index, in the registered paper's source blocks, of the block this
   * paragraph reads (cyberFORMS v2 only). It finds the paragraph's place in
   * the registered PDF; see `cyberFormsPositions`.
   */
  source?: number;
  heading: boolean;
  content: (
    | string
    | { text: string; future: true }
    | { text: string; href: string }
  )[];
};

type Paper = {
  templateId: string;
  legalContractUri: string;
  globalFields: readonly string[];
  partyFields: readonly string[];
};
/**
 * Verifies a registered SAFE-family paper and returns its edition. A v2.0 or
 * v2.1 ID is checked against its own publication and schema; it never falls
 * through to the v1.x table.
 */
const acePurchaseStart = acePaper.indexOf(
  "CYBER-SECURITIES PURCHASE AGREEMENT (simultaneous sign/close) V3",
);
if (acePurchaseStart < 0) throw Error("ACE purchase agreement heading missing");
const acePurchaseAgreement = acePaper.slice(acePurchaseStart);

export function verifyPrimarySafeTemplate(source: Paper, title: string) {
  if (verifyCyberFormsPaper(source, title))
    return naturalSafeRegistration(source.templateId)!;
  return verifyV1Template(source, title);
}

function verifyV1Template(source: Paper, title: string) {
  const registered = primarySafeRegistration(source.templateId);
  if (
    !registered ||
    title !== registered.title ||
    source.legalContractUri.replace(/^ipfs:\/\//i, "") !== registered.cid ||
    !/^ipfs:\/\//i.test(source.legalContractUri) ||
    JSON.stringify(source.globalFields) !==
      JSON.stringify(
        registered.instrument === "SAFTE"
          ? safteGlobalFields
          : registered.instrument === "SAFT"
            ? saftGlobalFields
            : registered.instrument === "SAFE with Token Warrant"
              ? warrantGlobalFields
              : globalFields,
      ) ||
    JSON.stringify(source.partyFields) !== JSON.stringify(partyFields)
  )
    throw new Error(
      "The registered agreement differs from the paper selected for review.",
    );
  return registered;
}

export type CertificateLegendRecord = {
  certificate: string;
  legends: readonly string[] | null;
};

export type SafeCertificate = {
  uri: string;
  provisions: string;
  seriesTerms?: string;
  denominationToken?: string;
};

type InvestorSignature = {
  roundValuation?: string;
  externalRound?: boolean;
  globalValues: readonly string[];
  investor: readonly string[];
  investorWallet: string;
  agreementId: string;
  directOffer?: {
    allocation: string;
    units?: string;
    certificatePurchaseAmount?: string;
    settled?: boolean;
    certificateValuation: string;
    identification: string;
    externalPreset?: boolean;
    issuerApproval?: "open" | "named";
  };
  issuance?: {
    matchedEndorsements?: { security: boolean; warrant: boolean };
    purchaseAmount: string;
    valuation: string;
    units: string;
    identification: string;
  };
};

type RoundApproval = {
  roundId: string;
  minimum: string;
  maximum: string;
  valuation: string;
  law: string;
  method: string;
  economics: string;
};

function investorTerms(
  input: InvestorSignature,
  chainId: number,
  fields: readonly string[],
) {
  const openOffer = input.directOffer?.issuerApproval === "open";
  if (
    input.globalValues.length !== fields.length ||
    input.investor.length !== (openOffer ? 0 : partyFields.length) ||
    (!openOffer &&
      !input.directOffer?.externalPreset &&
      input.investor[1]?.toLowerCase() !== input.investorWallet.toLowerCase())
  )
    throw new Error(
      "The agreement terms or party rows do not match the reviewed round.",
    );
  const [signedAmount, valuation] = input.globalValues;
  const value = (name: string) => input.globalValues[fields.indexOf(name)];
  const expiry = value("expirationTime");
  const law = value("governingJurisdiction");
  const method = value("disputeResolution");
  const [name, , contact, type, jurisdiction] = input.investor;
  const investorName = openOffer
    ? "the person or entity that accepts this offer"
    : name || `the investor at ${input.investorWallet}`;
  const investorCapacity = openOffer
    ? "The Investor will give its name and capacity when it signs."
    : type === "Natural person" && !jurisdiction
      ? "The Investor acts as a natural person."
      : `The Investor’s recorded type is ${type || "unspecified"}${jurisdiction ? ` and its jurisdiction is ${jurisdiction}` : ""}.`;
  const recordedInvestorAddress = input.investor[1];
  const walletDescription =
    input.directOffer?.externalPreset &&
    recordedInvestorAddress?.toLowerCase() !==
      input.investorWallet.toLowerCase()
      ? `The signing wallet is ${input.investorWallet}. ${recordedInvestorAddress ? "The offer records the Investor Blockchain Address as " + recordedInvestorAddress + "." : "The offer does not specify an Investor Blockchain Address."}`
      : `Its Investor Blockchain Address is ${input.investorWallet}.`;
  return {
    valuation,
    law,
    method,
    investorName,
    investorCapacity,
    investorContact: openOffer
      ? "the notice address the Investor supplies when signing"
      : contact?.trim()
        ? contact
        : "the notice address the agreement leaves unspecified for the Investor",
    investorParty: openOffer
      ? "The Investor is the person or entity that accepts this offer and signs with its wallet."
      : `${investorName} is the Investor. ${walletDescription} ${investorCapacity}`,
    certificateValuation:
      input.directOffer?.certificateValuation ??
      input.issuance?.valuation ??
      valuation,
    allocation:
      input.directOffer?.allocation ??
      (input.issuance
        ? `The issued certificate records a purchase amount of ${input.issuance.purchaseAmount} and represents ${input.issuance.units} ${input.issuance.units === "1" ? "unit" : "units"}.`
        : `The Investor’s signed purchase amount is ${signedAmount || "unspecified"}. The certificate will record the amount allocated when issued.`),
    identification: `Agreement ${input.agreementId} on chain ${chainId}.${expiry === undefined ? "" : " The " + (input.directOffer?.issuerApproval ? "proposed" : "signed") + " expiration is " + (expiry || "unspecified") + "."}${input.directOffer ? " " + input.directOffer.identification : input.issuance ? " " + input.issuance.identification : ""}`,
  };
}

function issuerTerms(input: RoundApproval, chainId: number) {
  return {
    valuation: input.valuation,
    certificateValuation: input.valuation,
    law: input.law,
    method: input.method,
    investorName: "the person or entity that invests in the round",
    investorCapacity:
      "The Investor will give its name and capacity when it signs.",
    investorContact: "the notice address the Investor supplies when signing",
    investorParty:
      "The Investor will supply its name, signing wallet, notice address and, for an entity, its entity type and jurisdiction when it signs.",
    allocation:
      "The certificate will record the amount allocated to the Investor when issued.",
    identification: `The Company is approving the terms of round ${input.roundId} on chain ${chainId}. ${input.economics}`,
  };
}

type PaperContext = {
  source: Paper;
  title: string;
  chainId: number;
  company: {
    address: string;
    name: string;
    type: string;
    jurisdiction: string;
    officer: string;
    title: string;
    wallet: string;
    party: readonly string[];
  };
  certificateTerms: string;
  negotiatedClauses?: readonly NegotiatedClause[];
  certificateLaw?: string;
  certificateLegends?: readonly CertificateLegendRecord[];
  warrantPair?: WarrantPair | "unverified-external";
  warrantLaw?: string;
  warrantLegalDetails?: string;
  safeCertificate?: SafeCertificate | "unverified-external";
  saftCertificate?: TokenUnlockTerms | "unverified-external";
  safteCertificate?: SafteTerms | "unverified-external";
  cyberFormsV2?: CyberFormsV2Records;
};

/** Records that only the v2 editions read; the app supplies them when it can. */
export type CyberFormsV2Records = Partial<
  Pick<
    CyberFormsV2Evidence,
    | "registry"
    | "manager"
    | "expiry"
    | "noExpiry"
    | "roundId"
    | "closingTime"
    | "platformFee"
    | "feePercentage"
  >
> & {
  companyContact?: string;
  certificate?: CyberFormsV2CertificateRecords;
  /** The SAFE with token warrant packet: the token warrant's own certificate. */
  warrantCertificate?: CyberFormsV2CertificateRecords;
};
export type CyberFormsV2CertificateRecords = Partial<
  Pick<
    CyberFormsV2Certificate,
    | "holderOfRecord"
    | "originalLot"
    | "investorContact"
    | "ledgerContract"
    | "firstEndorsement"
  >
>;

/** Token terms as the app's certificate decoders give them. */
function certificateTokenTerms(
  terms: Partial<SafteTerms & TokenWarrantTerms> | undefined,
): CyberFormsV2TokenTerms | undefined {
  if (!terms) return undefined;
  return {
    exercisePrice: terms.exercisePrice,
    exerciseMethod: terms.exerciseMethod,
    latestExpiry: terms.latestExpiry,
    startBasis: terms.startBasis,
    startDate: terms.startDate,
    period: terms.period,
    cliffPeriod: terms.cliffPeriod,
    cliffPercent: terms.cliffPercent,
    interval: terms.interval,
    calculation: terms.calculation,
    reserve: terms.reserve,
    premium: terms.premium,
    protocolValuation: terms.protocolCap,
  };
}

/**
 * The officer's token entries in a draft, in the signed formats of the
 * purchase agreement. The form leaves a cliff, reserve or premium of zero
 * empty; the certificate then records zero, so the draft shows zero.
 */
function draftTokenTerms(
  value: (field: string) => string | undefined,
): CyberFormsV2TokenTerms {
  const period = value("unlockingPeriod");
  const calculation = value("tokenCalculationMethod");
  return {
    exercisePrice: value("exercisePrice"),
    exerciseMethod: value("exercisePriceMethod"),
    latestExpiry: value("latestExpirationTime"),
    startBasis: value("unlockStartTimeType"),
    startDate: value("unlockStartTime"),
    period,
    cliffPeriod: value("unlockingCliffPeriod") ?? (period && "0"),
    cliffPercent: value("unlockingCliffPercentage") ?? (period && "0%"),
    interval: value("unlockingIntervalType"),
    calculation,
    reserve: value("minCompanyReserve") ?? (calculation && "0%"),
    premium: value("tokenPremiumMultiplier") ?? (calculation && "0"),
    protocolValuation: value("protocolUSDValuationAtTimeofInvestment"),
  };
}

type SetupDraft = {
  globalValues: readonly string[];
  investor: readonly string[];
  round?: { minimum: string; maximum: string };
  provisions: string;
  tokenProvisions: string;
  denomination: string;
  ownershipPercentage?: string;
};

function setupDraftTerms(draft: SetupDraft, source: Paper) {
  const value = (field: string) =>
    draft.globalValues[source.globalFields.indexOf(field)] ?? "";
  const [name, wallet, contact, type, jurisdiction] = draft.investor;
  const valuation = draft.globalValues[1] ?? "";
  return {
    valuation,
    certificateValuation: valuation,
    law: value("governingJurisdiction"),
    method: value("disputeResolution"),
    investorName: name || "the Investor",
    investorCapacity:
      [type, jurisdiction].filter(Boolean).join(", ") ||
      "The Investor will supply its capacity when signing.",
    investorContact:
      contact || "the notice address the Investor supplies when signing",
    investorParty:
      [name || "The Investor", wallet, type, jurisdiction]
        .filter(Boolean)
        .join(", ") + ".",
    allocation: "The certificate will record the amount allocated at issuance.",
    identification:
      "Draft for review. These terms update as you edit the " +
      (draft.round ? "round" : "ticket") +
      ".",
  };
}

/** Maps the shared financing review inputs onto the v2 evidence. */
export function cyberFormsV2Evidence(
  input: PaperContext,
  stage:
    | { draft: SetupDraft }
    | { signature: InvestorSignature }
    | { roundApproval: RoundApproval },
  regulation: CyberFormsV2Evidence["regulation"],
  paper: Pick<CyberFormsPaper, "edition" | "packet" | "purchaseAgreement"> = {
    edition: "2.0",
    purchaseAgreement: "3.0",
    packet: "safe",
  },
): CyberFormsV2Evidence {
  const records = input.cyberFormsV2 ?? {};
  const { packet } = paper;
  const company = {
    contract: input.company.address || undefined,
    name: input.company.name || undefined,
    type: input.company.type || undefined,
    jurisdiction: input.company.jurisdiction || undefined,
    contactDetails: records.companyContact,
  };
  const safe =
    typeof input.safeCertificate === "object"
      ? input.safeCertificate
      : undefined;
  const pair =
    packet === "safe_tw" && typeof input.warrantPair === "object"
      ? input.warrantPair
      : undefined;
  const token =
    packet === "saft"
      ? input.saftCertificate
      : packet === "safte"
        ? input.safteCertificate
        : undefined;
  const tokenTerms = typeof token === "object" ? token : undefined;
  // Each instrument's custom provisions and decoded terms, as recorded on
  // its own certificate (the SAFE's, SAFT's or SAFTE's; the warrant's).
  const primary: CyberFormsV2Certificate = {
    customProvisions:
      packet === "safe"
        ? safe?.provisions
        : packet === "safe_tw"
          ? pair?.safeProvisions
          : tokenTerms?.customProvisions,
    ...(packet === "saft" || packet === "safte"
      ? { terms: certificateTokenTerms(tokenTerms) }
      : {}),
  };
  const warrant: CyberFormsV2Certificate | undefined =
    packet === "safe_tw"
      ? {
          legalDetails: input.warrantLegalDetails || undefined,
          customProvisions: pair?.warrantProvisions,
          terms: certificateTokenTerms(pair?.terms),
        }
      : undefined;
  const base = {
    ...(paper.edition === "2.1"
      ? {
          edition: "2.1" as const,
          ...(paper.purchaseAgreement === "3.2" && {
            purchaseAgreement: paper.purchaseAgreement,
          }),
          packet,
          noExpiry: records.noExpiry,
          roundId: records.roundId,
        }
      : {}),
    regulation,
    chainId: input.chainId,
    company,
    registry: records.registry,
    manager: records.manager,
    expiry: records.expiry,
    closingTime: records.closingTime,
    platformFee: records.platformFee,
    feePercentage: records.feePercentage,
    legalDetails: input.certificateTerms || undefined,
  };
  if ("draft" in stage) {
    const draft = stage.draft;
    const value = (field: string) =>
      draft.globalValues[input.source.globalFields.indexOf(field)] || undefined;
    const [name, , contact, type, jurisdiction] = draft.investor;
    return {
      ...base,
      stage: "draft",
      route: draft.round ? "round" : "deal",
      // A ticket states its amount in the draft. In a round, each Investor
      // chooses an amount later.
      purchaseAmount: draft.round ? undefined : value("purchaseAmount"),
      investor: name
        ? {
            name,
            contactDetails: contact ?? "",
            investorType: type ?? "",
            investorJurisdiction: jurisdiction ?? "",
          }
        : undefined,
      draft: {
        governingJurisdiction: value("governingJurisdiction"),
        disputeResolution: value("disputeResolution"),
        postMoneyValuationCap: value("postMoneyValuationCap"),
        // The expiry the officer entered, which the offer will record.
        expiry: draftExpiry(value("expirationTime")),
        provisions: draft.provisions,
        ...(paper.edition === "2.1"
          ? {
              protocolValuationCap: value("protocolValuationCap"),
              tokenProvisions: draft.tokenProvisions,
              terms: draftTokenTerms(value),
            }
          : {}),
      },
    };
  }
  if ("roundApproval" in stage) {
    // The officer approves the round's law and dispute method; they are the
    // legal details the Company records for the security.
    const { law, method } = stage.roundApproval;
    return {
      ...base,
      stage: "review",
      route: "round",
      legalDetails:
        base.legalDetails ??
        (law || method
          ? `Governing law: ${law}|Dispute resolution method: ${method}`
          : undefined),
      // The officer approves the certificate's additional terms too.
      certificate: {
        ...primary,
        legalDetails: input.certificateTerms || undefined,
      },
      ...(warrant ? { warrantCertificate: warrant } : {}),
    };
  }
  const signature = stage.signature;
  const offer = signature.directOffer;
  const issued = signature.issuance ?? (offer?.settled ? offer : undefined);
  const [name, , contact, type, jurisdiction] = signature.investor;
  return {
    ...base,
    stage: issued ? "completed" : "review",
    route: offer ? "deal" : "round",
    agreementId: signature.agreementId,
    investor: name
      ? {
          name,
          contactDetails: contact ?? "",
          investorType: type ?? "",
          investorJurisdiction: jurisdiction ?? "",
        }
      : undefined,
    purchaseAmount:
      signature.issuance?.purchaseAmount ?? offer?.certificatePurchaseAmount,
    certificate: {
      ...records.certificate,
      ...primary,
      units: signature.issuance?.units ?? offer?.units,
      legalDetails: input.certificateTerms || undefined,
      originalValuation:
        signature.issuance?.valuation ?? offer?.certificateValuation,
    },
    ...(warrant
      ? { warrantCertificate: { ...records.warrantCertificate, ...warrant } }
      : {}),
  };
}

/**
 * Outside a draft, each certificate of a v2 packet must name its published
 * stand-alone instrument: the SAFE; the SAFE and the token warrant; the
 * SAFT; or the SAFTE. Returns the first reason to refuse, or null.
 */
function cyberFormsV2Refusal(input: PaperContext, paper: CyberFormsPaper) {
  const [first, second] = paper.instrumentCids;
  const edition = paper.edition === "2.1" ? "v2.1" : "v2.0";
  switch (paper.packet) {
    case "safe":
      return cyberFormsV2CertificateRefusal(
        input.safeCertificate,
        first!,
        "SAFE",
        edition,
      );
    case "safe_tw": {
      const pair = input.warrantPair;
      if (typeof pair !== "object")
        return cyberFormsV2CertificateRefusal(pair, first!, "SAFE", edition);
      return (
        cyberFormsV2CertificateRefusal(
          { uri: pair.safeUri },
          first!,
          "SAFE",
          edition,
        ) ??
        cyberFormsV2CertificateRefusal(
          { uri: pair.warrantUri },
          second!,
          "token warrant",
          edition,
        )
      );
    }
    case "saft":
      return cyberFormsV2CertificateRefusal(
        input.saftCertificate,
        first!,
        "SAFT",
        edition,
      );
    case "safte":
      return cyberFormsV2CertificateRefusal(
        input.safteCertificate,
        first!,
        "SAFTE",
        edition,
      );
  }
}

/** The draft's signed expiry ("Thu, 31 Dec 2026 00:00:00 GMT") in Unix seconds; "no expiry" or other text gives none. */
function draftExpiry(text: string | undefined) {
  if (!text || !/\d{4}/.test(text)) return undefined;
  const at = Date.parse(text);
  return Number.isFinite(at) && at >= 0 ? Math.floor(at / 1000) : undefined;
}

export function conformedPrimaryDraft(
  context: Pick<
    PaperContext,
    "source" | "title" | "company" | "chainId" | "cyberFormsV2"
  >,
  draft: SetupDraft,
) {
  return renderPrimaryPaper({ ...context, certificateTerms: "" }, { draft });
}

export function conformedPrimarySafe(
  input: PaperContext & (InvestorSignature | { roundApproval: RoundApproval }),
) {
  return renderPrimaryPaper(
    input,
    "roundApproval" in input
      ? { roundApproval: input.roundApproval }
      : { signature: input },
  );
}

function renderPrimaryPaper(
  input: PaperContext,
  stage:
    | { draft: SetupDraft }
    | { signature: InvestorSignature }
    | { roundApproval: RoundApproval },
) {
  const draft = "draft" in stage ? stage.draft : undefined;
  const signature = "signature" in stage ? stage.signature : undefined;
  const roundApproval =
    "roundApproval" in stage ? stage.roundApproval : undefined;
  const values = (signature ?? draft)?.globalValues;
  const investor = (signature ?? draft)?.investor;
  // The v2.0 and v2.1 editions are authored natively: their reader resolves
  // each reference where it stands and needs none of the v1.x paragraph
  // machinery below.
  const v2 = verifyCyberFormsPaper(input.source, input.title);
  if (v2) {
    // Bind each certificate's instrument document before showing the
    // standard instrument.
    const refusal = "draft" in stage ? null : cyberFormsV2Refusal(input, v2);
    if (refusal) throw Error(refusal);
    const paper = conformedCyberFormsV2(
      cyberFormsV2Evidence(input, stage, v2.regulation, v2),
    );
    // The certificate's own restrictive legends, or the warning that they
    // could not be verified, as every financing reading shows them.
    // Same paragraph model as the reading, so callers keep their types.
    const legends: typeof paper.paragraphs = certificateLegendParagraphs(
      input.certificateLegends,
    );
    // The signing record outside the agreement text, as v1.x states it: who
    // approves with which wallet; the round economics, including a minimum
    // raise, which the escrowed signature does not cover (Hexens MTLX1-24);
    // the signed expiry and purchase amount; and the offer or issuance
    // identification.
    const officer =
      [input.company.officer, input.company.title].filter(Boolean).join(", ") ||
      "The authorized officer";
    const offer = signature?.directOffer;
    const approval = roundApproval
      ? `${officer} is approving the round for the Company using wallet ${input.company.wallet}.`
      : offer?.issuerApproval
        ? `${officer} is approving the offer for the Company using wallet ${input.company.wallet}.`
        : offer
          ? `The Company approved the offer using wallet ${input.company.wallet}.`
          : `${officer} approved the round for the Company using wallet ${input.company.wallet}.`;
    const summary = signature
      ? (() => {
          const terms = investorTerms(
            signature,
            input.chainId,
            input.source.globalFields,
          );
          // The signed purchase amount is a plain decimal; show it as dollars.
          const allocation = terms.allocation.replace(
            /(signed purchase amount is )(\d+(?:\.\d+)?)(\.)/,
            (_, before: string, amount: string, after: string) =>
              before + dollarText(amount) + after,
          );
          // The token terms in the signed purchase values, as the v1.x
          // readings state them; the agreement text reads the certificate.
          const fields = signature.globalValues;
          const tokenTerms =
            v2.packet === "safe_tw"
              ? signedWarrantSummary(signedWarrantValues(fields))
              : v2.packet === "saft"
                ? `The purchase agreement specifies a protocol valuation cap of ${fields[1] || "unspecified"}. ${signedUnlockSummary(signedSaftValues(fields))}`
                : v2.packet === "safte"
                  ? signedSafteTerms(signedSafteValues(fields))
                  : "";
          return [terms.identification, tokenTerms, allocation]
            .filter(Boolean)
            .join(" ");
        })()
      : roundApproval
        ? `${issuerTerms(roundApproval, input.chainId).identification} Each Investor may commit between ${roundApproval.minimum} and ${roundApproval.maximum}.`
        : undefined;
    const record: typeof paper.paragraphs = summary
      ? [
          { heading: true, content: ["Signing record"] },
          { heading: false, content: [approval] },
          { heading: false, content: [groupMoneyAmounts(summary)] },
        ]
      : [];
    return {
      ...paper,
      paragraphs: [...paper.paragraphs, ...record, ...legends],
    };
  }
  const registration = verifyV1Template(input.source, input.title);
  const aceV2 = "aceEdition" in registration;
  const instrumentExhibit = "edition" in registration;
  const edition = instrumentExhibit ? registration.edition : "1.3";
  const negotiated = "negotiated" in registration;
  if (negotiated && !input.negotiatedClauses?.length)
    throw Error(
      `The registered ${negotiatedEdition.name} agreement is unavailable for review.`,
    );
  const ace = registration.instrument === "ACE SAFE";
  const externalRound = ace && signature?.externalRound;
  const externalOffer = signature?.directOffer?.externalPreset;
  const standalone =
    ace || (instrumentExhibit && registration.instrument === "SAFE");
  if (
    !draft &&
    standalone &&
    (!input.safeCertificate ||
      (input.safeCertificate === "unverified-external" &&
        !externalRound &&
        !externalOffer))
  )
    throw Error("The registered SAFE requires verified certificate terms.");
  if (
    ace &&
    typeof input.safeCertificate === "object" &&
    input.safeCertificate.denominationToken === undefined
  )
    throw Error("The registered ACE SAFE requires the ACE certificate terms.");
  const saft = registration.instrument === "SAFT";
  const safte = registration.instrument === "SAFTE";
  const warrant = registration.instrument === "SAFE with Token Warrant";
  if (
    !draft &&
    warrant &&
    (!input.warrantPair ||
      (input.warrantPair === "unverified-external" && !externalOffer))
  )
    throw Error(
      "The registered agreement requires the SAFE and token warrant certificates.",
    );
  const { company } = input;
  const saftCertificate = saft ? input.saftCertificate : undefined;
  const safteCertificate = safte ? input.safteCertificate : undefined;
  const tokenCertificate = saftCertificate ?? safteCertificate;
  const tokenUri =
    typeof tokenCertificate === "object" ? tokenCertificate.uri : undefined;
  if (
    !draft &&
    (safte || saft) &&
    (!tokenCertificate ||
      (tokenCertificate === "unverified-external"
        ? !externalOffer
        : instrumentExhibit && !tokenUri))
  )
    throw Error(
      `The registered ${registration.instrument} requires verified certificate terms.`,
    );
  if (
    typeof tokenCertificate === "object" &&
    typeof tokenCertificate.customProvisions !== "string"
  )
    throw Error("The certificate’s additional terms could not be verified.");
  if (company.party.length !== partyFields.length)
    throw new Error(
      "The agreement terms or party rows do not match the reviewed round.",
    );
  const approving = !!roundApproval;
  const directOffer = signature?.directOffer;
  const direct = !!directOffer;
  const proposing = !!directOffer?.issuerApproval;
  const terms =
    "draft" in stage
      ? setupDraftTerms(stage.draft, input.source)
      : "signature" in stage
        ? investorTerms(
            stage.signature,
            input.chainId,
            input.source.globalFields,
          )
        : issuerTerms(stage.roundApproval, input.chainId);
  const { law, method } = terms;
  const resolution =
    method === "bindingArbitration"
      ? `binding arbitration under Exhibit ${ace || negotiated ? "A" : "B"}`
      : method === "courtResolution"
        ? `court resolution under Exhibit ${ace || negotiated ? "B" : "C"}`
        : method
          ? `the separately specified procedure “${method}” under Section ${instrumentExhibit || ace || negotiated ? "5.13" : "5.12"}(c)`
          : "unspecified";
  const issuer =
    company.name ||
    (draft ? "the Company" : `the issuer at ${company.address}`);
  const officer =
    [company.officer, company.title].filter(Boolean).join(", ") ||
    "The authorized officer";
  const companyParty = [
    `${issuer} is the Company${company.address ? " at " + company.address : ""}.`,
    company.type && `Its entity type is ${company.type}.`,
    company.jurisdiction && `Its jurisdiction is ${company.jurisdiction}.`,
    draft
      ? `${officer} is preparing the ${draft.round ? "round" : "offer"} for the Company.`
      : proposing
        ? `${officer} is approving the offer using wallet ${company.wallet}.`
        : direct
          ? `The Company approved the offer using wallet ${company.wallet}.`
          : `${officer} ${approving ? "is approving" : "approved"} the round using wallet ${company.wallet}.`,
    !draft &&
      company.party[0] &&
      `The name on the Company’s party record is ${company.party[0]}.`,
    !draft &&
      company.party[1] &&
      `Its recorded Company Blockchain Address is ${company.party[1]}.`,
    !draft &&
      company.party[3] &&
      `Its recorded party type is ${company.party[3]}.`,
    !draft &&
      company.party[4] &&
      `Its recorded party jurisdiction is ${company.party[4]}.`,
  ]
    .filter(Boolean)
    .join(" ");
  const certificateTerms = readableCertificateTerms(input.certificateTerms);
  const signedSaft = saft && values ? signedSaftValues(values) : undefined;
  const saftExhibit =
    draft || saftCertificate === "unverified-external"
      ? signedSaft
      : saftCertificate;
  const signedTokenTerms =
    safte && values ? signedSafteValues(values) : undefined;
  const signedWarrant =
    warrant && values ? signedWarrantValues(values) : undefined;
  const pair =
    warrant && typeof input.warrantPair === "object"
      ? input.warrantPair
      : undefined;
  const safe =
    (registration.instrument === "SAFE" || ace) &&
    typeof input.safeCertificate === "object"
      ? input.safeCertificate
      : undefined;
  const exhibitWarrant = pair?.terms ?? signedWarrant;
  const warrantFields = exhibitWarrant && warrantDocumentTerms(exhibitWarrant);
  const unverifiedNegotiated =
    negotiated && input.warrantPair === "unverified-external";
  const externalFallback = tokenCertificate === "unverified-external";
  const certificateTermsForExhibit =
    draft || safteCertificate === "unverified-external"
      ? signedTokenTerms
      : safteCertificate;
  const tokenDocumentDiffers =
    tokenUri &&
    "tokenUri" in registration &&
    tokenUri.replace(/^ipfs:/i, "ipfs:") !== registration.tokenUri;
  const legacySaftWithoutUri =
    saft &&
    !instrumentExhibit &&
    typeof tokenCertificate === "object" &&
    !tokenUri;
  const separateTokenProvisions = tokenDocumentDiffers || legacySaftWithoutUri;
  const safeUri = pair?.safeUri ?? safe?.uri;
  const safeProvisions = pair?.safeProvisions ?? safe?.provisions;
  const safeSeriesTerms = pair?.safeSeriesTerms ?? safe?.seriesTerms;
  const safeDocumentDiffers =
    safeUri &&
    "safeUri" in registration &&
    safeUri.replace(/^ipfs:/i, "ipfs:") !== registration.safeUri;
  const warrantDocumentDiffers =
    pair &&
    "warrantUri" in registration &&
    pair.warrantUri.replace(/^ipfs:/i, "ipfs:") !== registration.warrantUri;
  if (
    (pair &&
      (typeof pair.safeProvisions !== "string" ||
        typeof pair.warrantProvisions !== "string")) ||
    (safe && typeof safe.provisions !== "string")
  )
    throw Error("The certificate’s additional terms could not be verified.");
  const hasCertificate =
    !approving &&
    ((standalone && safe) || pair || tokenUri || legacySaftWithoutUri);
  const units = hasCertificate
    ? (directOffer?.units ?? signature?.issuance?.units)
    : undefined;
  const instrument = saft || safte ? registration.instrument : "SAFE";
  const unitStatement = !direct
    ? `At allocation, the ${instrument} represented`
    : proposing
      ? `The proposed ${instrument} would represent`
      : directOffer?.settled
        ? `At settlement, the ${instrument} represented`
        : `When the escrow was reviewed, the ${instrument} represented`;
  const recordedAmount = hasCertificate
    ? (directOffer?.certificatePurchaseAmount ??
      signature?.issuance?.purchaseAmount)
    : undefined;
  let purchaseAmountDefinition = negotiated
    ? "“Purchase Amount” means the investment amount in U.S. dollars recorded on the certificate."
    : renderReferences(
        instrumentPurchaseAmount(
          ace
            ? "denomination tokens"
            : edition === "1.6"
              ? "represented units"
              : "dollars",
        ),
        (reading) => reading,
      );
  if (edition === "1.6") {
    const atIssuance =
      units === undefined
        ? "The Purchase Amount at issuance is determined by the units allocated to the Investor."
        : `${unitStatement} ${units} ${units === "1" ? "unit" : "units"}, giving a Purchase Amount of $${units} USD at that time.`;
    purchaseAmountDefinition += " " + atIssuance;
  } else if (
    recordedAmount !== undefined &&
    (negotiated || instrumentExhibit || saft)
  ) {
    purchaseAmountDefinition += proposing
      ? ` The proposed certificate specifies ${recordedAmount}.`
      : ` The certificate records ${recordedAmount}.`;
  }
  const draftSchedule =
    draft && (exhibitWarrant ?? certificateTermsForExhibit ?? saftExhibit);
  const fields: Record<string, string> = {
    ...(saftExhibit && unlockDocumentTerms(saftExhibit)),
    ...(certificateTermsForExhibit &&
      safteDocumentTerms(certificateTermsForExhibit)),
    protocolValuationEvidence: draft
      ? signedTokenTerms?.protocolCap
        ? "The proposed protocol valuation cap is " +
          signedTokenTerms.protocolCap +
          "."
        : "The protocol valuation cap will be supplied during setup."
      : externalFallback
        ? [
            signedTokenTerms?.protocolCap &&
              `The purchase terms specify a protocol valuation cap of ${signedTokenTerms.protocolCap}.`,
            "The protocol valuation in the external certificate could not be independently verified.",
          ]
            .filter(Boolean)
            .join(" ")
        : certificateTermsForExhibit?.protocolCap
          ? `The ${proposing ? "proposed " : ""}certificate specifies a protocol valuation cap of ${certificateTermsForExhibit.protocolCap}.`
          : "The certificate terms do not specify a protocol valuation cap.",
    ...warrantFields,
    ...(draftSchedule && {
      startDate: draftSchedule.startDate
        ? "The proposed start time is " + draftSchedule.startDate + "."
        : "No separate start time has been proposed.",
    }),
    valuationEvidence: draft
      ? terms.valuation
        ? "The proposed valuation is " + terms.valuation + "."
        : "The valuation will be supplied during setup."
      : externalFallback ||
          input.warrantPair === "unverified-external" ||
          input.safeCertificate === "unverified-external"
        ? "The external certificate valuation could not be independently verified."
        : approving
          ? `The valuation specified for the round is ${terms.valuation || "unspecified"}.`
          : !directOffer && !signature?.issuance
            ? [
                signature?.roundValuation &&
                  `The round records a valuation of ${signature?.roundValuation}.`,
                `The Investor’s signature specifies ${terms.valuation || "no valuation"}.`,
              ]
                .filter(Boolean)
                .join(" ")
            : `The ${proposing ? "proposed " : ""}certificate specifies ${terms.certificateValuation || "no valuation"}.`,
    purchaseAmountDefinition,
    majorityPurchaseAmount:
      edition === "1.6" ? "Purchase Amount" : "purchase amount",
    tokenInstrument: tokenUri ?? "",
    safeInstrument: pair?.safeUri ?? safe?.uri ?? "",
    warrantInstrument: pair?.warrantUri ?? "",
    warrantLaw: draft
      ? "the jurisdiction to be specified for the warrant"
      : input.warrantLaw?.trim()
        ? input.warrantLaw
        : "the jurisdiction recorded for the warrant",
    certificateValuation: draft
      ? terms.valuation || "the valuation to be specified"
      : externalFallback && instrumentExhibit
        ? `the valuation recorded on the ${instrument} certificate, which could not be independently verified for this offer`
        : terms.certificateValuation || "unspecified in the signature request",
    companyName: issuer,
    companyAddress: company.address,
    companyContact: company.party[2]?.trim()
      ? company.party[2]
      : "the notice address the agreement leaves unspecified for the Company",
    companyParty,
    investorParty: terms.investorParty,
    investorName: terms.investorName,
    investorCapacity: terms.investorCapacity,
    investorContact: terms.investorContact,
    certificateLaw: draft
      ? "the jurisdiction to be specified for the certificate"
      : input.certificateLaw?.trim()
        ? input.certificateLaw
        : "the jurisdiction recorded in the legal terms of the issued certificate",
    allocation: terms.allocation,
  };
  const purchaseEdition = negotiated ? "negotiated" : ace ? "ace" : edition;
  const futureInvestor =
    approving ||
    directOffer?.issuerApproval === "open" ||
    (!!draft && !draft.investor.length);
  const byRegulation = (
    paragraphs: readonly (
      | InstrumentParagraph
      | { regD: InstrumentParagraph[]; regS: InstrumentParagraph[] }
    )[],
  ) =>
    paragraphs.flatMap<InstrumentParagraph>((p) =>
      typeof p === "object" && "regD" in p
        ? registration.regulation === "Reg D"
          ? p.regD
          : p.regS
        : [p],
    );
  return {
    title: `${negotiated ? negotiatedEdition.name + " " : ""}Cyber-Securities Purchase Agreement and ${registration.instrument} (${registration.regulation})`,
    uri: input.source.legalContractUri,
    identification: [
      terms.identification,
      !draft &&
        signedSaft &&
        `The purchase agreement specifies a protocol valuation cap of ${terms.valuation || "unspecified"}. ${signedUnlockSummary(signedSaft)}`,
      !draft && signedTokenTerms && signedSafteTerms(signedTokenTerms),
      !draft && signedWarrant && signedWarrantSummary(signedWarrant),
      pair &&
        !negotiated &&
        !instrumentExhibit &&
        "The registered purchase agreement includes the SAFE in Exhibit E and the token warrant in Exhibit F. Exhibit A identifies the instruments recorded on the two certificates.",
      pair &&
        (safeDocumentDiffers || warrantDocumentDiffers) &&
        `The certificate documents differ from the standard instrument references for this registered agreement. ${negotiated ? "The registered packet reproduces" : instrumentExhibit ? "Exhibit A reproduces" : "Exhibits E and F reproduce"} the registered forms. Read the documents identified by each certificate for its own terms.`,
      safe &&
        safeDocumentDiffers &&
        `The SAFE certificate identifies a different instrument document from the registered form reproduced ${ace ? "here" : instrumentExhibit ? "in Exhibit A" : "in Exhibit E"}. Read the document identified by the certificate for its own terms.`,
      standalone &&
        input.safeCertificate === "unverified-external" &&
        `The SAFE certificate in this external ${externalRound ? "round" : "offer"} could not be independently verified. ${ace ? "This copy" : "Exhibit A"} reproduces the registered form. Consult the certificate for its operative terms.`,
      warrant &&
        input.warrantPair === "unverified-external" &&
        "The SAFE and token warrant certificates in this external offer could not be independently verified. The exhibits show the registered forms and the terms in the purchase agreement. Consult the certificates for their operative terms.",
      legacySaftWithoutUri &&
        "The certificate lists no instrument document. Exhibit E shows the SAFT attached to the registered purchase agreement.",
      tokenDocumentDiffers &&
        `The ${instrument} certificate identifies a different instrument document from the registered form reproduced in Exhibit ${instrumentExhibit ? "A" : "E"}. Read the document identified by the certificate for its own terms.`,
      certificateTerms &&
        (ace && input.safeCertificate === "unverified-external"
          ? `The external ${direct ? "offer" : "round"} reports these details, which could not be verified for the certificate. ${certificateTerms}`
          : `The ${direct ? "offer" : "round"} records these certificate details. ${certificateTerms}`),
      warrant &&
        input.warrantLegalDetails &&
        "The warrant certificate records these details. " +
          input.warrantLegalDetails,
      safeSeriesTerms && "SAFE series details. " + safeSeriesTerms,
      pair?.warrantSeriesTerms &&
        "Token warrant series details. " + pair.warrantSeriesTerms,
      safeDocumentDiffers &&
        safeProvisions?.trim() &&
        "The separately identified SAFE certificate records these additional terms. " +
          safeProvisions,
      warrantDocumentDiffers &&
        pair?.warrantProvisions.trim() &&
        "The separately identified token warrant certificate records these additional terms. " +
          pair.warrantProvisions,
      !draft &&
        registration.instrument === "SAFE" &&
        !instrumentExhibit &&
        !safe &&
        "No separate SAFE certificate terms are available for this copy.",
      typeof tokenCertificate === "object" && tokenCertificate.seriesTerms,
      separateTokenProvisions &&
        typeof tokenCertificate === "object" &&
        tokenCertificate.customProvisions.trim() &&
        `The ${legacySaftWithoutUri ? "" : "separately identified "}${instrument} certificate records these additional terms. ${tokenCertificate.customProvisions}`,
      externalFallback &&
        `The ${instrument} certificate terms in this external offer could not be independently verified. Exhibit ${instrumentExhibit ? "A" : "E"} shows the token terms recorded in the purchase agreement. Consult the certificate for its operative terms.`,
    ]
      .filter(Boolean)
      .join(" "),
    paragraphs: (negotiated
      ? [
          `This is the ${negotiatedEdition.name} customized edition of the SAFE, the token warrant and the purchase agreement.`,
          "{{allocation}} {{purchaseAmountDefinition}}",
          ...(approving ||
          unverifiedNegotiated ||
          (!signature?.issuance && !directOffer)
            ? []
            : [
                "The SAFE certificate’s post-money valuation cap is {{certificateValuation}}.",
              ]),
          "The SAFE’s governing jurisdiction is {{certificateLaw}}. The warrant’s governing jurisdiction is {{warrantLaw}}.",
          ...(pair
            ? [
                "The SAFE certificate identifies its instrument at {{safeInstrument}}.",
              ]
            : []),
          ...(pair
            ? [
                "The warrant certificate identifies its instrument at {{warrantInstrument}}.",
              ]
            : []),
          ...withNegotiatedDealData(registration, input.negotiatedClauses!),
        ]
      : ace
        ? [
            ...byRegulation(aceV2 ? aceV2Paper : acePaper),
            ...(aceV2 ? byRegulation(acePurchaseAgreement) : []),
            ...(safe
              ? [
                  "The certificate identifies its SAFE instrument at {{safeInstrument}}.",
                ]
              : []),
          ]
        : instrumentExhibit
          ? [
              ...purchase16,
              ...(tokenUri
                ? [
                    `The ${instrument} certificate identifies its instrument at {{tokenInstrument}}.`,
                  ]
                : []),
              ...(pair || safe
                ? [
                    "The SAFE certificate identifies its instrument at {{safeInstrument}}.",
                  ]
                : []),
              ...(pair
                ? [
                    "The token warrant certificate identifies its instrument at {{warrantInstrument}}.",
                  ]
                : []),
              ...(!approving && directOffer ? ["{{allocation}}"] : []),
              ...byRegulation(saft ? saft16 : safte ? safte16 : safe16),
              ...(warrant ? byRegulation(warrant16) : []),
              "{{registeredPurchaseExhibits}}",
            ]
          : [
              ...purchaseAgreement.flatMap((p) =>
                pair && p === "{{registeredSecuritiesExhibit}}"
                  ? [
                      p,
                      "The SAFE certificate identifies its instrument at {{safeInstrument}}. The token warrant certificate identifies its instrument at {{warrantInstrument}}.",
                    ]
                  : [p],
              ),
              ...(safe
                ? [
                    "The SAFE certificate identifies its instrument at {{safeInstrument}}.",
                  ]
                : []),
              ...(tokenUri
                ? [
                    `The ${instrument} certificate identifies its instrument at {{tokenInstrument}}.`,
                  ]
                : []),
              ...(saft
                ? byRegulation(legacySaft)
                : safte
                  ? byRegulation(safteExhibit)
                  : registration.regulation === "Reg D"
                    ? regD
                    : regS),
              ...(warrant ? byRegulation(warrantExhibit) : []),
            ]
    )
      .flatMap(
        (
          paragraph,
        ): (
          | NegotiatedClause
          | InstrumentDefinition
          | InstrumentPassage
          | TokenInstrumentDefinition
          | ReturnType<typeof registeredPurchaseExhibits>[number]
          | ReturnType<typeof registeredPurchaseProvisions>[number]
          | (typeof primaryFundingSections.standard)[number]
        )[] => {
          if (isInstrumentPrecision(paragraph))
            return [{ precision: instrumentPrecision(paragraph) }];
          if (paragraph === "{{registeredFundingSection}}")
            return primaryFundingSections[
              negotiated
                ? "negotiated"
                : instrumentExhibit
                  ? "standard"
                  : "legacy"
            ];
          if (paragraph === "{{blockchainNotices}}")
            return registeredBlockchainNotices(edition);
          if (paragraph === "{{registeredSecuritiesExhibit}}")
            return registeredSecuritiesExhibit(
              instrumentExhibit,
              registration.instrument,
            );
          if (paragraph === "{{registeredPurchaseSections}}")
            return registeredPurchaseProvisions(purchaseEdition);
          if (paragraph === "{{registeredPurchaseExhibits}}")
            return registeredPurchaseExhibits(purchaseEdition);
          return [paragraph];
        },
      )
      .flatMap<PrimaryParagraph>((entry) => {
        let paragraph = entry;
        // These are static source annotations. The normal text path below
        // preserves the paper’s link destinations and heading treatment.
        if (typeof paragraph === "object" && "mechanism" in paragraph) {
          const source = renderReferences(
            paragraph.mechanism,
            (reading) => reading,
          );
          paragraph = paragraph.evidence
            ? source + " {{" + paragraph.evidence + "}}"
            : source;
        }
        if (typeof paragraph !== "string" && "tokenTerms" in paragraph) {
          const terms =
            exhibitWarrant ?? saftExhibit ?? certificateTermsForExhibit;
          if (!terms)
            throw Error("The token instrument terms could not be verified.");
          return {
            heading: false,
            ...readTokenInstrumentDefinition(
              paragraph,
              warrant ? "warrant" : saft ? "SAFT" : "SAFTE",
              terms,
              fields,
              draft
                ? "draft"
                : (warrant ? !pair : externalFallback)
                  ? "external purchase"
                  : approving || proposing
                    ? "proposal"
                    : !direct && !signature?.issuance
                      ? "round"
                      : "certificate",
            ),
          };
        }
        if (typeof paragraph !== "string" && "definition" in paragraph) {
          return financingParagraph(
            readInstrumentDefinition(paragraph, {
              draft: !!draft,
              companyContact: company.party[2] ?? "",
              investor: futureInvestor ? undefined : investor,
              matchedEndorsements: approving
                ? undefined
                : signature?.issuance?.matchedEndorsements,
              certificateLaw: fields.certificateLaw!,
              warrantLaw: fields.warrantLaw!,
            }),
          );
        }
        if (typeof paragraph !== "string" && "aceTerm" in paragraph) {
          return {
            heading: false,
            ...readAceTerm(paragraph, {
              draft,
              denomination: safe?.denominationToken,
              certificateTerms: input.certificateTerms,
              source:
                input.safeCertificate === "unverified-external"
                  ? "external record"
                  : approving || proposing
                    ? "proposed terms"
                    : !direct && !signature?.issuance
                      ? "round terms"
                      : "certificate",
            }),
          };
        }
        if (paragraph === "{{registeredWarrantExerciseNotice}}")
          return readWarrantExerciseNotice(issuer);
        if (typeof paragraph === "string" && isCompanyDefinition(paragraph)) {
          const details = [company.jurisdiction, company.type]
            .filter((value) => value?.trim())
            .join(", ");
          const name = company.name.trim() ? company.name : issuer;
          if (draft) {
            const issuerParts = [
              draftTerm(
                "companyName",
                company.name || { future: true, text: "[Company]" },
              ),
              ...(details
                ? [
                    " (",
                    ...(company.jurisdiction
                      ? [
                          draftTerm(
                            "governingJurisdiction",
                            company.jurisdiction,
                          ),
                        ]
                      : []),
                    ...(company.jurisdiction && company.type ? [", "] : []),
                    ...(company.type
                      ? [draftTerm("companyType", company.type)]
                      : []),
                    ")",
                  ]
                : []),
            ];
            return financingParagraph(
              instrumentCompanyDefinition(
                paragraph,
                instrumentExhibit || aceV2,
              ).flatMap((node): typeof issuerParts =>
                typeof node === "string" ? [node] : issuerParts,
              ),
            );
          }
          const namedIssuer = details ? name + " (" + details + ")" : name;
          return {
            heading: false,
            content: [
              renderReferences(
                instrumentCompanyDefinition(
                  paragraph,
                  instrumentExhibit || aceV2,
                ),
                () => namedIssuer,
              ),
            ],
          };
        }
        if (
          paragraph === "{{registeredAdoption}}" ||
          paragraph === "{{registeredDefinitions}}"
        )
          return readPrimaryDefinitionSection(
            negotiated
              ? "negotiated"
              : ace
                ? "ace"
                : instrumentExhibit
                  ? "standard"
                  : "legacy",
            paragraph === "{{registeredAdoption}}" ? "adoption" : "definitions",
            input.source,
            signature?.agreementId,
          );
        if (typeof paragraph !== "string" && "links" in paragraph) {
          return {
            heading: false,
            content: paragraph.links.map((node) =>
              typeof node === "string"
                ? node
                : { text: node.reference, href: node.reference },
            ),
          };
        }
        if (typeof paragraph !== "string" && "notices" in paragraph) {
          return {
            heading: false,
            content: readPurchaseNotices(
              paragraph.notices,
              company.party[2] ?? "",
              futureInvestor ? undefined : (investor?.[2] ?? ""),
            ),
          };
        }
        if (typeof paragraph !== "string" && "precision" in paragraph) {
          return {
            heading: false,
            content: [renderReferences(paragraph.precision, (label) => label)],
          };
        }
        if (paragraph === "{{registeredPartySection}}") {
          return readPrimaryPartySection(
            negotiated ? "negotiated" : "standard",
            {
              ...(draft && {
                draftCompany: financingParagraph([
                  draftTerm(
                    "companyName",
                    company.name || { future: true, text: "[Company]" },
                  ),
                  " is the Company" +
                    (company.address ? " at " + company.address : "") +
                    ".",
                  ...(company.type
                    ? [
                        " Its entity type is ",
                        draftTerm("companyType", company.type),
                        ".",
                      ]
                    : []),
                  ...(company.jurisdiction
                    ? [
                        " Its jurisdiction is ",
                        draftTerm("companyJurisdiction", company.jurisdiction),
                        ".",
                      ]
                    : []),
                  " ",
                  draftTerm(
                    "officer",
                    company.officer || { future: true, text: "[Officer]" },
                  ),
                  ", ",
                  draftTerm(
                    "officerTitle",
                    company.title || { future: true, text: "[Officer title]" },
                  ),
                  " is preparing the " +
                    (draft.round ? "round" : "offer") +
                    " for the Company.",
                ]),
                draftInvestor:
                  !futureInvestor && investor
                    ? financingParagraph([
                        draftTerm(
                          "investorName",
                          investor[0] || { future: true, text: "[Investor]" },
                        ),
                        ...(
                          [
                            ["investorWallet", investor[1]],
                            ["investorType", investor[3]],
                            ["investorJurisdiction", investor[4]],
                          ] as const
                        ).flatMap(([field, value]) =>
                          value ? [", ", draftTerm(field, value)] : [],
                        ),
                        ".",
                      ])
                    : undefined,
              }),
              company: companyParty,
              companyNotice: company.party[2] ?? "",
              investor: futureInvestor
                ? undefined
                : {
                    party: terms.investorParty,
                    notice: investor?.[2] ?? "",
                  },
            },
          );
        }
        if (paragraph === "{{safeCertificateProvisions}}") {
          const section = readInstrumentProvisions(
            aceV2
              ? "aceExtension"
              : ace
                ? "ace"
                : instrumentExhibit
                  ? "extension"
                  : "mapping",
            ace ? "ACE SAFE" : negotiated ? negotiatedEdition.safe : "SAFE",
            draft
              ? draft.provisions
              : safeDocumentDiffers
                ? null
                : (safeProvisions ?? null),
          );
          if (draft && section[1])
            return [
              section[0]!,
              financingParagraph([
                draftTerm("provisions", section[1].content[0]!),
              ]),
            ];
          return section;
        }
        if (paragraph === "{{warrantCertificateProvisions}}") {
          const section = readInstrumentProvisions(
            instrumentExhibit ? "extension" : "mapping",
            "token warrant",
            draft
              ? draft.tokenProvisions
              : warrantDocumentDiffers
                ? null
                : (pair?.warrantProvisions ?? null),
          );
          if (draft && section[1])
            return [
              section[0]!,
              financingParagraph([
                draftTerm("tokenProvisions", section[1].content[0]!),
              ]),
            ];
          return section;
        }
        if (paragraph === "{{tokenInstrumentProvisions}}") {
          if ((!saft && !safte) || (!draft && !tokenCertificate))
            throw Error(
              "The registered section requires a SAFT or SAFTE certificate.",
            );
          const section = readInstrumentProvisions(
            instrumentExhibit ? "extension" : "mapping",
            saft ? "SAFT" : "SAFTE",
            draft
              ? saft
                ? draft.provisions
                : draft.tokenProvisions
              : !tokenCertificate ||
                  tokenCertificate === "unverified-external" ||
                  separateTokenProvisions
                ? null
                : tokenCertificate.customProvisions,
          );
          if (draft && section[1])
            return [
              section[0]!,
              financingParagraph([
                draftTerm(
                  saft ? "provisions" : "tokenProvisions",
                  section[1].content[0]!,
                ),
              ]),
            ];
          return section;
        }
        if (typeof paragraph !== "string" && "funding" in paragraph) {
          return financingParagraph(
            readPrimaryFundingParagraph(paragraph.funding, {
              amount: values?.[0] ?? "",
              valuation: terms.valuation ?? "",
              law: law ?? "",
              resolution: method ? resolution : undefined,
              source: draft
                ? "draft"
                : approving
                  ? "round approval"
                  : proposing
                    ? "offer"
                    : "signature request",
              roundApproval: roundApproval ?? draft?.round,
            }),
          );
        }
        const source =
          typeof paragraph === "string"
            ? paragraph
            : renderReferences(paragraph.exercise);
        const heading =
          /^(?:EXHIBIT [A-F]$|[0-9]+\. [A-Z][^:]{0,90}$|[A-Z][A-Z ,()]+$|CYBER-SECURITIES PURCHASE AGREEMENT|(?:SAFE|SAFT|SAFTE) \(Simple Agreement for Future [^)]*\)$)/.test(
            source,
          );
        if (typeof paragraph !== "string") {
          const content = paragraph.exercise.map((node) => {
            if (typeof node === "string") return node;
            const { reference } = node;
            if (reference.kind === "company") return issuer;
            if (reference.kind === "unchecked") return "☐ ";
            return {
              text: "[" + reference.label + "]",
              future: true as const,
            };
          });
          return { heading, content };
        }
        return financingParagraph(
          paragraph
            .split(/(\{\{\w+\}\}|https?:\/\/[^\s,]*[A-Za-z0-9/])/g)
            .filter(Boolean)
            .map((part) => {
              if (part.startsWith("{{")) {
                const key = part.slice(2, -2);
                if (!Object.hasOwn(fields, key))
                  throw new Error(
                    "The registered agreement contains an unknown term.",
                  );
                // Signed values are shown in the identification. Unverified external
                // certificates cannot supply the warrant definitions in this paper.
                if (
                  unverifiedNegotiated &&
                  warrantFields &&
                  Object.hasOwn(warrantFields, key)
                )
                  return "unverified for this certificate";
                const value = fields[key]!;
                if (
                  key === "safeInstrument" ||
                  key === "warrantInstrument" ||
                  key === "tokenInstrument"
                ) {
                  if (/^ipfs:\/\/[a-z0-9]+(?:\/[a-z0-9._~/%-]*)?$/i.test(value))
                    return {
                      text: value,
                      href: value.replace(
                        /^ipfs:\/\//i,
                        "https://ipfs.io/ipfs/",
                      ),
                    };
                  if (/^https:\/\//i.test(value))
                    return { text: value, href: value };
                }
                return draft ? draftTerm(key, value) : value;
              }
              if (part.startsWith("http://") || part.startsWith("https://")) {
                // The hyperlink in the registered PDF targets the develop tree.
                const href =
                  !ace &&
                  part ===
                    "https://github.com/MetaLex-Tech/cybercorps-contracts/"
                    ? part + "tree/develop"
                    : part;
                return { text: part, href };
              }
              return part;
            }),
          heading,
        );
      })
      .concat(certificateLegendParagraphs(input.certificateLegends)),
  };
}
export type ConformedPrimarySafe = ReturnType<typeof conformedPrimarySafe> & {
  sourceLabel?: string;
  sourceKind?: "certificate" | "recordedTerms";
  /** Binds the public source and schema to retained review without printing registry labels. */
  registration?: string;
  originalAgreement?: true | { firstAttachmentPage: number };
};
