import purchaseAgreement from "../templates/primary-round/purchase-agreement-v3.1.json";
import safe from "../templates/primary-round/safe-v2.1.json";
import saft from "../templates/primary-round/saft-v2.1.json";
import safte from "../templates/primary-round/safte-v2.1.json";
import tokenWarrant from "../templates/primary-round/token-warrant-v2.1.json";
import { cyberFormsEdition } from "./cyberFormsV2";

// cyberFORMS v2.1: the purchase agreement V3.1 and the four instruments v2.1,
// written from the v2.0 files under
// notes/research/cyberforms-v2.1/v2.1-decisions.md. The v2.0 files and their
// published PDFs do not change. v2.1 marks code terms with backticks
// (see parseCodeTerms in cyberFormsV2.ts) and prints with its own layout,
// templates/cyberforms-v2/document-v2.1.typ.
//
// The published v2.1 editions join the natural reading paths
// (cyberFormsV21Editions.ts). No release manifest selects them for a new
// round or ticket until their activation.

export const cyberFormsV21 = cyberFormsEdition("v2.1", purchaseAgreement, {
  safe,
  warrant: tokenWarrant,
  saft,
  safte,
});
