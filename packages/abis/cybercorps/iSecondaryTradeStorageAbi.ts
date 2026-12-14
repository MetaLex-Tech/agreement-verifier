/** Synced from cybercorps-contracts origin/develop (1b6f4a6): src/interfaces/ISecondaryTradeStorage.sol. */
export const iSecondaryTradeStorageAbi = [
  {
    type: "event",
    name: "ClosingConditionsSet",
    inputs: [
      {
        name: "conditions",
        type: "address[]",
        indexed: false,
        internalType: "address[]",
      },
      {
        name: "setter",
        type: "address",
        indexed: false,
        internalType: "address",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "OfferAccepted",
    inputs: [
      {
        name: "offerId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "settlementAgreementId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "acceptor",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "units",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "paymentToken",
        type: "address",
        indexed: false,
        internalType: "address",
      },
      {
        name: "paymentAmount",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "tokenId",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "acceptedAt",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "agreementExpiry",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "buyerName",
        type: "string",
        indexed: false,
        internalType: "string",
      },
      {
        name: "buyerHostingMode",
        type: "uint8",
        indexed: false,
        internalType: "enum HostingMode",
      },
      {
        name: "adminMultisig",
        type: "address",
        indexed: false,
        internalType: "address",
      },
      {
        name: "openEndorsementSig",
        type: "bytes",
        indexed: false,
        internalType: "bytes",
      },
      {
        name: "exemptionPathway",
        type: "uint8",
        indexed: false,
        internalType: "enum ExemptionPathway",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "OfferCancelled",
    inputs: [
      {
        name: "offerId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "offeror",
        type: "address",
        indexed: true,
        internalType: "address",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "OfferPosted",
    inputs: [
      {
        name: "offerId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "offeror",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "certPrinter",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "spvAddress",
        type: "address",
        indexed: false,
        internalType: "address",
      },
      {
        name: "side",
        type: "uint8",
        indexed: false,
        internalType: "enum OfferSide",
      },
      {
        name: "tokenId",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "units",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "paymentToken",
        type: "address",
        indexed: false,
        internalType: "address",
      },
      {
        name: "consideration",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "expectedExemptionPathway",
        type: "uint8",
        indexed: false,
        internalType: "enum ExemptionPathway",
      },
      {
        name: "validUntil",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "integrator",
        type: "address",
        indexed: false,
        internalType: "address",
      },
      {
        name: "templateId",
        type: "bytes32",
        indexed: false,
        internalType: "bytes32",
      },
      {
        name: "buyerName",
        type: "string",
        indexed: false,
        internalType: "string",
      },
      {
        name: "buyerHostingMode",
        type: "uint8",
        indexed: false,
        internalType: "enum HostingMode",
      },
      {
        name: "adminMultisig",
        type: "address",
        indexed: false,
        internalType: "address",
      },
      {
        name: "counterpartyRestrictions",
        type: "bytes",
        indexed: false,
        internalType: "bytes",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "PathwayThresholdConditionsSet",
    inputs: [
      {
        name: "pathway",
        type: "uint8",
        indexed: true,
        internalType: "enum ExemptionPathway",
      },
      {
        name: "conditions",
        type: "address[]",
        indexed: false,
        internalType: "address[]",
      },
      {
        name: "enabled",
        type: "bool",
        indexed: false,
        internalType: "bool",
      },
      {
        name: "setter",
        type: "address",
        indexed: false,
        internalType: "address",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "SecondaryFeeDistributed",
    inputs: [
      {
        name: "agreementId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "feeToken",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "feeDestination",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "fee",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "integratorFee",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "platformFee",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "SecondaryTradeAgreementFinalized",
    inputs: [
      {
        name: "agreementId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "seller",
        type: "address",
        indexed: false,
        internalType: "address",
      },
      {
        name: "buyer",
        type: "address",
        indexed: false,
        internalType: "address",
      },
      {
        name: "units",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "consideration",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "thresholdConditions",
        type: "address[]",
        indexed: false,
        internalType: "address[]",
      },
      {
        name: "closingConditions",
        type: "address[]",
        indexed: false,
        internalType: "address[]",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "SecondaryTradeAgreementVoided",
    inputs: [
      {
        name: "agreementId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "SpvThresholdConditionsSet",
    inputs: [
      {
        name: "conditions",
        type: "address[]",
        indexed: false,
        internalType: "address[]",
      },
      {
        name: "setter",
        type: "address",
        indexed: false,
        internalType: "address",
      },
    ],
    anonymous: false,
  },
  {
    type: "error",
    name: "BelowMinTradeThreshold",
    inputs: [],
  },
  {
    type: "error",
    name: "CertificateVoided",
    inputs: [],
  },
  {
    type: "error",
    name: "ExemptionPathwayMismatch",
    inputs: [
      {
        name: "offered",
        type: "uint8",
        internalType: "enum ExemptionPathway",
      },
      {
        name: "elected",
        type: "uint8",
        internalType: "enum ExemptionPathway",
      },
    ],
  },
  {
    type: "error",
    name: "ExemptionPathwayNotEnabled",
    inputs: [
      {
        name: "pathway",
        type: "uint8",
        internalType: "enum ExemptionPathway",
      },
    ],
  },
  {
    type: "error",
    name: "ExemptionPathwayRequired",
    inputs: [],
  },
  {
    type: "error",
    name: "IntegratorNotWhitelisted",
    inputs: [],
  },
  {
    type: "error",
    name: "InvalidOfferorAgreementSignature",
    inputs: [],
  },
  {
    type: "error",
    name: "InvalidSecondaryAuthSignature",
    inputs: [],
  },
  {
    type: "error",
    name: "InvalidSecondaryCondition",
    inputs: [],
  },
  {
    type: "error",
    name: "MissingAdminMultisig",
    inputs: [],
  },
  {
    type: "error",
    name: "MissingCertPrinter",
    inputs: [],
  },
  {
    type: "error",
    name: "NotCertOwner",
    inputs: [],
  },
  {
    type: "error",
    name: "NotOfferor",
    inputs: [],
  },
  {
    type: "error",
    name: "NotPartyToAgreement",
    inputs: [],
  },
  {
    type: "error",
    name: "NotSigner",
    inputs: [],
  },
  {
    type: "error",
    name: "OfferAlreadyExists",
    inputs: [],
  },
  {
    type: "error",
    name: "OfferExpired",
    inputs: [],
  },
  {
    type: "error",
    name: "OfferNotAvailable",
    inputs: [],
  },
  {
    type: "error",
    name: "SecondaryAuthReplayed",
    inputs: [],
  },
  {
    type: "error",
    name: "SecondaryConditionAlreadyExists",
    inputs: [],
  },
  {
    type: "error",
    name: "SecondaryConditionInterfaceUnsupported",
    inputs: [
      {
        name: "condition",
        type: "address",
        internalType: "address",
      },
    ],
  },
  {
    type: "error",
    name: "SecondaryConditionsNotMet",
    inputs: [
      {
        name: "condition",
        type: "address",
        internalType: "address",
      },
    ],
  },
  {
    type: "error",
    name: "SecondaryEscrowNotFound",
    inputs: [],
  },
  {
    type: "error",
    name: "SecondaryTradeAgreementAlreadyFinalized",
    inputs: [],
  },
  {
    type: "error",
    name: "SecondaryTradeAgreementAlreadyVoided",
    inputs: [],
  },
  {
    type: "error",
    name: "SecondaryTradeAgreementExpired",
    inputs: [],
  },
  {
    type: "error",
    name: "SecondaryTradeAgreementNotExpired",
    inputs: [],
  },
  {
    type: "error",
    name: "SecondaryTradeAgreementNotVoided",
    inputs: [],
  },
  {
    type: "error",
    name: "SecondaryTradeSellerOwnershipChanged",
    inputs: [],
  },
  {
    type: "error",
    name: "UnitsExceedOffer",
    inputs: [],
  },
  {
    type: "error",
    name: "UnknownCertPrinter",
    inputs: [],
  },
  {
    type: "error",
    name: "ZeroConsiderationFill",
    inputs: [],
  },
] as const;
