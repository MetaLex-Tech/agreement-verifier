import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { fileURLToPath } from "node:url";

// The standalone verifier bundles a few application files that import wide
// entry points: the legal-documents index loads every template, the ABI index
// loads every contract family and the generated sources hold every Typst
// template. When the verifier is bundled, these imports resolve to narrow
// modules instead. The importing files keep their exact text, so the renderer
// fingerprints that completed copies carry still match. esbuild stops the build
// if a narrow module lacks a name that an importer uses.
const root = new URL("../../", import.meta.url);
const file = (path) => fileURLToPath(new URL(path, root));

// The published SAFE-family editions repeat most of their paragraphs. The
// verifier holds each repeated paragraph one time, and each edition refers to
// it. The words that an importer reads do not change.
const editions = "packages/legal-documents/templates/primary-round/";
export const sharedEditionFiles = [
  "ace-safe-v1",
  "ace-safe-v2",
  "blockchain-notices",
  "dispute-exhibits",
  "purchase-agreement-v1.6",
  "purchase-agreement-v3.0",
  "purchase-agreement-v3.1",
  "purchase-agreement-v3.2",
  "purchase-provisions",
  "registered-definitions",
  "safe-purchase-agreement-v1.3",
  "safe-reg-d-v1.3",
  "safe-reg-s-v1.3",
  "safe-v1.6",
  "safe-v2.0",
  "safe-v2.1",
  "saft-v1.3",
  "saft-v1.6",
  "saft-v2.0",
  "saft-v2.1",
  "safte-v1.3",
  "safte-v1.6",
  "safte-v2.0",
  "safte-v2.1",
  "token-warrant-v1.3",
  "token-warrant-v1.6",
  "token-warrant-v2.0",
  "token-warrant-v2.1",
].map((name) => editions + name + ".json");
function sharedWords() {
  const counts = new Map();
  const count = (value) => {
    if (typeof value === "string") {
      if (value.length > 40) counts.set(value, (counts.get(value) ?? 0) + 1);
    } else if (value && typeof value === "object")
      Object.values(value).forEach(count);
  };
  for (const path of sharedEditionFiles)
    count(JSON.parse(readFileSync(file(path), "utf8")));
  return [...counts].filter(([, uses]) => uses > 1).map(([text]) => text);
}
const literal = (value, positions) => {
  if (typeof value === "string" && positions.has(value))
    return "words[" + positions.get(value) + "]";
  if (Array.isArray(value))
    return "[" + value.map((v) => literal(v, positions)).join(",") + "]";
  if (value && typeof value === "object")
    return (
      "{" +
      Object.entries(value)
        .map(([key, v]) => JSON.stringify(key) + ":" + literal(v, positions))
        .join(",") +
      "}"
    );
  return JSON.stringify(value);
};

export const narrowImports = {
  name: "verifier-narrow-imports",
  setup(build) {
    let words;
    let positions;
    build.onStart(() => {
      words = sharedWords();
      positions = new Map(words.map((text, i) => [text, i]));
    });
    build.onResolve({ filter: /^shared-edition-words$/ }, () => ({
      path: "words",
      namespace: "shared-edition-words",
    }));
    build.onLoad({ filter: /.*/, namespace: "shared-edition-words" }, () => ({
      contents: "export default " + JSON.stringify(words),
      loader: "js",
    }));
    build.onLoad(
      { filter: /\/templates\/primary-round\/[^/]+\.json$/ },
      (args) =>
        sharedEditionFiles.includes(editions + basename(args.path))
          ? {
              contents:
                'import words from "shared-edition-words";\nexport default ' +
                literal(JSON.parse(readFileSync(args.path, "utf8")), positions),
              loader: "js",
            }
          : undefined,
    );
    // The application's catalog also names negotiated agreements.
    build.onResolve({ filter: /^\.\/primarySafeRegistration$/ }, () => ({
      path: file("scripts/signing-verifier/standardRegistrations.ts"),
    }));
    build.onResolve({ filter: /^\.\/negotiated(?:Edition|DealData)$/ }, () => ({
      path: file("scripts/signing-verifier/noNegotiatedEdition.ts"),
    }));
    build.onResolve({ filter: /^@metalex-web\/legal-documents$/ }, () => ({
      path: file("scripts/signing-verifier/legalDocumentsIndex.ts"),
    }));
    build.onResolve({ filter: /^@metalex-web\/abis$/ }, () => ({
      path: file("packages/abis/cybercorps/index.ts"),
    }));
    build.onResolve({ filter: /^\.\/generated\/sources$/ }, (args) =>
      args.importer.endsWith("/legal-documents/src/standardSaleReferences.ts")
        ? {
            path: file(
              "packages/legal-documents/src/generated/secondarySaleRegistrySource.ts",
            ),
          }
        : undefined,
    );
  },
};
