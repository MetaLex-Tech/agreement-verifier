/** Synced from cybercorps-contracts origin/develop (1b6f4a6): src/storage/extensions/FundInterestExtensionV3.sol. */
export const fundInterestExtensionV3Abi = [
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
    name: "EXTENSION_TYPE",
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
    name: "acquisitionDate",
    inputs: [
      {
        name: "data",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [
      {
        name: "",
        type: "uint64",
        internalType: "uint64",
      },
    ],
    stateMutability: "pure",
  },
  {
    type: "function",
    name: "decodeExtensionData",
    inputs: [
      {
        name: "data",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [
      {
        name: "",
        type: "tuple",
        internalType: "struct FundInterestData",
        components: [
          {
            name: "acquisitionDate",
            type: "uint64",
            internalType: "uint64",
          },
          {
            name: "tackedFromAcquisitionDate",
            type: "uint64",
            internalType: "uint64",
          },
          {
            name: "isAffiliateOrControlPerson",
            type: "bool",
            internalType: "bool",
          },
          {
            name: "customProvisions",
            type: "string",
            internalType: "string",
          },
        ],
      },
    ],
    stateMutability: "pure",
  },
  {
    type: "function",
    name: "decodeSeriesExtensionData",
    inputs: [
      {
        name: "data",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [
      {
        name: "",
        type: "tuple",
        internalType: "struct FundInterestSeriesData",
        components: [
          {
            name: "interestClass",
            type: "string",
            internalType: "string",
          },
          {
            name: "fundEntityType",
            type: "string",
            internalType: "string",
          },
          {
            name: "icaExceptionRelied",
            type: "string",
            internalType: "string",
          },
          {
            name: "managementFeeRateBps",
            type: "uint16",
            internalType: "uint16",
          },
          {
            name: "carriedInterestRateBps",
            type: "uint16",
            internalType: "uint16",
          },
          {
            name: "distributionWaterfallPosition",
            type: "string",
            internalType: "string",
          },
          {
            name: "governingDocumentURIs",
            type: "string[]",
            internalType: "string[]",
          },
          {
            name: "securityIdentification",
            type: "tuple",
            internalType: "struct SecurityIdentification",
            components: [
              {
                name: "securityID",
                type: "string",
                internalType: "string",
              },
              {
                name: "securityIDSource",
                type: "string",
                internalType: "string",
              },
              {
                name: "securityType",
                type: "string",
                internalType: "string",
              },
              {
                name: "securityDesc",
                type: "string",
                internalType: "string",
              },
              {
                name: "issuer",
                type: "string",
                internalType: "string",
              },
            ],
          },
        ],
      },
    ],
    stateMutability: "pure",
  },
  {
    type: "function",
    name: "encodeExtensionData",
    inputs: [
      {
        name: "data",
        type: "tuple",
        internalType: "struct FundInterestData",
        components: [
          {
            name: "acquisitionDate",
            type: "uint64",
            internalType: "uint64",
          },
          {
            name: "tackedFromAcquisitionDate",
            type: "uint64",
            internalType: "uint64",
          },
          {
            name: "isAffiliateOrControlPerson",
            type: "bool",
            internalType: "bool",
          },
          {
            name: "customProvisions",
            type: "string",
            internalType: "string",
          },
        ],
      },
    ],
    outputs: [
      {
        name: "",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    stateMutability: "pure",
  },
  {
    type: "function",
    name: "encodeSeriesExtensionData",
    inputs: [
      {
        name: "data",
        type: "tuple",
        internalType: "struct FundInterestSeriesData",
        components: [
          {
            name: "interestClass",
            type: "string",
            internalType: "string",
          },
          {
            name: "fundEntityType",
            type: "string",
            internalType: "string",
          },
          {
            name: "icaExceptionRelied",
            type: "string",
            internalType: "string",
          },
          {
            name: "managementFeeRateBps",
            type: "uint16",
            internalType: "uint16",
          },
          {
            name: "carriedInterestRateBps",
            type: "uint16",
            internalType: "uint16",
          },
          {
            name: "distributionWaterfallPosition",
            type: "string",
            internalType: "string",
          },
          {
            name: "governingDocumentURIs",
            type: "string[]",
            internalType: "string[]",
          },
          {
            name: "securityIdentification",
            type: "tuple",
            internalType: "struct SecurityIdentification",
            components: [
              {
                name: "securityID",
                type: "string",
                internalType: "string",
              },
              {
                name: "securityIDSource",
                type: "string",
                internalType: "string",
              },
              {
                name: "securityType",
                type: "string",
                internalType: "string",
              },
              {
                name: "securityDesc",
                type: "string",
                internalType: "string",
              },
              {
                name: "issuer",
                type: "string",
                internalType: "string",
              },
            ],
          },
        ],
      },
    ],
    outputs: [
      {
        name: "",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    stateMutability: "pure",
  },
  {
    type: "function",
    name: "getExtensionURI",
    inputs: [
      {
        name: "data",
        type: "bytes",
        internalType: "bytes",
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
    name: "getResolvedExtensionURI",
    inputs: [
      {
        name: "printer",
        type: "address",
        internalType: "address",
      },
      {
        name: "tokenId",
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
    name: "resolveCert",
    inputs: [
      {
        name: "printer",
        type: "address",
        internalType: "address",
      },
      {
        name: "tokenId",
        type: "uint256",
        internalType: "uint256",
      },
    ],
    outputs: [
      {
        name: "resolved",
        type: "tuple",
        internalType: "struct FundInterestResolvedData",
        components: [
          {
            name: "series",
            type: "tuple",
            internalType: "struct FundInterestSeriesData",
            components: [
              {
                name: "interestClass",
                type: "string",
                internalType: "string",
              },
              {
                name: "fundEntityType",
                type: "string",
                internalType: "string",
              },
              {
                name: "icaExceptionRelied",
                type: "string",
                internalType: "string",
              },
              {
                name: "managementFeeRateBps",
                type: "uint16",
                internalType: "uint16",
              },
              {
                name: "carriedInterestRateBps",
                type: "uint16",
                internalType: "uint16",
              },
              {
                name: "distributionWaterfallPosition",
                type: "string",
                internalType: "string",
              },
              {
                name: "governingDocumentURIs",
                type: "string[]",
                internalType: "string[]",
              },
              {
                name: "securityIdentification",
                type: "tuple",
                internalType: "struct SecurityIdentification",
                components: [
                  {
                    name: "securityID",
                    type: "string",
                    internalType: "string",
                  },
                  {
                    name: "securityIDSource",
                    type: "string",
                    internalType: "string",
                  },
                  {
                    name: "securityType",
                    type: "string",
                    internalType: "string",
                  },
                  {
                    name: "securityDesc",
                    type: "string",
                    internalType: "string",
                  },
                  {
                    name: "issuer",
                    type: "string",
                    internalType: "string",
                  },
                ],
              },
            ],
          },
          {
            name: "certificate",
            type: "tuple",
            internalType: "struct FundInterestData",
            components: [
              {
                name: "acquisitionDate",
                type: "uint64",
                internalType: "uint64",
              },
              {
                name: "tackedFromAcquisitionDate",
                type: "uint64",
                internalType: "uint64",
              },
              {
                name: "isAffiliateOrControlPerson",
                type: "bool",
                internalType: "bool",
              },
              {
                name: "customProvisions",
                type: "string",
                internalType: "string",
              },
            ],
          },
        ],
      },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "supportsExtensionType",
    inputs: [
      {
        name: "extensionType",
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
    stateMutability: "pure",
  },
  {
    type: "function",
    name: "supportsResolvedExtensionData",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "bool",
        internalType: "bool",
      },
    ],
    stateMutability: "pure",
  },
  {
    type: "function",
    name: "tackedFromAcquisitionDate",
    inputs: [
      {
        name: "data",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    outputs: [
      {
        name: "",
        type: "uint64",
        internalType: "uint64",
      },
    ],
    stateMutability: "pure",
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
    name: "withTackedFrom",
    inputs: [
      {
        name: "data",
        type: "bytes",
        internalType: "bytes",
      },
      {
        name: "ts",
        type: "uint64",
        internalType: "uint64",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bytes",
        internalType: "bytes",
      },
    ],
    stateMutability: "pure",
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
