import { type Address, type Hash, isAddress, zeroAddress } from "viem";
import { zksync, zksyncSepoliaTestnet } from "viem/chains";

export const SIGNATUREDATA_DOMAIN = ({
  address,
  version = "1",
  chainId,
}: {
  address: Address;
  version?: string;
  chainId: number;
}) =>
  ({
    name: "CyberAgreementRegistry",
    version,
    chainId,
    verifyingContract: address,
  }) as const;

export const SIGNATUREDATA_TYPES = {
  SignatureData: [
    { name: "contractId", type: "bytes32" },
    // The party this signature consents for. A delegate can sign for more than
    // one party, so the payload names the one it counts for.
    { name: "signer", type: "address" },
    { name: "legalContractUri", type: "string" },
    { name: "globalFields", type: "string[]" },
    { name: "partyFields", type: "string[]" },
    { name: "globalValues", type: "string[]" },
    { name: "partyValues", type: "string[]" },
  ],
} as const;

/**
 * What a party with signer conditions signs: `SignatureData` plus the evidence
 * of each condition, so the signature covers the evidence.
 */
export const SIGNATUREWITHEVIDENCEDATA_TYPES = {
  SignatureWithEvidenceData: [
    ...SIGNATUREDATA_TYPES.SignatureData,
    { name: "evidence", type: "bytes[]" },
  ],
} as const;

// These are the exact types exposed by the supported registries' getter.
export const SIGNATUREDATA_TYPEHASH: Hash =
  "0xe37d17c3ab7740aee31093101f9d27d139a5c3b35324b266efe5d085d6486f05";
export const SIGNATUREDATA_TYPEHASH_WITHOUT_SIGNER: Hash =
  "0x49ba7af1fd9b42077b5e2bf090b7deb0f443e9ae99b46ce66b4859e28d670da4";

const normalizeTypeHash = (typeHash: Hash) => typeHash.toLowerCase() as Hash;

export function assertSupportedSignatureType(typeHash: Hash) {
  const normalized = normalizeTypeHash(typeHash);
  if (
    normalized !== SIGNATUREDATA_TYPEHASH &&
    normalized !== SIGNATUREDATA_TYPEHASH_WITHOUT_SIGNER
  )
    throw new Error(
      "This agreement registry uses an unsupported signature format.",
    );
}

export const SIGNATUREDATA_TYPES_WITHOUT_SIGNER = {
  SignatureData: [
    { name: "contractId", type: "bytes32" },
    { name: "legalContractUri", type: "string" },
    { name: "globalFields", type: "string[]" },
    { name: "partyFields", type: "string[]" },
    { name: "globalValues", type: "string[]" },
    { name: "partyValues", type: "string[]" },
  ],
} as const;

type SignatureDataMessage = {
  contractId: Hash;
  /** The party the signature consents for — the delegator when a delegate signs. */
  signer: Address;
  legalContractUri: string;
  globalFields: readonly string[];
  partyFields: readonly string[];
  globalValues: readonly string[];
  partyValues: readonly string[];
};

/**
 * zkSync's registries keep the v4 type, which does not name the party a
 * consent counts for. The registry accepts a delegate's signature for any
 * principal that delegates to it, so a delegate must not sign there.
 */
const PRINCIPAL_UNBOUND_CHAIN_IDS: readonly number[] = [
  zksync.id,
  zksyncSepoliaTestnet.id,
];

export const DELEGATED_SIGNING_UNAVAILABLE =
  "On this network, a delegate can't sign for another party. That party must sign from their own wallet.";

/** False where a delegate's consent would not name the principal it signs for. */
export const supportsDelegatedSigning = (chainId: number) =>
  !PRINCIPAL_UNBOUND_CHAIN_IDS.includes(chainId);

/**
 * Refuse a consent that the registry could count for a party other than the
 * reviewed one: a delegate's consent on a chain without delegated signing, or
 * on a registry whose runtime type has no `signer` field.
 */
export function assertConsentNamesParty({
  chainId,
  signatureTypeHash,
  signer,
  signingWallet,
}: {
  chainId: number;
  signatureTypeHash: Hash;
  /** The party the consent counts for. */
  signer: Address;
  /** The wallet that signs; undefined when it is not known. */
  signingWallet?: Address;
}) {
  if (signingWallet?.toLowerCase() === signer.toLowerCase()) return;
  if (
    !supportsDelegatedSigning(chainId) ||
    normalizeTypeHash(signatureTypeHash) !== SIGNATUREDATA_TYPEHASH
  )
    throw new Error(DELEGATED_SIGNING_UNAVAILABLE);
}

/** Build the exact known type read from the target registry, independently of chain. */
export const buildSignatureTypedData = ({
  chainId,
  registryAddress,
  signatureTypeHash,
  message: { signer, ...unbound },
}: {
  chainId: number;
  registryAddress: Address;
  signatureTypeHash: Hash;
  message: SignatureDataMessage;
}) => {
  assertSupportedSignatureType(signatureTypeHash);
  const domain = SIGNATUREDATA_DOMAIN({ address: registryAddress, chainId });
  return normalizeTypeHash(signatureTypeHash) ===
    SIGNATUREDATA_TYPEHASH_WITHOUT_SIGNER
    ? {
        types: SIGNATUREDATA_TYPES_WITHOUT_SIGNER,
        domain,
        primaryType: "SignatureData" as const,
        message: unbound,
      }
    : {
        types: SIGNATUREDATA_TYPES,
        domain,
        primaryType: "SignatureData" as const,
        message: { ...unbound, signer },
      };
};

/** What a party signs to consent to an agreement in the registry. */
export type AgreementSignatureInput = {
  chainId: number;
  /** Defaults to the chain's agreement registry. */
  registryAddress?: Address;
  contractId: Hash;
  /** The party the signature consents for — the delegator when a delegate signs. */
  signer: Address;
  legalContractUri: string;
  globalFields: readonly string[];
  partyFields: readonly string[];
  globalValues: string[];
  /** The signer's own party values only. */
  partyValues: string[];
};

/**
 * Build the registry's EIP-712 `SignatureData` payload for a party's consent,
 * resolving the verifying contract from `registryAddress` or `defaultRegistries`
 * and rejecting invalid chain IDs or registry addresses.
 */
export function buildAgreementSignatureTypedData(
  {
    chainId,
    registryAddress,
    contractId,
    signer,
    legalContractUri,
    globalFields,
    partyFields,
    globalValues,
    partyValues,
  }: AgreementSignatureInput,
  defaultRegistries: Readonly<Record<number, Address | undefined>>,
) {
  if (!Number.isSafeInteger(chainId) || chainId <= 0) {
    throw new Error(
      `No valid agreement registry address configured for chain ${String(chainId)}`,
    );
  }
  const defaultRegistry = Object.hasOwn(defaultRegistries, chainId)
    ? defaultRegistries[chainId]
    : undefined;
  const verifyingContract = registryAddress ?? defaultRegistry;
  if (
    !verifyingContract ||
    !isAddress(verifyingContract) ||
    verifyingContract.toLowerCase() === zeroAddress
  ) {
    throw new Error(
      `No valid agreement registry address configured for chain ${String(chainId)}`,
    );
  }
  return {
    domain: SIGNATUREDATA_DOMAIN({
      address: verifyingContract,
      chainId,
    }),
    types: SIGNATUREDATA_TYPES,
    primaryType: "SignatureData" as const,
    message: {
      contractId,
      signer,
      legalContractUri,
      globalFields,
      partyFields,
      globalValues,
      partyValues,
    },
  };
}
