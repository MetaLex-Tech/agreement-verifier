export const cyberAgreementRegistryAbi = [
  {
    type: "constructor",
    inputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "AUTH",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "address",
        internalType: "contract BorgAuth",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "BOUND_AGREEMENT_DOMAIN",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "BOUND_TEMPLATE_DOMAIN",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "CONDITIONED_BOUND_AGREEMENT_DOMAIN",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "DOMAIN_SEPARATOR",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "SIGNATUREDATA_TYPEHASH",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "SIGNATUREWITHEVIDENCEDATA_TYPEHASH",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "UPGRADE_INTERFACE_VERSION",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "string",
        internalType: "string",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "VOIDSIGNATUREDATA_TYPEHASH",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "_bytes32ToString",
    inputs: [
      {
        name: "_bytes32",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "",
        type: "string",
        internalType: "string",
      },
    ],
    stateMutability: "pure",
  },
  {
    type: "function",
    name: "agreements",
    inputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "templateId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "numSignatures",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "finalizer",
        type: "address",
        internalType: "address",
      },
      {
        name: "finalized",
        type: "bool",
        internalType: "bool",
      },
      {
        name: "voided",
        type: "bool",
        internalType: "bool",
      },
      {
        name: "secretHash",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "agreementsForParty",
    inputs: [
      {
        name: "",
        type: "address",
        internalType: "address",
      },
      {
        name: "",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "allPartiesSigned",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bool",
        internalType: "bool",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "boundIdsOf",
    inputs: [
      {
        name: "creator",
        type: "address",
        internalType: "address",
      },
      {
        name: "template",
        type: "tuple",
        internalType: "struct ICyberAgreementRegistry.Template",
        components: [
          {
            name: "legalContractUri",
            type: "string",
            internalType: "string",
          },
          {
            name: "title",
            type: "string",
            internalType: "string",
          },
          {
            name: "globalFields",
            type: "string[]",
            internalType: "string[]",
          },
          {
            name: "partyFields",
            type: "string[]",
            internalType: "string[]",
          },
        ],
      },
      {
        name: "salt",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "globalValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "parties",
        type: "address[]",
        internalType: "address[]",
      },
      {
        name: "partyValues",
        type: "string[][]",
        internalType: "string[][]",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "conditions",
        type: "tuple[][]",
        internalType: "struct SignerCondition[][]",
        components: [
          {
            name: "kind",
            type: "bytes32",
            internalType: "bytes32",
          },
          {
            name: "params",
            type: "bytes",
            internalType: "bytes",
          },
        ],
      },
    ],
    outputs: [
      {
        name: "templateId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "pure",
  },
  {
    type: "function",
    name: "closedAgreementValues",
    inputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    outputs: [
      {
        name: "",
        type: "string",
        internalType: "string",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "createBoundContract",
    inputs: [
      {
        name: "template",
        type: "tuple",
        internalType: "struct ICyberAgreementRegistry.Template",
        components: [
          {
            name: "legalContractUri",
            type: "string",
            internalType: "string",
          },
          {
            name: "title",
            type: "string",
            internalType: "string",
          },
          {
            name: "globalFields",
            type: "string[]",
            internalType: "string[]",
          },
          {
            name: "partyFields",
            type: "string[]",
            internalType: "string[]",
          },
        ],
      },
      {
        name: "salt",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "globalValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "parties",
        type: "address[]",
        internalType: "address[]",
      },
      {
        name: "partyValues",
        type: "string[][]",
        internalType: "string[][]",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    outputs: [
      {
        name: "templateId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "createBoundContract",
    inputs: [
      {
        name: "template",
        type: "tuple",
        internalType: "struct ICyberAgreementRegistry.Template",
        components: [
          {
            name: "legalContractUri",
            type: "string",
            internalType: "string",
          },
          {
            name: "title",
            type: "string",
            internalType: "string",
          },
          {
            name: "globalFields",
            type: "string[]",
            internalType: "string[]",
          },
          {
            name: "partyFields",
            type: "string[]",
            internalType: "string[]",
          },
        ],
      },
      {
        name: "salt",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "globalValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "parties",
        type: "address[]",
        internalType: "address[]",
      },
      {
        name: "partyValues",
        type: "string[][]",
        internalType: "string[][]",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "conditions",
        type: "tuple[][]",
        internalType: "struct SignerCondition[][]",
        components: [
          {
            name: "kind",
            type: "bytes32",
            internalType: "bytes32",
          },
          {
            name: "params",
            type: "bytes",
            internalType: "bytes",
          },
        ],
      },
    ],
    outputs: [
      {
        name: "templateId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "createBoundContractAndSignFor",
    inputs: [
      {
        name: "template",
        type: "tuple",
        internalType: "struct ICyberAgreementRegistry.Template",
        components: [
          {
            name: "legalContractUri",
            type: "string",
            internalType: "string",
          },
          {
            name: "title",
            type: "string",
            internalType: "string",
          },
          {
            name: "globalFields",
            type: "string[]",
            internalType: "string[]",
          },
          {
            name: "partyFields",
            type: "string[]",
            internalType: "string[]",
          },
        ],
      },
      {
        name: "salt",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "globalValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "parties",
        type: "address[]",
        internalType: "address[]",
      },
      {
        name: "partyValues",
        type: "string[][]",
        internalType: "string[][]",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "conditions",
        type: "tuple[][]",
        internalType: "struct SignerCondition[][]",
        components: [
          {
            name: "kind",
            type: "bytes32",
            internalType: "bytes32",
          },
          {
            name: "params",
            type: "bytes",
            internalType: "bytes",
          },
        ],
      },
      {
        name: "creatorEvidence",
        type: "bytes[]",
        internalType: "bytes[]",
      },
      {
        name: "creatorSignature",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [
      {
        name: "templateId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "createBoundContractAndSignFor",
    inputs: [
      {
        name: "template",
        type: "tuple",
        internalType: "struct ICyberAgreementRegistry.Template",
        components: [
          {
            name: "legalContractUri",
            type: "string",
            internalType: "string",
          },
          {
            name: "title",
            type: "string",
            internalType: "string",
          },
          {
            name: "globalFields",
            type: "string[]",
            internalType: "string[]",
          },
          {
            name: "partyFields",
            type: "string[]",
            internalType: "string[]",
          },
        ],
      },
      {
        name: "salt",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "globalValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "parties",
        type: "address[]",
        internalType: "address[]",
      },
      {
        name: "partyValues",
        type: "string[][]",
        internalType: "string[][]",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "creatorSignature",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [
      {
        name: "templateId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "createContract",
    inputs: [
      {
        name: "templateId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "salt",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "globalValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "parties",
        type: "address[]",
        internalType: "address[]",
      },
      {
        name: "partyValues",
        type: "string[][]",
        internalType: "string[][]",
      },
      {
        name: "secretHash",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "finalizer",
        type: "address",
        internalType: "address",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    outputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "createTemplate",
    inputs: [
      {
        name: "templateId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "title",
        type: "string",
        internalType: "string",
      },
      {
        name: "legalContractUri",
        type: "string",
        internalType: "string",
      },
      {
        name: "globalFields",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "partyFields",
        type: "string[]",
        internalType: "string[]",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "delegations",
    inputs: [
      {
        name: "",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "delegate",
        type: "address",
        internalType: "address",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "finalizeContract",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "getAgreementsForParty",
    inputs: [
      {
        name: "party",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bytes32[]",
        internalType: "bytes32[]",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "getContractDetails",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "templateId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "legalContractUri",
        type: "string",
        internalType: "string",
      },
      {
        name: "globalFields",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "partyFields",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "globalValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "parties",
        type: "address[]",
        internalType: "address[]",
      },
      {
        name: "partyValues",
        type: "string[][]",
        internalType: "string[][]",
      },
      {
        name: "signedAt",
        type: "uint256[]",
        internalType: "uint256[]",
      },
      {
        name: "numSignatures",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "isComplete",
        type: "bool",
        internalType: "bool",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "getContractJson",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "",
        type: "string",
        internalType: "string",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "getDelegation",
    inputs: [
      {
        name: "delegator",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "delegate",
        type: "address",
        internalType: "address",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "getParties",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "",
        type: "address[]",
        internalType: "address[]",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "getSignatureTimestamp",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "signer",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "getSignerConditionConfig",
    inputs: [
      {
        name: "kind",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "getSignerValues",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "signer",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "signerValues",
        type: "string[]",
        internalType: "string[]",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "getTemplateDetails",
    inputs: [
      {
        name: "templateId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "legalContractUri",
        type: "string",
        internalType: "string",
      },
      {
        name: "title",
        type: "string",
        internalType: "string",
      },
      {
        name: "globalFields",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "signerFields",
        type: "string[]",
        internalType: "string[]",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "getVoidRequestedBy",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "",
        type: "address[]",
        internalType: "address[]",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "hasSigned",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "signer",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bool",
        internalType: "bool",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "initialize",
    inputs: [
      {
        name: "_auth",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "isFinalized",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bool",
        internalType: "bool",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "isLegacyEscrowFinalizer",
    inputs: [
      {
        name: "finalizer",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bool",
        internalType: "bool",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "isValidDelegate",
    inputs: [
      {
        name: "delegator",
        type: "address",
        internalType: "address",
      },
      {
        name: "delegate",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bool",
        internalType: "bool",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "isValidDelegation",
    inputs: [
      {
        name: "delegator",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bool",
        internalType: "bool",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "isVoided",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bool",
        internalType: "bool",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "name",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "string",
        internalType: "string",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "proxiableUUID",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "revokeDelegation",
    inputs: [],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "setDelegation",
    inputs: [
      {
        name: "delegate",
        type: "address",
        internalType: "address",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "setLegacyEscrowFinalizer",
    inputs: [
      {
        name: "finalizer",
        type: "address",
        internalType: "address",
      },
      {
        name: "allowed",
        type: "bool",
        internalType: "bool",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "setSignerConditionConfig",
    inputs: [
      {
        name: "kind",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "config",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "signContract",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "partyValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "signature",
        type: "bytes",
        internalType: "bytes",
      },
      {
        name: "fillUnallocated",
        type: "bool",
        internalType: "bool",
      },
      {
        name: "secret",
        type: "string",
        internalType: "string",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "signContractFor",
    inputs: [
      {
        name: "signer",
        type: "address",
        internalType: "address",
      },
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "partyValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "signature",
        type: "bytes",
        internalType: "bytes",
      },
      {
        name: "fillUnallocated",
        type: "bool",
        internalType: "bool",
      },
      {
        name: "secret",
        type: "string",
        internalType: "string",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "signContractWithEscrow",
    inputs: [
      {
        name: "escrowSigner",
        type: "address",
        internalType: "address",
      },
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "partyValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "attestation",
        type: "tuple",
        internalType: "struct ICyberAgreementRegistry.EscrowAttestation",
        components: [
          {
            name: "domainName",
            type: "string",
            internalType: "string",
          },
          {
            name: "domainVersion",
            type: "string",
            internalType: "string",
          },
          {
            name: "structHash",
            type: "bytes32",
            internalType: "bytes32",
          },
          {
            name: "signature",
            type: "bytes",
            internalType: "bytes",
          },
        ],
      },
      {
        name: "fillUnallocated",
        type: "bool",
        internalType: "bool",
      },
      {
        name: "secret",
        type: "string",
        internalType: "string",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "signContractWithEscrow",
    inputs: [
      {
        name: "escrowSigner",
        type: "address",
        internalType: "address",
      },
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "partyValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "",
        type: "bytes",
        internalType: "bytes",
      },
      {
        name: "fillUnallocated",
        type: "bool",
        internalType: "bool",
      },
      {
        name: "secret",
        type: "string",
        internalType: "string",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "signContractWithEvidenceFor",
    inputs: [
      {
        name: "signer",
        type: "address",
        internalType: "address",
      },
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "partyValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "evidence",
        type: "bytes[]",
        internalType: "bytes[]",
      },
      {
        name: "signature",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "templates",
    inputs: [
      {
        name: "",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    outputs: [
      {
        name: "legalContractUri",
        type: "string",
        internalType: "string",
      },
      {
        name: "title",
        type: "string",
        internalType: "string",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "upgradeToAndCall",
    inputs: [
      {
        name: "newImplementation",
        type: "address",
        internalType: "address",
      },
      {
        name: "data",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [],
    stateMutability: "payable",
  },
  {
    type: "function",
    name: "userRoles",
    inputs: [
      {
        name: "user",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "version",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "string",
        internalType: "string",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "voidContractFor",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "party",
        type: "address",
        internalType: "address",
      },
      {
        name: "signature",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "event",
    name: "AgreementSigned",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "party",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "timestamp",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "ContractCreated",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "templateId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "parties",
        type: "address[]",
        indexed: false,
        internalType: "address[]",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "ContractFinalized",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "finalizer",
        type: "address",
        indexed: false,
        internalType: "address",
      },
      {
        name: "timestamp",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "ContractFullySigned",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "timestamp",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "ContractVoided",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "voidSigners",
        type: "address[]",
        indexed: false,
        internalType: "address[]",
      },
      {
        name: "timestamp",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "DelegationRevoked",
    inputs: [
      {
        name: "delegator",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "delegate",
        type: "address",
        indexed: true,
        internalType: "address",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "DelegationSet",
    inputs: [
      {
        name: "delegator",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "delegate",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "expiry",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "Initialized",
    inputs: [
      {
        name: "version",
        type: "uint64",
        indexed: false,
        internalType: "uint64",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "LegacyEscrowFinalizerSet",
    inputs: [
      {
        name: "finalizer",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "allowed",
        type: "bool",
        indexed: false,
        internalType: "bool",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "SignerConditionConfigSet",
    inputs: [
      {
        name: "kind",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "config",
        type: "bytes",
        indexed: false,
        internalType: "bytes",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "SignerConditionMet",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "party",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "index",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "kind",
        type: "bytes32",
        indexed: false,
        internalType: "bytes32",
      },
      {
        name: "result",
        type: "bytes",
        indexed: false,
        internalType: "bytes",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "SignerConditionSet",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "party",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "index",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "kind",
        type: "bytes32",
        indexed: false,
        internalType: "bytes32",
      },
      {
        name: "params",
        type: "bytes",
        indexed: false,
        internalType: "bytes",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "TemplateCreated",
    inputs: [
      {
        name: "templateId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "title",
        type: "string",
        indexed: true,
        internalType: "string",
      },
      {
        name: "legalContractUri",
        type: "string",
        indexed: false,
        internalType: "string",
      },
      {
        name: "globalFields",
        type: "string[]",
        indexed: false,
        internalType: "string[]",
      },
      {
        name: "signerFields",
        type: "string[]",
        indexed: false,
        internalType: "string[]",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "Upgraded",
    inputs: [
      {
        name: "implementation",
        type: "address",
        indexed: true,
        internalType: "address",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "VoidRequested",
    inputs: [
      {
        name: "contractId",
        type: "bytes32",
        indexed: true,
        internalType: "bytes32",
      },
      {
        name: "party",
        type: "address",
        indexed: true,
        internalType: "address",
      },
    ],
    anonymous: false,
  },
  {
    type: "error",
    name: "AddressEmptyCode",
    inputs: [
      {
        name: "target",
        type: "address",
        internalType: "address",
      },
    ],
  },
  {
    type: "error",
    name: "AlreadySigned",
    inputs: [],
  },
  {
    type: "error",
    name: "BorgAuthACL_ZeroAddress",
    inputs: [],
  },
  {
    type: "error",
    name: "ClosedAgreementPartyValueMismatch",
    inputs: [],
  },
  {
    type: "error",
    name: "ContractAlreadyExists",
    inputs: [],
  },
  {
    type: "error",
    name: "ContractAlreadyFinalized",
    inputs: [],
  },
  {
    type: "error",
    name: "ContractAlreadyVoided",
    inputs: [],
  },
  {
    type: "error",
    name: "ContractDoesNotExist",
    inputs: [],
  },
  {
    type: "error",
    name: "ContractExpired",
    inputs: [],
  },
  {
    type: "error",
    name: "ContractNotFullySigned",
    inputs: [],
  },
  {
    type: "error",
    name: "DelegateIsSelf",
    inputs: [],
  },
  {
    type: "error",
    name: "DelegateZeroAddress",
    inputs: [],
  },
  {
    type: "error",
    name: "DuplicateParty",
    inputs: [],
  },
  {
    type: "error",
    name: "ECDSAInvalidSignature",
    inputs: [],
  },
  {
    type: "error",
    name: "ECDSAInvalidSignatureLength",
    inputs: [
      {
        name: "length",
        type: "uint256",
        internalType: "uint256",
      },
    ],
  },
  {
    type: "error",
    name: "ECDSAInvalidSignatureS",
    inputs: [
      {
        name: "s",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
  },
  {
    type: "error",
    name: "ERC1967InvalidImplementation",
    inputs: [
      {
        name: "implementation",
        type: "address",
        internalType: "address",
      },
    ],
  },
  {
    type: "error",
    name: "ERC1967NonPayable",
    inputs: [],
  },
  {
    type: "error",
    name: "EvidenceLengthMismatch",
    inputs: [],
  },
  {
    type: "error",
    name: "EvidenceRequired",
    inputs: [],
  },
  {
    type: "error",
    name: "ExpiryNotInFuture",
    inputs: [],
  },
  {
    type: "error",
    name: "FailedCall",
    inputs: [],
  },
  {
    type: "error",
    name: "FinalizerNotDefined",
    inputs: [],
  },
  {
    type: "error",
    name: "FirstPartyZeroAddress",
    inputs: [],
  },
  {
    type: "error",
    name: "InvalidInitialization",
    inputs: [],
  },
  {
    type: "error",
    name: "InvalidPartyCount",
    inputs: [],
  },
  {
    type: "error",
    name: "InvalidSecret",
    inputs: [],
  },
  {
    type: "error",
    name: "LegacyEscrowFinalizerNotAllowed",
    inputs: [],
  },
  {
    type: "error",
    name: "MismatchedFieldsLength",
    inputs: [],
  },
  {
    type: "error",
    name: "MismatchedPartyValuesLength",
    inputs: [],
  },
  {
    type: "error",
    name: "NoSignerConditions",
    inputs: [],
  },
  {
    type: "error",
    name: "NotAParty",
    inputs: [],
  },
  {
    type: "error",
    name: "NotFinalizer",
    inputs: [],
  },
  {
    type: "error",
    name: "NotInitializing",
    inputs: [],
  },
  {
    type: "error",
    name: "OpenSlotHasSignerConditions",
    inputs: [],
  },
  {
    type: "error",
    name: "SignatureVerificationFailed",
    inputs: [],
  },
  {
    type: "error",
    name: "SignerConditionsLengthMismatch",
    inputs: [],
  },
  {
    type: "error",
    name: "TemplateAlreadyExists",
    inputs: [],
  },
  {
    type: "error",
    name: "TemplateDoesNotExist",
    inputs: [],
  },
  {
    type: "error",
    name: "TitleEmpty",
    inputs: [],
  },
  {
    type: "error",
    name: "UUPSUnauthorizedCallContext",
    inputs: [],
  },
  {
    type: "error",
    name: "UUPSUnsupportedProxiableUUID",
    inputs: [
      {
        name: "slot",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
  },
  {
    type: "error",
    name: "UnknownSignerConditionKind",
    inputs: [
      {
        name: "kind",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
  },
  {
    type: "function",
    name: "createStandaloneContractAndSign",
    inputs: [
      {
        name: "title",
        type: "string",
        internalType: "string",
      },
      {
        name: "legalContractUri",
        type: "string",
        internalType: "string",
      },
      {
        name: "globalFields",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "partyFields",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "salt",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "globalValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "parties",
        type: "address[]",
        internalType: "address[]",
      },
      {
        name: "partyValues",
        type: "string[][]",
        internalType: "string[][]",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "signature",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "createStandaloneContractAndSignFor",
    inputs: [
      {
        name: "title",
        type: "string",
        internalType: "string",
      },
      {
        name: "legalContractUri",
        type: "string",
        internalType: "string",
      },
      {
        name: "globalFields",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "partyFields",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "salt",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "globalValues",
        type: "string[]",
        internalType: "string[]",
      },
      {
        name: "parties",
        type: "address[]",
        internalType: "address[]",
      },
      {
        name: "partyValues",
        type: "string[][]",
        internalType: "string[][]",
      },
      {
        name: "expiry",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "signer",
        type: "address",
        internalType: "address",
      },
      {
        name: "signature",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [
      {
        name: "contractId",
        type: "bytes32",
        internalType: "bytes32",
      },
    ],
    stateMutability: "nonpayable",
  },
] as const;
