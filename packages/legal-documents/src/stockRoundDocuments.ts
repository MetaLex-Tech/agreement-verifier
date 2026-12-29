import { stockPurchaseV11Id } from "./stockPurchaseV11Edition";

/**
 * The documents an issuer names for a priced stock sale on the stock purchase
 * agreement V1.1: its charter, its bylaws and the stockholder agreements that
 * each investor joins. V1.1 has a field for each of the three, and its Exhibit
 * E says that each document is the PDF file at the IPFS address, with the
 * SHA-256 hash, that the field states. So the text of these values is part of
 * the signed agreement, and it is only here.
 */
export type StockRoundDocument = {
  title: string;
  /** The PDF's own address: `ipfs://` and a flat content identifier. */
  uri: string;
  /** SHA-256 of the PDF's bytes, 64 lowercase hexadecimal digits. */
  sha256: string;
};
export type StockRoundDocuments = {
  charter: StockRoundDocument;
  bylaws: StockRoundDocument;
  agreements: readonly StockRoundDocument[];
};
/** The documents while the issuer still adds them to a form. */
export type StockRoundDocumentsDraft = {
  charter?: StockRoundDocument;
  bylaws?: StockRoundDocument;
  agreements?: readonly StockRoundDocument[];
};
/** The edition of the stock form that takes the documents. */
export type StockFormEdition = "V1.1";

export const maximumStockAgreements = 10;
export const maximumStockDocumentTitle = 100;

/** The stock form of a template that takes the issuer's documents. The
 * registered V1.0 does not: it attaches the documents of one company. */
export const stockFormEdition = (
  templateId: string | undefined,
): StockFormEdition | undefined =>
  templateId?.toLowerCase() === stockPurchaseV11Id ? "V1.1" : undefined;

/** The fields of V1.1 that name the issuer's documents. */
export type StockDocumentFields = Record<
  "certificateOfIncorporation" | "bylaws" | "transactionAgreements",
  string
>;

const file = ({ title, uri, sha256 }: StockRoundDocument) =>
  `${title}, ${uri}, SHA-256 ${sha256}`;

/** Why a title cannot be part of the agreement text, or undefined. */
export function stockDocumentTitleProblem(title: string): string | undefined {
  if (!title.trim()) return "Give this document a title.";
  if (title.length > maximumStockDocumentTitle)
    return `Use at most ${maximumStockDocumentTitle} characters for the title.`;
  // A title has letters, digits, single spaces and the punctuation below.
  if (
    !/^[A-Za-z0-9][A-Za-z0-9 .,'()&\-/#]*$/.test(title) ||
    title !== title.trim() ||
    /\s{2}/.test(title)
  )
    return "Use only letters, digits, single spaces and . , ' ( ) & - / # in the title.";
}

/** A title from a file name, with the characters that the text can carry. */
export const suggestedStockDocumentTitle = (name: string) =>
  name
    .replace(/\.pdf$/i, "")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^A-Za-z0-9 .,'()&\-/#]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^[^A-Za-z0-9]+/, "")
    .slice(0, maximumStockDocumentTitle)
    .trim();

const documentProblem = (document: StockRoundDocument) =>
  stockDocumentTitleProblem(document.title) ??
  (!/^ipfs:\/\/(?:Qm[1-9A-HJ-NP-Za-km-z]{44}|b[a-z2-7]{20,100})$/.test(
    document.uri,
  )
    ? "The document has no address of a single file on IPFS."
    : !/^[0-9a-f]{64}$/.test(document.sha256)
      ? "The document has no SHA-256 hash."
      : undefined);

/** The company whose own documents the V1.0 form attaches at Exhibit E. */
export const registeredFormCompany = "MetaLeX Labs, Inc.";
const companyKey = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]/g, "");

/** What an issuer must know before it uses V1.0, or undefined for the company
 * whose documents that form attaches. */
export const registeredFormNotice = (issuer: string | undefined) =>
  companyKey(issuer ?? "") === companyKey(registeredFormCompany)
    ? undefined
    : `The standard stock form attaches the charter, bylaws and stockholder agreements of ${registeredFormCompany}, so your company should use its own agreement.`;

/** Why the documents cannot be used, in words for the issuer, or undefined. */
export function stockDocumentsProblem(
  draft: StockRoundDocumentsDraft | undefined,
): string | undefined {
  const agreements = draft?.agreements ?? [];
  if (!draft?.charter || !draft.bylaws)
    return "Add both the charter and the bylaws of the company.";
  if (agreements.length > maximumStockAgreements)
    return `Name at most ${maximumStockAgreements} stockholder agreements.`;
  const all = [draft.charter, draft.bylaws, ...agreements];
  for (const document of all) {
    const problem = documentProblem(document);
    if (problem) return `${document.title || "A document"}: ${problem}`;
  }
  if (new Set(all.map(({ sha256 }) => sha256)).size !== all.length)
    return "Two of these documents are the same file. Remove one of them.";
}

/** The finished documents. V1.1 needs them, so a problem is an error. */
export function namedStockDocuments(
  draft: StockRoundDocumentsDraft | undefined,
): StockRoundDocuments {
  const problem = stockDocumentsProblem(draft);
  if (problem) throw Error(problem);
  return {
    charter: draft!.charter!,
    bylaws: draft!.bylaws!,
    agreements: draft!.agreements ?? [],
  };
}

/** The value that Exhibit E, Part 3 of V1.1 reads as "no agreements". */
const noAgreements = "none";

/** The exact values of the document fields that the investor signs. */
export function stockDocumentFields(
  draft: StockRoundDocumentsDraft | undefined,
): StockDocumentFields {
  const { charter, bylaws, agreements } = namedStockDocuments(draft);
  return {
    certificateOfIncorporation: file(charter),
    bylaws: file(bylaws),
    transactionAgreements:
      agreements
        .map((agreement, i) => `(${i + 1}) ${file(agreement)}`)
        .join("; ") || noAgreements,
  };
}

export const stockDocumentsRecordLabel = "Company documents";

/**
 * The same facts for one item of a round's onchain legal details. A round has
 * no fields of its agreement: each investor's ticket supplies them, so the
 * item is what a ticket is compared with. Each certificate copies it.
 */
export function stockDocumentsRecord(
  edition: StockFormEdition,
  draft: StockRoundDocumentsDraft | undefined,
): string {
  const { charter, bylaws, agreements } = namedStockDocuments(draft);
  return `${stockDocumentsRecordLabel}: cyberSTOCK ${edition}; ${[
    `COI, ${file(charter)}`,
    `Bylaws, ${file(bylaws)}`,
    ...(agreements.length
      ? agreements.map(
          (agreement) => `Transaction Agreement, ${file(agreement)}`,
        )
      : [`Transaction Agreements, ${noAgreements}`]),
  ].join("; ")}`;
}

const unreadable = () =>
  Error("The company documents recorded for this round could not be read.");

/** One document as this file writes it, or undefined. */
function readFile(text: string): StockRoundDocument | undefined {
  const [, title, uri, sha256] =
    text.match(/^(.+), (ipfs:\/\/\w+), SHA-256 ([0-9a-f]{64})$/) ?? [];
  return title && uri && sha256 ? { title, uri, sha256 } : undefined;
}

/** One item of the legal details, or undefined unless it is exactly a record
 * that this file writes. */
function readRecordItem(item: string) {
  const [head, ...parts] = item.split("; ");
  const edition: StockFormEdition = "V1.1";
  if (head !== `${stockDocumentsRecordLabel}: cyberSTOCK ${edition}`) return;
  const named = (role: string) =>
    parts.flatMap((part) =>
      part.startsWith(`${role}, `)
        ? (readFile(part.slice(role.length + 2)) ?? [])
        : [],
    );
  const draft = {
    charter: named("COI")[0],
    bylaws: named("Bylaws")[0],
    agreements: named("Transaction Agreement"),
  };
  if (
    stockDocumentsProblem(draft) ||
    stockDocumentsRecord(edition, draft) !== item
  )
    return;
  return {
    edition,
    documents: namedStockDocuments(draft),
    fields: stockDocumentFields(draft),
  };
}

/** Whether an item that is no record still shows traces of one, such as a
 * changed label. The company writes its own dispute resolution and governing
 * law texts, and those can speak of "company documents". */
function damagedRecord(item: string) {
  const text = item.replace(/\s+/g, " ").toLowerCase();
  return (
    text.includes("cyberstock v") ||
    text.includes(", sha-256 ") ||
    (text.includes(stockDocumentsRecordLabel.toLowerCase()) &&
      !/^(?:dispute resolution method|governing law): /.test(text))
  );
}

/**
 * The documents that the legal details of a V1.1 round record, with the field
 * values its investors sign. A V1.1 round always has one record, so details
 * without one, or with one that cannot be read exactly, are refused: they are
 * never shown in part, and never read as "no documents".
 */
export function readStockDocumentsRecord(legalDetails: string) {
  const items = legalDetails.split(/\\n|[|\r\n]/);
  const records = items.flatMap((item) => readRecordItem(item) ?? []);
  const [record] = records;
  if (
    !record ||
    records.length > 1 ||
    items.some((item) => !readRecordItem(item) && damagedRecord(item))
  )
    throw unreadable();
  return record;
}

/** The documents that an agreement's fields name, or undefined when the values
 * are not exactly those that this file writes. */
export function readStockDocumentFields(
  fields: StockDocumentFields,
): StockRoundDocuments | undefined {
  const { certificateOfIncorporation, bylaws, transactionAgreements } = fields;
  const draft = {
    charter: readFile(certificateOfIncorporation),
    bylaws: readFile(bylaws),
    agreements:
      transactionAgreements === noAgreements
        ? []
        : transactionAgreements
            .split("; ")
            .flatMap((part) => readFile(part.replace(/^\(\d+\) /, "")) ?? []),
  };
  if (stockDocumentsProblem(draft)) return;
  return sameStockDocumentFields(stockDocumentFields(draft), fields)
    ? namedStockDocuments(draft)
    : undefined;
}

export const stockDocumentFieldNames = [
  "certificateOfIncorporation",
  "bylaws",
  "transactionAgreements",
] as const;

/** Exact: a changed character can name another document. */
export const sameStockDocumentFields = (
  a: StockDocumentFields,
  b: StockDocumentFields,
) => stockDocumentFieldNames.every((name) => a[name] === b[name]);

/** Each document with its role, in the order of Exhibit E. */
export const listStockDocuments = ({
  charter,
  bylaws,
  agreements,
}: StockRoundDocuments) => [
  { role: "Charter", document: charter },
  { role: "Bylaws", document: bylaws },
  ...agreements.map((document) => ({
    role: "Stockholder agreement",
    document,
  })),
];

/** What a reader must know when the documents that an investor's agreement
 * names are not those of its round, or could not be compared with them. */
export const stockDocumentsMismatchNotice = {
  differs:
    "The company documents recorded in this agreement are different from the company documents that this round names. Do not rely on this agreement as evidence that the investor joined the stockholder agreements of this round.",
  unknown:
    "The company documents of this round could not be read, so the documents recorded in this agreement were not compared with them.",
} as const;

/** The notice for an agreement of a round, from the legal details that the
 * round or its certificate records, or undefined when they are the same. */
export function stockDocumentsDifference(
  recorded: StockDocumentFields,
  legalDetails: string,
): string | undefined {
  try {
    return sameStockDocumentFields(
      recorded,
      readStockDocumentsRecord(legalDetails).fields,
    )
      ? undefined
      : stockDocumentsMismatchNotice.differs;
  } catch {
    return stockDocumentsMismatchNotice.unknown;
  }
}
