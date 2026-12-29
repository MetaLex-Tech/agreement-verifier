import { toHex } from "viem";
import type {
  CyberFormsV2Instrument,
  CyberFormsV2PacketKind,
  CyberFormsV2Regulation,
} from "./cyberFormsV2";
import {
  cyberFormsV2GlobalFields,
  cyberFormsV2PartyFields,
  verifyCyberFormsV2Template,
} from "./cyberFormsV2Editions";
import { safteGlobalFields, saftGlobalFields } from "./safteTerms";
import { warrantGlobalFields } from "./tokenWarrantTerms";

type TitleOf<Tag extends string> =
  `mlx_${CyberFormsV2PacketKind}_reg_${"d" | "s"}_${Tag}`;
type Publication = {
  /** The registered (dark) full agreement's content address. */
  cid: string;
  sha256: string;
  /** The dark stand-alone instruments that the certificates name, in order. */
  instrumentCids: readonly string[];
};

/**
 * Publication of the eight v2.1 editions (purchase agreement V3.1 with the
 * SAFE, the SAFE with token warrant, the SAFT or the SAFTE v2.1, each in
 * Reg D and Reg S), published 2026-11-20 from the files written by
 * `bun run --cwd packages/legal-documents cyberforms:v2.1-pdfs <folder>`
 * (receipt in notes/verification/cyberforms-v2.1-publication.json; all 34
 * files matched their SHA-256 through the gateway). Each records the
 * registered (dark) full agreement's content address and SHA-256 and the
 * dark stand-alone instruments' content addresses. A full agreement is
 * larger than one 256 KiB block, so its address is the dag-pb root.
 *
 * Recording publication does not make v2.1 readable or selectable: no app
 * lookup or release manifest reads this table.
 */
export const cyberFormsV21Publication: Record<
  TitleOf<"v2_1">,
  Publication | null
> = {
  mlx_safe_reg_d_v2_1: {
    cid: "bafybeihqel5diceuqncig3jzpj3h7yztutevvttba6sl2j7gsukneumxei",
    sha256: "90591b95e1b355ecd8cfd3672f7cc692301c3a7b327632f172c7863798b13e75",
    instrumentCids: [
      "bafkreiacbc2f6xu2jsvi6zytfp2crqo5a3cnx5fnkkbcep6udedgl2hm2m",
    ],
  },
  mlx_safe_reg_s_v2_1: {
    cid: "bafybeiftbw77zwnal4z6p3tundd4yiydxy5vbyegcnxu4a2iokzig2gogy",
    sha256: "8711a2ef7c23fd976d5f744b61940431fb29fbbd4d20ee4a00e740236bf5acee",
    instrumentCids: [
      "bafkreidu5ufxc2vlmufdoeviyvks6efhjkcgejzyw5k2nvkny427fonrvu",
    ],
  },
  mlx_safe_tw_reg_d_v2_1: {
    cid: "bafybeick6aak6ro34kolbhx6ipwokvqvogt5k6ovyyixs52nwocbvsl5bi",
    sha256: "9452b1107682c9fa913ca290374634b7c882f1d42c720717cb6416692de738ac",
    instrumentCids: [
      "bafkreiacbc2f6xu2jsvi6zytfp2crqo5a3cnx5fnkkbcep6udedgl2hm2m",
      "bafkreiamvoitwyy66ou6njalpcqpxnnvm7jvngiyidvqj3n5btd7liycxq",
    ],
  },
  mlx_safe_tw_reg_s_v2_1: {
    cid: "bafybeiahvm72wj4wcog3ti35vuarbhvbdvgwoz6pm4dpvrtcyssrexq7y4",
    sha256: "edfb1282b79dd8844b7669f5dcb39adf55c4ed924a3310b58a62c8b7a3f4a1e1",
    instrumentCids: [
      "bafkreidu5ufxc2vlmufdoeviyvks6efhjkcgejzyw5k2nvkny427fonrvu",
      "bafkreihxnvepiqqb7n7sdooe3x5m5i5ggatf4llczqfjvh7dkyjlk2jcva",
    ],
  },
  mlx_saft_reg_d_v2_1: {
    cid: "bafybeidmenuuexcqkckrnddjlwuceni64foxrpdempndp25lvlvvhd5ykq",
    sha256: "480b09ad35829364b790b813b74d6ee6c3cc8443daf29a806a6a7641b7b464a1",
    instrumentCids: [
      "bafkreibob4xuel4bxoxikce3kmio5r3hovz6uw6okq7234n4l6q5434afa",
    ],
  },
  mlx_saft_reg_s_v2_1: {
    cid: "bafybeidmaymukqeltkbc2kzf4htazz2xl2dxedjpxfj6dwdqrvxhpbgfiq",
    sha256: "095d71168797dd3ef415a3f3f9e1ee5f86d8acc097b07ec056849eeb00be37dd",
    instrumentCids: [
      "bafkreigkrl7ri6n6jxfs5hc3vxrkwp2hufzyx4tegc2tigftpfzjg2hknu",
    ],
  },
  mlx_safte_reg_d_v2_1: {
    cid: "bafybeigwm34xkvv63o6wkuajh3ellbktwn7fnud36vlsyspuc25ixwndiy",
    sha256: "568829c860e52ef68ebfdbba4c113777463918b85477db16e510b01d185f2085",
    instrumentCids: [
      "bafkreihrkvttzgrr3fimxlfwcw2aycalndgdjhqneb7gphbfig26p7nyau",
    ],
  },
  mlx_safte_reg_s_v2_1: {
    cid: "bafybeie6c3yja6neh2b7fu5m3nndjslegvvc3ramfgvwaggyqkoq7vkdue",
    sha256: "b0e627b87930f4730a956c66ebed35f027361fea8e0d71228a689ff01357e1c5",
    instrumentCids: [
      "bafkreidr2dattkgvizys3heywj2sxoi55ujuscoxkl7f6ruvv4sd5duxyy",
    ],
  },
};

/**
 * The eight v2.2 full agreements: the purchase agreement V3.2 with the same
 * instruments v2.1, so a certificate names the published v2.1 instrument
 * (record in notes/verification/cyberforms-v2.2-publication.json).
 */
export const cyberFormsV22Publication: Record<
  TitleOf<"v2_2">,
  Publication | null
> = {
  mlx_safe_reg_d_v2_2: {
    cid: "bafybeiasoie2qgjmpwpxmarqwy3wu77a4auoybm2oi6h2xi6cd6iekjthe",
    sha256: "2ecfd40e52750073908f036b8ff0d4beb837db4a5a566e7c41a5167820081d59",
    instrumentCids:
      cyberFormsV21Publication.mlx_safe_reg_d_v2_1!.instrumentCids,
  },
  mlx_safe_reg_s_v2_2: {
    cid: "bafybeidcruoin24nzsmkj3rxcq35vrq5xcnakbwsnkcjkn7j7iefcza6fy",
    sha256: "50c9ab06c536575e5bb0f1f4f7df7d26347b2dc71416ee77456d1fd9ba9485ab",
    instrumentCids:
      cyberFormsV21Publication.mlx_safe_reg_s_v2_1!.instrumentCids,
  },
  mlx_safe_tw_reg_d_v2_2: {
    cid: "bafybeies7m23yof7ucg3rtszm4joqqp43x427ml5ebxaciwxuopkp4z3g4",
    sha256: "b5430db6731b2bff13adb814d0702bc72e2fa72a2e1903ea345c47c27e2cfc57",
    instrumentCids:
      cyberFormsV21Publication.mlx_safe_tw_reg_d_v2_1!.instrumentCids,
  },
  mlx_safe_tw_reg_s_v2_2: {
    cid: "bafybeidwcdy6zllxtdo46daccrahmutfvefx5aszay3j36t3pmglqpdfwm",
    sha256: "5c18ef4f3a5735e837724efa875d3e13d1a67b99705db4217c3113b8ca553b82",
    instrumentCids:
      cyberFormsV21Publication.mlx_safe_tw_reg_s_v2_1!.instrumentCids,
  },
  mlx_saft_reg_d_v2_2: {
    cid: "bafybeifbtlfqphaw4bb55wnwn6eg4iws7qdrmksjfx2q5tvyhjq3a552dq",
    sha256: "e6439593ac28e87aa8e83dffb7c65b59211c2b1541275ad2ea3025f644dd0e14",
    instrumentCids:
      cyberFormsV21Publication.mlx_saft_reg_d_v2_1!.instrumentCids,
  },
  mlx_saft_reg_s_v2_2: {
    cid: "bafybeifmxsz7266zpbqxhd44ab6ea3a6fgasu6xc3hgo5s6v3ntpohflqa",
    sha256: "e2888d55bbbb2e11c68ad9cddaad81b5df0ebcb605ac7e4aa6b58c2de03bac64",
    instrumentCids:
      cyberFormsV21Publication.mlx_saft_reg_s_v2_1!.instrumentCids,
  },
  mlx_safte_reg_d_v2_2: {
    cid: "bafybeiaody27jgzy6szsynveeuspxklq6o6rrz46rku7jps4mdjjjxy6u4",
    sha256: "4a377325b9470f38b36a5ed67676318f675b56638aa525d464ddee9cef6b4115",
    instrumentCids:
      cyberFormsV21Publication.mlx_safte_reg_d_v2_1!.instrumentCids,
  },
  mlx_safte_reg_s_v2_2: {
    cid: "bafybeiahxrxaqrjqn2g6cgl5enqc4fwapgdx6xbthusmf6jmeecr2gzz6e",
    sha256: "665fbe4523a85ebdf96b2b5e9db72cb4e78a8d5e06f42b7df2f8f0f01209010b",
    instrumentCids:
      cyberFormsV21Publication.mlx_safte_reg_s_v2_1!.instrumentCids,
  },
};

/** The global fields of each template: unchanged from v2.0. */
const packets: Record<
  CyberFormsV2PacketKind,
  { instrument: string; globalFields: readonly string[] }
> = {
  safe: { instrument: "SAFE", globalFields: cyberFormsV2GlobalFields },
  safe_tw: {
    instrument: "SAFE with Token Warrant",
    globalFields: warrantGlobalFields,
  },
  saft: { instrument: "SAFT", globalFields: saftGlobalFields },
  safte: { instrument: "SAFTE", globalFields: safteGlobalFields },
};

/**
 * The eight v2.1 editions. The template ID is the title right-padded to 32
 * bytes, as in v1.6 and v2.0; the party fields are the v2.0 party fields.
 *
 * The published editions join the reading lookups (`naturalSafeRegistration`,
 * `hasConformedTicket`, `matchingFinancingTemplates`,
 * `standardFinancingOriginalUri`), the shared natural reader, and the dark/light
 * presentation catalog (`cyberFormsPresentation.json`). A new round or ticket
 * selects one only through the app's release manifest.
 */
export const cyberFormsV21Editions = editionsOf("v2_1", {
  edition: "2.1",
  purchaseAgreement: "3.1",
  publications: cyberFormsV21Publication,
});

/** The eight v2.2 editions, with the instruments and the fields of v2.1. */
export const cyberFormsV22Editions = editionsOf("v2_2", {
  edition: "2.2",
  purchaseAgreement: "3.2",
  publications: cyberFormsV22Publication,
});

/** Every edition whose certificates name the instruments v2.1. */
export const cyberFormsV21InstrumentEditions = [
  ...cyberFormsV21Editions,
  ...cyberFormsV22Editions,
];

function editionsOf<
  Tag extends "v2_1" | "v2_2",
  Edition extends "2.1" | "2.2",
  PurchaseAgreement extends "3.1" | "3.2",
>(
  tag: Tag,
  {
    edition,
    purchaseAgreement,
    publications,
  }: {
    edition: Edition;
    purchaseAgreement: PurchaseAgreement;
    publications: Record<TitleOf<Tag>, Publication | null>;
  },
) {
  return (Object.keys(packets) as CyberFormsV2PacketKind[]).flatMap((packet) =>
    (["Reg D", "Reg S"] as const).map((regulation) => {
      const title: TitleOf<Tag> = `mlx_${packet}_reg_${regulation === "Reg D" ? "d" : "s"}_${tag}`;
      return {
        id: toHex(title, { size: 32 }),
        title,
        packet,
        instrument: packets[packet].instrument,
        regulation: regulation as CyberFormsV2Regulation,
        edition,
        purchaseAgreement,
        globalFields: packets[packet].globalFields,
        partyFields: cyberFormsV2PartyFields,
        publication: publications[title],
      };
    }),
  );
}

/** The v2.1 or v2.2 edition of a template: both use the instruments v2.1. */
export function cyberFormsV21Edition(templateId: string) {
  return cyberFormsV21InstrumentEditions.find(
    (edition) => edition.id === templateId.toLowerCase(),
  );
}

export function publishedCyberFormsV21Edition(templateId: string) {
  const edition = cyberFormsV21Edition(templateId);
  const publication = edition?.publication;
  return edition && publication ? { ...edition, publication } : undefined;
}

/** Published v2.1 and v2.2 editions in the shape of the standard edition table. */
export function publishedCyberFormsV21Editions() {
  return cyberFormsV21InstrumentEditions.flatMap((edition) =>
    edition.publication
      ? [
          {
            id: edition.id,
            title: edition.title,
            cid: edition.publication.cid,
            instrument: edition.instrument,
            regulation: edition.regulation,
            edition: edition.edition,
          },
        ]
      : [],
  );
}

/**
 * The published v2.1 and v2.2 editions in the shape of the v1.6 registrations that
 * the natural reading paths use: the instrument documents that the
 * certificates name, as `safeUri` (SAFE), `safeUri` and `warrantUri` (SAFE
 * with token warrant) or `tokenUri` (SAFT, SAFTE).
 */
type Registration = {
  id: `0x${string}`;
  title: string;
  cid: string;
  regulation: CyberFormsV2Regulation;
  edition: "2.1" | "2.2";
};
export type CyberFormsV21Registration =
  | (Registration & { instrument: "SAFE"; safeUri: string })
  | (Registration & {
      instrument: "SAFE with Token Warrant";
      safeUri: string;
      warrantUri: string;
    })
  | (Registration & { instrument: "SAFT" | "SAFTE"; tokenUri: string });

export function naturalCyberFormsV21Registrations(): CyberFormsV21Registration[] {
  return cyberFormsV21InstrumentEditions.flatMap(
    (edition): CyberFormsV21Registration[] => {
      const publication = edition.publication;
      if (!publication) return [];
      const [first, second] = publication.instrumentCids;
      const row: Registration = {
        id: edition.id,
        title: edition.title,
        cid: publication.cid,
        regulation: edition.regulation,
        edition: edition.edition,
      };
      switch (edition.packet) {
        case "safe":
          return [{ ...row, instrument: "SAFE", safeUri: `ipfs://${first}` }];
        case "safe_tw":
          return [
            {
              ...row,
              instrument: "SAFE with Token Warrant",
              safeUri: `ipfs://${first}`,
              warrantUri: `ipfs://${second}`,
            },
          ];
        default:
          // The SAFT and the SAFTE name one instrument document.
          return [
            {
              ...row,
              instrument: edition.packet === "saft" ? "SAFT" : "SAFTE",
              tokenUri: `ipfs://${first}`,
            },
          ];
      }
    },
  );
}

type Paper = {
  templateId: string;
  legalContractUri: string;
  globalFields: readonly string[];
  partyFields: readonly string[];
};

/**
 * Returns the v2.1 or v2.2 edition a registered paper identifies, or undefined
 * for any other template ID. Such an ID refuses while unpublished, and refuses any
 * title, content address or schema that differs.
 */
export function verifyCyberFormsV21Template(source: Paper, title: string) {
  const edition = cyberFormsV21Edition(source.templateId);
  if (!edition) return undefined;
  const publication = edition.publication;
  if (
    !publication ||
    title !== edition.title ||
    !/^ipfs:\/\//i.test(source.legalContractUri) ||
    source.legalContractUri.replace(/^ipfs:\/\//i, "") !== publication.cid ||
    JSON.stringify(source.globalFields) !==
      JSON.stringify(edition.globalFields) ||
    JSON.stringify(source.partyFields) !== JSON.stringify(edition.partyFields)
  )
    throw new Error(
      "The registered agreement differs from the paper selected for review.",
    );
  return edition;
}

/** A registered paper that the natural v2 reader presents. */
export type CyberFormsPaper = {
  /** The instruments. The v2.2 full agreements have the instruments v2.1. */
  edition: "2.0" | "2.1";
  purchaseAgreement: "3.0" | "3.1" | "3.2";
  packet: CyberFormsV2PacketKind;
  regulation: CyberFormsV2Regulation;
  title: string;
  /** The registered (dark) full agreement. */
  cid: string;
  /** The stand-alone instruments that the certificates name, in Exhibit A order. */
  instrumentCids: readonly string[];
};

/**
 * Returns the natively authored paper that a registered template identifies:
 * the v2.0 SAFE or one of the v2.1 and v2.2 editions. Any other template ID
 * gives undefined (the v1.x readers and the v2.0 siblings keep their own
 * paths). A v2 ID refuses any title, content address or schema that differs.
 */
export function verifyCyberFormsPaper(
  source: Paper,
  title: string,
): CyberFormsPaper | undefined {
  const safe = verifyCyberFormsV2Template(source, title);
  if (safe)
    return {
      edition: "2.0",
      purchaseAgreement: "3.0",
      packet: "safe",
      regulation: safe.regulation,
      title: safe.title,
      cid: safe.publication!.cid,
      instrumentCids: [safe.publication!.safeCid],
    };
  const v21 = verifyCyberFormsV21Template(source, title);
  if (!v21) return undefined;
  return {
    edition: "2.1",
    purchaseAgreement: v21.purchaseAgreement,
    packet: v21.packet,
    regulation: v21.regulation,
    title: v21.title,
    cid: v21.publication!.cid,
    instrumentCids: v21.publication!.instrumentCids,
  };
}

/** The instrument names that the readers and refusals use. */
export const cyberFormsInstrumentNames: Record<
  CyberFormsV2Instrument,
  "SAFE" | "token warrant" | "SAFT" | "SAFTE"
> = {
  safe: "SAFE",
  warrant: "token warrant",
  saft: "SAFT",
  safte: "SAFTE",
};
