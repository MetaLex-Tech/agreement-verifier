/** Synced from cybercorps-contracts origin/develop (1b6f4a6): src/libs/conditions/secondary/HolderCapCondition.sol. */
export const holderCapConditionAbi = [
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
    name: "checkCondition",
    inputs: [
      {
        name: "dealManager",
        type: "address",
        internalType: "contract IDealManager",
      },
      {
        name: "",
        type: "bytes4",
        internalType: "bytes4",
      },
      {
        name: "offerId",
        type: "bytes32",
        internalType: "bytes32",
      },
      {
        name: "agreementId",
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
    name: "classLimits",
    inputs: [
      {
        name: "spv",
        type: "address",
        internalType: "address",
      },
      {
        name: "printer",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "tuple",
        internalType: "struct HolderCapCondition.ClassLimits",
        components: [
          {
            name: "totalCap",
            type: "uint256",
            internalType: "uint256",
          },
          {
            name: "nonAccreditedCap",
            type: "uint256",
            internalType: "uint256",
          },
          {
            name: "excludePlanOnly",
            type: "bool",
            internalType: "bool",
          },
          {
            name: "configured",
            type: "bool",
            internalType: "bool",
          },
        ],
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "configs",
    inputs: [
      {
        name: "spv",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "tuple",
        internalType: "struct HolderCapCondition.SpvConfig",
        components: [
          {
            name: "icaException",
            type: "uint8",
            internalType: "enum HolderCapCondition.IcaException",
          },
          {
            name: "cap",
            type: "uint256",
            internalType: "uint256",
          },
          {
            name: "usResidentOnlyCount",
            type: "bool",
            internalType: "bool",
          },
          {
            name: "blockUsInvestors",
            type: "bool",
            internalType: "bool",
          },
          {
            name: "configured",
            type: "bool",
            internalType: "bool",
          },
        ],
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "holderTracker",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "address",
        internalType: "address",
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
    name: "printerConfigs",
    inputs: [
      {
        name: "spv",
        type: "address",
        internalType: "address",
      },
      {
        name: "printer",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "tuple",
        internalType: "struct HolderCapCondition.SpvConfig",
        components: [
          {
            name: "icaException",
            type: "uint8",
            internalType: "enum HolderCapCondition.IcaException",
          },
          {
            name: "cap",
            type: "uint256",
            internalType: "uint256",
          },
          {
            name: "usResidentOnlyCount",
            type: "bool",
            internalType: "bool",
          },
          {
            name: "blockUsInvestors",
            type: "bool",
            internalType: "bool",
          },
          {
            name: "configured",
            type: "bool",
            internalType: "bool",
          },
        ],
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
    name: "removeClassLimits",
    inputs: [
      {
        name: "spv",
        type: "address",
        internalType: "address",
      },
      {
        name: "printer",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "removePrinterConfig",
    inputs: [
      {
        name: "spv",
        type: "address",
        internalType: "address",
      },
      {
        name: "printer",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "setClassLimits",
    inputs: [
      {
        name: "spv",
        type: "address",
        internalType: "address",
      },
      {
        name: "printer",
        type: "address",
        internalType: "address",
      },
      {
        name: "totalCap",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "nonAccreditedCap",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "excludePlanOnly",
        type: "bool",
        internalType: "bool",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "setConfig",
    inputs: [
      {
        name: "spv",
        type: "address",
        internalType: "address",
      },
      {
        name: "_icaException",
        type: "uint8",
        internalType: "enum HolderCapCondition.IcaException",
      },
      {
        name: "_cap",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "_usResidentOnlyCount",
        type: "bool",
        internalType: "bool",
      },
      {
        name: "_blockUsInvestors",
        type: "bool",
        internalType: "bool",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "setHolderTracker",
    inputs: [
      {
        name: "tracker",
        type: "address",
        internalType: "address",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "setPrinterConfig",
    inputs: [
      {
        name: "spv",
        type: "address",
        internalType: "address",
      },
      {
        name: "printer",
        type: "address",
        internalType: "address",
      },
      {
        name: "_icaException",
        type: "uint8",
        internalType: "enum HolderCapCondition.IcaException",
      },
      {
        name: "_cap",
        type: "uint256",
        internalType: "uint256",
      },
      {
        name: "_usResidentOnlyCount",
        type: "bool",
        internalType: "bool",
      },
      {
        name: "_blockUsInvestors",
        type: "bool",
        internalType: "bool",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "supportsInterface",
    inputs: [
      {
        name: "interfaceId",
        type: "bytes4",
        internalType: "bytes4",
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
    type: "event",
    name: "ClassLimitsRemoved",
    inputs: [
      {
        name: "spv",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "printer",
        type: "address",
        indexed: true,
        internalType: "address",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "ClassLimitsUpdated",
    inputs: [
      {
        name: "spv",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "printer",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "totalCap",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "nonAccreditedCap",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "excludePlanOnly",
        type: "bool",
        indexed: false,
        internalType: "bool",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "ConfigUpdated",
    inputs: [
      {
        name: "spv",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "icaException",
        type: "uint8",
        indexed: false,
        internalType: "enum HolderCapCondition.IcaException",
      },
      {
        name: "cap",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "usResidentOnlyCount",
        type: "bool",
        indexed: false,
        internalType: "bool",
      },
      {
        name: "blockUsInvestors",
        type: "bool",
        indexed: false,
        internalType: "bool",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "HolderTrackerUpdated",
    inputs: [
      {
        name: "tracker",
        type: "address",
        indexed: true,
        internalType: "address",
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
    name: "PrinterConfigRemoved",
    inputs: [
      {
        name: "spv",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "printer",
        type: "address",
        indexed: true,
        internalType: "address",
      },
    ],
    anonymous: false,
  },
  {
    type: "event",
    name: "PrinterConfigUpdated",
    inputs: [
      {
        name: "spv",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "printer",
        type: "address",
        indexed: true,
        internalType: "address",
      },
      {
        name: "icaException",
        type: "uint8",
        indexed: false,
        internalType: "enum HolderCapCondition.IcaException",
      },
      {
        name: "cap",
        type: "uint256",
        indexed: false,
        internalType: "uint256",
      },
      {
        name: "usResidentOnlyCount",
        type: "bool",
        indexed: false,
        internalType: "bool",
      },
      {
        name: "blockUsInvestors",
        type: "bool",
        indexed: false,
        internalType: "bool",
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
    name: "BorgAuthACL_ZeroAddress",
    inputs: [],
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
    name: "FailedCall",
    inputs: [],
  },
  {
    type: "error",
    name: "InvalidInitialization",
    inputs: [],
  },
  {
    type: "error",
    name: "InvalidPrinter",
    inputs: [],
  },
  {
    type: "error",
    name: "InvalidSpv",
    inputs: [],
  },
  {
    type: "error",
    name: "NotInitializing",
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
] as const;
