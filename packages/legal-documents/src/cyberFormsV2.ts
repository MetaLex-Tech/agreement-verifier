import purchaseAgreement from "../templates/primary-round/purchase-agreement-v3.0.json";
import safe from "../templates/primary-round/safe-v2.0.json";
import saft from "../templates/primary-round/saft-v2.0.json";
import safte from "../templates/primary-round/safte-v2.0.json";
import tokenWarrant from "../templates/primary-round/token-warrant-v2.0.json";

// cyberFORMS v2.0: the first edition authored natively in this package. One
// structured source produces the registered PDF (Typst, in
// server/cyberFormsV2Pdf.ts) and the natural reading view. The purchase
// agreement V3.0 is shared by the Reg D and Reg S packets; the SAFE carries
// regulation variants where the two differ.

export type CyberFormsV2Regulation = "Reg D" | "Reg S";

/** Data-derived definitions wrap their pointer text in one reference node. */
export type CyberFormsV2ReferenceKey =
  // Purchase agreement V3.0
  | "registryContract"
  | "dealFinalized"
  | "closingTime"
  | "companyIdentity"
  | "corpContract"
  | "dealManager"
  | "chain"
  | "disputeCurrent"
  | "disputeSelection"
  | "expiryTime"
  | "securityLaw"
  | "investorIdentity"
  | "companyContact"
  | "investorDealContact"
  | "platformFee"
  | "purchaseAmount"
  | "agreementId"
  | "registeredValues"
  | "round"
  | "roundManager"
  // SAFE v2.0
  | "holderOfRecord"
  | "certificateCompany"
  | "certificateCorpContract"
  | "originalLot"
  | "certificateUnits"
  | "certificateValuation"
  | "certificateLaw"
  | "investorContact"
  // Token warrant, SAFT and SAFTE v2.0
  | "warrantLaw"
  | "exercisePrice"
  | "exerciseMethod"
  | "latestExpiry"
  | "calculation"
  | "reserve"
  | "premium"
  | "cliffPercent"
  | "cliffPeriod"
  | "interval"
  | "period"
  | "unlockStart"
  | "protocolValuationCap"
  | "protocolValuation"
  | "equityValuationCap"
  // v2.1 (decisions file, notes/research/cyberforms-v2.1/v2.1-decisions.md)
  | "priorLot"
  | "issueDate"
  | "acquisitionAgreement"
  | "originalHolder"
  | "originalUnits";

export type CyberFormsV2Inline =
  | string
  | { defined: string }
  | { italic: string }
  | { bold: string }
  | { registered: string; reference: CyberFormsV2ReferenceKey };

type Text = CyberFormsV2Inline[];

/**
 * Indent columns: 0 is the margin; 1, 2, 3 and 4 are 0.375, 0.75, 1 and
 * 1.25 inches (the legal-docx stair step). An item's label sits at its level
 * and its text at the next column, so no text wraps under a number.
 */
export type CyberFormsV2Block =
  | { kind: "title"; text: string }
  | { kind: "subtitle"; text: string }
  | { kind: "running"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "pagebreak" }
  | { kind: "exhibit"; label: string; title: string }
  | { kind: "article"; number: string; title: string }
  | { kind: "section"; number: string; caption?: string; text?: Text }
  | { kind: "item"; label: string; level: number; strong?: boolean; text: Text }
  | {
      kind: "paragraph";
      level: number;
      quote?: boolean;
      strong?: boolean;
      text: Text;
    }
  | { kind: "legend"; text: Text }
  /** A row of a form's signature table; cells keep their spacing. */
  | { kind: "row"; cells: string[] };

type Variant = { regD: CyberFormsV2Block[]; regS: CyberFormsV2Block[] };
type SourceBlock = CyberFormsV2Block | Variant;

export type CyberFormsV2Instrument = "safe" | "warrant" | "saft" | "safte";
/** The registered full agreements: the purchase agreement with its instruments at Exhibit A. */
export type CyberFormsV2PacketKind = "safe" | "safe_tw" | "saft" | "safte";

const packetInstruments: Record<
  CyberFormsV2PacketKind,
  CyberFormsV2Instrument[]
> = {
  safe: ["safe"],
  // v1.6 order: the SAFE, then the token warrant with its exercise notice.
  safe_tw: ["safe", "warrant"],
  saft: ["saft"],
  safte: ["safte"],
};

type EditionSource = { edition: string; blocks: unknown[] };

/** One part of a full agreement; `instrument` is absent for the purchase agreement. */
export type CyberFormsV2PacketPart = {
  instrument?: CyberFormsV2Instrument;
  blocks: CyberFormsV2Block[];
};

/**
 * One edition of the v2 sources: the purchase agreement and the four
 * instruments, with the same assembly rules for every edition. v2.0 and v2.1
 * are separate sets of files; neither changes the other.
 */
export function cyberFormsEdition(
  name: string,
  purchaseAgreement: EditionSource,
  instruments: Record<CyberFormsV2Instrument, EditionSource>,
) {
  const purchaseBlocks = purchaseAgreement.blocks as CyberFormsV2Block[];
  const instrumentBlocks = Object.fromEntries(
    Object.entries(instruments).map(([key, source]) => [
      key,
      source.blocks as SourceBlock[],
    ]),
  ) as Record<CyberFormsV2Instrument, SourceBlock[]>;
  const instrument = (
    kind: CyberFormsV2Instrument,
    regulation: CyberFormsV2Regulation,
  ): CyberFormsV2Block[] =>
    instrumentBlocks[kind].flatMap((block) =>
      "regD" in block
        ? regulation === "Reg D"
          ? block.regD
          : block.regS
        : [block],
    );
  /**
   * The full agreement in parts: the purchase agreement up to Exhibit B (no
   * instrument), each instrument of Exhibit A with its own blocks, then the
   * rest of the purchase agreement. A reader uses the parts to resolve a
   * certificate reference against the certificate of the instrument it
   * stands in.
   */
  const packetParts = (
    kind: CyberFormsV2PacketKind,
    regulation: CyberFormsV2Regulation,
  ): CyberFormsV2PacketPart[] => {
    const exhibitB = purchaseBlocks.findIndex(
      (block) => block.kind === "exhibit" && block.label === "EXHIBIT B",
    );
    // The page break before Exhibit B precedes it directly.
    const insertAt = exhibitB - 1;
    if (exhibitB < 1 || purchaseBlocks[insertAt]?.kind !== "pagebreak")
      throw Error(`The ${name} purchase agreement has no Exhibit B boundary.`);
    return [
      { blocks: purchaseBlocks.slice(0, insertAt) },
      ...packetInstruments[kind].map((part) => ({
        instrument: part,
        blocks: [
          { kind: "pagebreak" } as const,
          ...instrument(part, regulation),
        ],
      })),
      { blocks: purchaseBlocks.slice(insertAt) },
    ];
  };
  const packetOf = (
    kind: CyberFormsV2PacketKind,
    regulation: CyberFormsV2Regulation,
  ): CyberFormsV2Block[] =>
    packetParts(kind, regulation).flatMap((part) => part.blocks);
  return {
    editions: {
      purchaseAgreement: purchaseAgreement.edition,
      ...Object.fromEntries(
        Object.entries(instruments).map(([key, source]) => [
          key,
          source.edition,
        ]),
      ),
    } as Record<"purchaseAgreement" | CyberFormsV2Instrument, string>,
    purchaseAgreement: () => purchaseBlocks,
    instrument,
    packetOf,
    packetParts,
  };
}

const v20 = cyberFormsEdition("v2.0", purchaseAgreement, {
  safe,
  warrant: tokenWarrant,
  saft,
  safte,
});

export function cyberFormsV2PurchaseAgreement(): CyberFormsV2Block[] {
  return v20.purchaseAgreement();
}

export function cyberFormsV2Safe(
  regulation: CyberFormsV2Regulation,
): CyberFormsV2Block[] {
  return v20.instrument("safe", regulation);
}

export function cyberFormsV2Instrument(
  instrument: CyberFormsV2Instrument,
  regulation: CyberFormsV2Regulation,
): CyberFormsV2Block[] {
  return v20.instrument(instrument, regulation);
}

/**
 * The registered full agreement, assembled as v1.6 assembles it: the purchase
 * agreement, the SAFE inside Exhibit A on a new page, then Exhibits B to D.
 */
export function cyberFormsV2Packet(
  regulation: CyberFormsV2Regulation,
): CyberFormsV2Block[] {
  return v20.packetOf("safe", regulation);
}

/**
 * Any registered full agreement: the purchase agreement, its instruments in
 * Exhibit A, each on a new page, then Exhibits B to D.
 */
export function cyberFormsV2PacketOf(
  kind: CyberFormsV2PacketKind,
  regulation: CyberFormsV2Regulation,
): CyberFormsV2Block[] {
  return v20.packetOf(kind, regulation);
}

/** The v2.0 full agreement in parts (see `packetParts`). */
export function cyberFormsV2PacketParts(
  kind: CyberFormsV2PacketKind,
  regulation: CyberFormsV2Regulation,
): CyberFormsV2PacketPart[] {
  return v20.packetParts(kind, regulation);
}

/**
 * Code terms. An edition source marks the exact name or literal of something
 * in the smart contracts (`unitsRepresented`, `bindingArbitration`,
 * `uint256`) by wrapping it in backticks inside any string: plain text, a
 * reference's registered words, a defined term, a title, a caption or a
 * table cell. This is the one parser of that marking. The PDF sets a marked
 * term in a monospace face; every reading path prints the words without the
 * backticks. v2.0 sources contain no backticks.
 */
export type CodeTermSegment = { text: string; code: boolean };

export function parseCodeTerms(value: string): CodeTermSegment[] {
  const parts = value.split("`");
  if (parts.length % 2 === 0)
    throw Error(`An unpaired code-term backtick in “${value}”.`);
  return parts.flatMap((text, index) => {
    const code = index % 2 === 1;
    if (code && (text === "" || text.trim() !== text))
      throw Error(`An empty or padded code term in “${value}”.`);
    return text === "" ? [] : [{ text, code }];
  });
}

/** The words of a string without code-term marks. */
export function stripCodeTerms(value: string) {
  return value.includes("`")
    ? parseCodeTerms(value)
        .map((segment) => segment.text)
        .join("")
    : value;
}

/** The code terms marked in a string, in order. */
export function codeTermsOf(value: string) {
  return parseCodeTerms(value)
    .filter((segment) => segment.code)
    .map((segment) => segment.text);
}

/** A string as the layout receives it: plain words and `{ code }` runs. */
export type CodeTermText = (string | { code: string })[];

const typeset = (value: string): CodeTermText =>
  parseCodeTerms(value).map((segment) =>
    segment.code ? { code: segment.text } : segment.text,
  );

/**
 * The blocks with every string split into plain words and code terms, for a
 * layout that sets code terms (templates/cyberforms-v2/document-v2.1.typ).
 * The v2.0 layout receives its blocks unchanged.
 */
export function codeTermBlocks(blocks: CyberFormsV2Block[]): unknown[] {
  const runs = (text: Text) =>
    text.flatMap((run): unknown[] => {
      if (typeof run === "string") return typeset(run);
      if ("reference" in run)
        return [
          { registered: typeset(run.registered), reference: run.reference },
        ];
      if ("defined" in run) return [{ defined: typeset(run.defined) }];
      if ("italic" in run) return [{ italic: typeset(run.italic) }];
      return [{ bold: typeset(run.bold) }];
    });
  function typesetBlock(block: CyberFormsV2Block) {
    switch (block.kind) {
      case "pagebreak":
        return block;
      case "title":
      case "subtitle":
      case "running":
      case "heading":
        return { ...block, text: typeset(block.text) };
      case "exhibit":
        return {
          ...block,
          label: typeset(block.label),
          title: typeset(block.title),
        };
      case "article":
        return { ...block, title: typeset(block.title) };
      case "section":
        return {
          ...block,
          ...(block.caption === undefined
            ? {}
            : { caption: typeset(block.caption) }),
          ...(block.text === undefined ? {} : { text: runs(block.text) }),
        };
      case "item":
        return {
          ...block,
          label: typeset(block.label),
          text: runs(block.text),
        };
      case "paragraph":
      case "legend":
        return { ...block, text: runs(block.text) };
      case "row":
        return {
          ...block,
          cells: block.cells.map((cell) => typeset(cell.trim())),
        };
    }
  }
  return blocks.map(typesetBlock);
}

const keep = (value: string) => value;

function runText(
  text: Text,
  mark: (value: string) => string,
  natural?: (reference: CyberFormsV2ReferenceKey, registered: string) => string,
) {
  return text
    .map((run) => {
      if (typeof run === "string") return mark(run);
      if ("reference" in run)
        return natural
          ? natural(run.reference, mark(run.registered))
          : mark(run.registered);
      if ("defined" in run) return mark(run.defined);
      if ("italic" in run) return mark(run.italic);
      return mark(run.bold);
    })
    .join("");
}

/** The words of a run list, without code-term marks. */
export function inlineText(
  text: Text,
  natural?: (reference: CyberFormsV2ReferenceKey, registered: string) => string,
) {
  return runText(text, stripCodeTerms, natural);
}

function lineOf(block: CyberFormsV2Block, mark: (value: string) => string) {
  switch (block.kind) {
    case "pagebreak":
      return null;
    case "title":
    case "subtitle":
    case "running":
    case "heading":
      return mark(block.text);
    case "exhibit":
      return `${mark(block.label)}\n${mark(block.title)}`;
    case "article":
      return `${block.number}. ${mark(block.title)}`;
    case "section":
      return [
        block.number,
        block.caption && mark(block.caption),
        block.text && runText(block.text, mark),
      ]
        .filter(Boolean)
        .join(" ");
    case "item":
      return `${mark(block.label)} ${runText(block.text, mark)}`;
    case "paragraph":
    case "legend":
      return runText(block.text, mark);
    case "row":
      return `|${block.cells.map(mark).join("|")}|`;
  }
}

/** The words of one block, in reading order, as one line, without code-term marks. */
export function blockText(block: CyberFormsV2Block): string | null {
  return lineOf(block, stripCodeTerms);
}

/** The registered words of a document, one block per line. */
export function registeredText(blocks: CyberFormsV2Block[]) {
  return blocks
    .map(blockText)
    .filter((line): line is string => line !== null)
    .join("\n");
}

/**
 * The source words of a document, one block per line, with the code-term
 * backticks kept (for review dumps and source checks).
 */
export function markedText(blocks: CyberFormsV2Block[]) {
  return blocks
    .map((block) => lineOf(block, keep))
    .filter((line): line is string => line !== null)
    .join("\n");
}

/**
 * The words a PDF prints: the registered text, except that a table row prints
 * its cells without the Markdown pipes that separate them.
 */
export function printedText(blocks: CyberFormsV2Block[]) {
  return blocks
    .map((block) =>
      block.kind === "row"
        ? block.cells.map(stripCodeTerms).join(" ")
        : blockText(block),
    )
    .filter((line): line is string => line !== null)
    .join("\n");
}

/** Every string of a document's blocks, for code-term checks. */
export function blockStrings(blocks: CyberFormsV2Block[]): string[] {
  const runs = (text: Text) =>
    text.map((run) =>
      typeof run === "string"
        ? run
        : "reference" in run
          ? run.registered
          : "defined" in run
            ? run.defined
            : "italic" in run
              ? run.italic
              : run.bold,
    );
  function stringsOf(block: CyberFormsV2Block): string[] {
    switch (block.kind) {
      case "pagebreak":
        return [];
      case "title":
      case "subtitle":
      case "running":
      case "heading":
        return [block.text];
      case "exhibit":
        return [block.label, block.title];
      case "article":
        return [block.title];
      case "section":
        return [
          ...(block.caption ? [block.caption] : []),
          ...(block.text ? runs(block.text) : []),
        ];
      case "item":
        return [block.label, ...runs(block.text)];
      case "paragraph":
      case "legend":
        return runs(block.text);
      case "row":
        return block.cells;
    }
  }
  return blocks.flatMap(stringsOf);
}

export function cyberFormsV2References(blocks: CyberFormsV2Block[]) {
  return blocks.flatMap((block) =>
    "text" in block && Array.isArray(block.text)
      ? block.text.flatMap((run) =>
          typeof run !== "string" && "reference" in run ? [run] : [],
        )
      : [],
  );
}
