export { default as aceSafeV2Legends } from "../templates/primary-round/ace-safe-v2-legends.json" with {
  type: "json",
};
export const aceSafeV2Editions = [
  {
    id: "0x6163655f736166655f7265675f645f76325f3000000000000000000000000000",
    title: "ace_safe_reg_d_v2_0",
    cid: "bafybeiesyd3lxdgexp5okkqrofzkb4tgh7wykee537ikrc3v34ktoiwsz4",
    instrument: "ACE SAFE",
    regulation: "Reg D",
    aceEdition: "2.0",
    safeUri:
      "ipfs://bafybeic27va4vjrqongbh4arc3aoojkfng5hmwtmuqvmyec55rbpfbw5oy",
  },
  {
    id: "0x6163655f736166655f7265675f735f76325f3000000000000000000000000000",
    title: "ace_safe_reg_s_v2_0",
    cid: "bafybeib4opaw2fc2daafzsrmzjmihpymbih6hdvlgur2k2ht5xzfnoj4vy",
    instrument: "ACE SAFE",
    regulation: "Reg S",
    aceEdition: "2.0",
    safeUri:
      "ipfs://bafybeifxyje3n6k6lkf4eociaacfd743um4d7i6om4jjfoe4jrckgxmjly",
  },
] as const;

// Both registrations were verified on each of these networks.
export const hasAceSafeV2 = (chainId?: number) =>
  chainId !== undefined && [1, 8453, 42161, 4663].includes(chainId);
