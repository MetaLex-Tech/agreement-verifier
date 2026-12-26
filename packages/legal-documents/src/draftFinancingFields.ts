// Draft-only provenance. Keep the displayed text in the same paragraph model
// used by signing and downloads. Readers can opt in to its editor bindings.
type ReadingPart =
  | string
  | { text: string; future: true }
  | { text: string; href: string };
type EditablePart = { field: string; text: string; placeholder?: true };

export function draftTerm(
  field: string,
  value: string | { text: string; future: true },
): EditablePart {
  return typeof value === "string"
    ? { field, text: value }
    : { field, text: value.text, placeholder: true };
}

/** A code term the edition marks; readers set it in a monospace face. */
type CodePart = { text: string; code: true };

/**
 * Words that the edition sets as a defined term (bold italic), in italics or
 * in bold. Readers print them as the registered document does.
 */
export type PartStyle = "defined" | "italic" | "bold";
type StyledPart = { text: string; style: PartStyle };

export function financingParagraph(
  parts: (ReadingPart | EditablePart | CodePart | StyledPart)[],
  heading = false,
) {
  const draftFields: Record<number, string> = {};
  const codeParts: Record<number, true> = {};
  const styleParts: Record<number, PartStyle> = {};
  const content = parts.map((part, index) => {
    if (typeof part !== "string" && "field" in part) {
      draftFields[index] = part.field;
      return part.placeholder
        ? { text: part.text, future: true as const }
        : part.text;
    }
    if (typeof part !== "string" && "code" in part) {
      codeParts[index] = true;
      return part.text;
    }
    if (typeof part !== "string" && "style" in part) {
      styleParts[index] = part.style;
      return part.text;
    }
    return part;
  });
  // The words stay plain strings; `codeParts` only marks which parts are
  // code terms, so every reader that ignores it reads the same words.
  return {
    heading,
    content,
    ...(Object.keys(draftFields).length ? { draftFields } : {}),
    ...(Object.keys(codeParts).length ? { codeParts } : {}),
    ...(Object.keys(styleParts).length ? { styleParts } : {}),
  };
}
