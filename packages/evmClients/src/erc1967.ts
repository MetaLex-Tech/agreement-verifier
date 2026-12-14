import {
  type Address,
  getAddress,
  type Hex,
  isAddress,
  isAddressEqual,
  zeroAddress,
} from "viem";

/**
 * ERC-1967 implementation slot:
 * keccak256("eip1967.proxy.implementation") - 1.
 */
export const ERC1967_IMPLEMENTATION_SLOT =
  "0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc" as const;

/**
 * ERC-1967 beacon slot:
 * keccak256("eip1967.proxy.beacon") - 1.
 */
export const ERC1967_BEACON_SLOT =
  "0xa3f0ad74e5423aebfd80d3ef4346578335a9a72aeaee59ff6cb3582b35133d50" as const;

const BYTES32_PATTERN = /^0x[0-9a-fA-F]{64}$/;
const ZERO_HIGH_BYTES = "0".repeat(24);

/**
 * Parses an address from a 32-byte ERC-1967 storage word.
 * Rejects undefined, non-bytes32 values, non-zero high 12 bytes, and zeroAddress.
 */
export const resolveErc1967Address = (
  storageValue: Hex | undefined,
): Address | undefined => {
  if (!storageValue || !BYTES32_PATTERN.test(storageValue)) {
    return undefined;
  }
  // ABI-encoded addresses in ERC-1967 slots must have 12 zero high bytes.
  if (storageValue.slice(2, 26) !== ZERO_HIGH_BYTES) {
    return undefined;
  }

  const candidate = `0x${storageValue.slice(-40).toLowerCase()}`;
  if (!isAddress(candidate) || isAddressEqual(candidate, zeroAddress)) {
    return undefined;
  }

  return getAddress(candidate);
};

/**
 * Returns true when a 32-byte ERC-1967 storage word strictly encodes
 * `expectedAddress` (with 12 zero high bytes and a non-zero address).
 */
export const erc1967SlotMatchesAddress = (
  storageValue: Hex | undefined,
  expectedAddress: Address,
): boolean => {
  const resolved = resolveErc1967Address(storageValue);
  return Boolean(resolved && isAddressEqual(resolved, expectedAddress));
};
