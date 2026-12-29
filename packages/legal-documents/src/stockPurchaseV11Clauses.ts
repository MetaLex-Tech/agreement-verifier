import type { AgreementNode } from "./agreementReferences";
import { registeredStockClauses } from "./registeredStockClauses";
import { type StockParameter, stockParameters } from "./stockExhibitA";
import {
  type StockReference,
  stockPurchaseParagraphs as stock,
} from "./stockPurchaseReferences";

// The stock purchase agreement V1.1 for its reading: the clause list of the
// registered V1.0 with the changed clauses. conformedStockRoundV11.test.ts
// compares the result with every word of the V1.1 template.

/** The clauses of V1.1 whose reading states the documents of the issuer. */
export type StockDocumentClause = {
  body: AgreementNode<StockReference>[];
  documents: "certificateOfIncorporation" | "bylaws" | "transactionAgreements";
};

const labeled = (registered: string, label: string) => ({
  registered,
  reference: { label },
});

/** Exact words of V1.0, each in one clause, and the words of V1.1. */
const replacements: readonly (readonly [string, string])[] = [
  [
    "concurrently with the first Stock Purchase under this template.",
    "concurrently with the Stock Purchase.",
  ],
  [
    "THE TRANSACTION AGREEMENTS, INCLUDING THE INVESTORS’ RIGHTS AGREEMENT, THE VOTING AGREEMENT, AND THE RIGHT OF FIRST REFUSAL AND CO-SALE AGREEMENT, EACH AS IN EFFECT",
    "THE TRANSACTION AGREEMENTS (IF ANY), EACH AS IN EFFECT",
  ],
  [
    "ARTICLE FOURTEENTH OF THE COI AND ARTICLE 8 OF THE BYLAWS",
    "THE COI AND THE BYLAWS",
  ],
  [
    "Adoption Procedures, are attached to this Agreement as Exhibit E and incorporated",
    "Adoption Procedures, are identified in the Registered Deal Data as set forth in Exhibit E and incorporated",
  ],
  [
    "in effect as of the time of the first Stock Purchase under this template, are attached to this Agreement as Exhibit E and incorporated",
    "in effect at the time of the Adoption Procedures, are identified in the Registered Deal Data as set forth in Exhibit E and incorporated",
  ],
  [
    "is attached to this Agreement as part of Exhibit E and incorporated",
    "is identified in the Registered Deal Data as set forth in Exhibit E and incorporated",
  ],
  [
    "each Transaction Agreement so attached and",
    "each Transaction Agreement and",
  ],
  [
    "If and to the extent the Company is itself an instance of MetaLeX (i.e., the Company is the same entity as MetaLeX or an affiliate thereof), the references in this Exhibit D to MetaLeX as developer and steward of the protocol shall be deemed to refer to the Company in such capacity. In all events, the Company is",
    "The Company is",
  ],
  ["the preceding clause’ (a)(ii),’", "the preceding clause ‘(a)(ii),’"],
  [
    "As of the date of formation of the Company, such clients",
    "As of the date of this Agreement, such clients",
  ],
  // The Rule 144 row of Exhibit A.
  ['tacking is claimed."', "tacking is claimed."],
  [
    "are attached to and made a part of this Agreement and incorporated herein by reference.",
    "are made a part of this Agreement and incorporated herein by reference. Each of those documents is the PDF file at the IPFS address, with the SHA-256 hash, stated for that document in the Registered Deal Data.",
  ],
  [
    "has reviewed each document attached as part of this Exhibit E",
    "has had the opportunity to review each document described in this Exhibit E",
  ],
  [
    "is attached as part of this Exhibit E, the Investor",
    "is identified in the Registered Deal Data, the Investor",
  ],
];

/** Section 3.2 names a field, so its reading uses the name of that entry. */
const agreementsHeading = "3.2 Transaction Agreements. ";
const agreementsBefore = "identified in the Registered Deal Data as agreements";

const parts: Record<string, StockDocumentClause> = {
  "Part 1: Certificate of Incorporation": {
    documents: "certificateOfIncorporation",
    body: [
      "The Company’s certificate of incorporation (the “COI”), as in effect at the time of the Adoption Procedures, is the document identified in the ",
      labeled(
        "certificateOfIncorporation string variable",
        "certificate of incorporation entry",
      ),
      " of the Registered Deal Data.",
    ],
  },
  "Part 2: Bylaws": {
    documents: "bylaws",
    body: [
      "The Company’s bylaws (the “Bylaws”), as in effect at the time of the Adoption Procedures, are the document identified in the ",
      labeled("bylaws string variable", "bylaws entry"),
      " of the Registered Deal Data.",
    ],
  },
  "Part 3: Transaction Agreements": {
    documents: "transactionAgreements",
    body: [
      "Each Transaction Agreement (if any), as in effect at the time of the Adoption Procedures, is a document identified in the ",
      labeled(
        "transactionAgreements string variable",
        "transaction agreements entry",
      ),
      " of the Registered Deal Data. If “none” is the value of that ",
      labeled("variable", "entry"),
      ", no Transaction Agreements are identified in the Registered Deal Data and no Transaction Agreements are required to be adopted by the Investor in connection with this Agreement.",
    ],
  },
};

type Clause = (typeof registeredStockClauses)[number];

/** The preamble names the Company, which Section 6.3 defines. */
const opening: AgreementNode<StockReference>[] = [
  stock.opening[0]!,
  { registered: "the Company", reference: { value: "company" } },
  ", which is selling and issuing certain Tokenized Shares pursuant to this Agreement, and ",
  ...stock.opening.slice(3),
];

/** Section 2.1(a) states where the jurisdiction is recorded. */
const standingBefore =
  "of its incorporation or formation as set forth in the Registered Deal Data";

/** Section 6.2(b)(i): the party's record holds no name, type or jurisdiction. */
const issuerData =
  "(i) a blockchain address of the Company (the “Company Blockchain Address”) and details of where the Company can be contacted for purposes of giving notices under this Agreement; and";

/** The definitions of Section 6.3 that V1.0 does not have, each before the
 * clause with these first words. */
const definitions: [string, Clause][] = [
  [
    "“Consensus Attack”",
    {
      body: [
        "“Company” means the entity identified, as of the creation of the Registered Deal, by the ",
        labeled(
          "values of the cyberCORPName, cyberCORPType and cyberCORPJurisdiction variables",
          "name, entity type and jurisdiction entries",
        ),
        " of the CyberCorp Smart Contract.",
      ],
    },
  ],
  [
    "“Deal Manager Smart Contract”",
    {
      body: [
        "“CyberCorp Smart Contract” means the instance of ",
        labeled("CyberCorp.sol", "the CyberCorp contract"),
        " whose ",
        labeled(
          "dealManager variable or roundManager variable",
          "deal manager entry or round manager entry",
        ),
        " is the address recorded in the Agreement Registry Smart Contract as the finalizer for the ",
        labeled("contractId value", "agreement ID"),
        " that the Investor signs in signing this Agreement, as of the time that record was created.",
      ],
    },
  ],
];
const startsWith = (clause: Clause, words: string) => {
  const [first] =
    typeof clause === "string" ? [clause] : "body" in clause ? clause.body : [];
  return typeof first === "string" && first.startsWith(words);
};

/** Section 6.2(a) lists the issuer's documents after the dispute resolution. */
const documentData: Clause[] = [
  {
    body: [
      "(v) the IPFS address and SHA-256 hash of the COI, ",
      labeled(
        "as the certificateOfIncorporation string variable",
        "as the certificate of incorporation entry",
      ),
      ";",
    ],
  },
  {
    body: [
      "(vi) the IPFS address and SHA-256 hash of the Bylaws, ",
      labeled("as the bylaws string variable", "as the bylaws entry"),
      "; and",
    ],
  },
  {
    body: [
      "(vii) the IPFS address and SHA-256 hash of each Transaction Agreement, or the string “none” if there are no Transaction Agreements, ",
      labeled(
        "as the transactionAgreements string variable",
        "as the transaction agreements entry",
      ),
      ";",
    ],
  },
];
const isClause = (clause: Clause, body: typeof stock.lawData) =>
  typeof clause !== "string" && "body" in clause && clause.body === body;

const replaced = (words: string) =>
  replacements.reduce(
    (text, [from, to]) => text.replace(from, () => to),
    words,
  );
const replacedBody = <R>(body: readonly AgreementNode<R>[]) =>
  body.map((node) => (typeof node === "string" ? replaced(node) : node));

function changed(clause: Clause): Clause {
  if (isClause(clause, stock.opening)) return { body: opening };
  if (isClause(clause, stock.issuerData))
    return { body: [issuerData], evidence: "company" };
  if (typeof clause !== "string")
    return "body" in clause && !("heading" in clause)
      ? { ...clause, body: replacedBody(clause.body) }
      : clause;
  const standing = clause.indexOf(standingBefore);
  if (standing >= 0)
    return {
      body: [
        `${clause.slice(0, standing)}recorded in the `,
        labeled("cyberCORPJurisdiction variable", "jurisdiction entry"),
        ` of the CyberCorp Smart Contract${clause.slice(standing + standingBefore.length)}`,
      ],
    };
  if (clause.startsWith(agreementsHeading)) {
    const at = clause.indexOf(agreementsBefore);
    if (at < 0) throw Error("The registered Section 3.2 is different.");
    return {
      body: [
        `${clause.slice(0, at)}identified in the `,
        labeled(
          "transactionAgreements string variable",
          "transaction agreements entry",
        ),
        ` of the Registered Deal Data, which are the agreements${clause.slice(at + agreementsBefore.length)}`,
      ],
    };
  }
  return replaced(clause);
}

/** The parameters of Exhibit A as V1.1 states them. */
export const stockParametersV11: readonly {
  key: StockParameter;
  title: string;
  body: AgreementNode<StockReference>[];
}[] = stockParameters.map((row) => ({
  ...row,
  body:
    row.key === "issuer"
      ? ["The Company, as defined in Section 6.3"]
      : replacedBody(row.body),
}));

function clauses() {
  // Each part of Exhibit E is a heading, a paragraph and a placeholder.
  const first = registeredStockClauses.indexOf(Object.keys(parts)[0]!);
  return [
    ...registeredStockClauses
      .slice(0, first)
      .flatMap((clause) =>
        isClause(clause, stock.lawData)
          ? [{ body: [...stock.lawData.slice(0, -1), ";"] }]
          : isClause(clause, stock.forumData)
            ? [clause, ...documentData]
            : [
                ...definitions.flatMap(([before, definition]) =>
                  startsWith(clause, before) ? [definition] : [],
                ),
                changed(clause),
              ],
      ),
    ...Object.entries(parts).flat(),
  ];
}

export const stockPurchaseV11Clauses: readonly (
  | Clause
  | StockDocumentClause
)[] = clauses();
