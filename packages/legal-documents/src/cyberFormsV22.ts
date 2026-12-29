import purchaseAgreement from "../templates/primary-round/purchase-agreement-v3.2.json";
import safe from "../templates/primary-round/safe-v2.1.json";
import saft from "../templates/primary-round/saft-v2.1.json";
import safte from "../templates/primary-round/safte-v2.1.json";
import tokenWarrant from "../templates/primary-round/token-warrant-v2.1.json";
import { cyberFormsEdition } from "./cyberFormsV2";

// cyberFORMS v2.2: the purchase agreement V3.2 with the four instruments v2.1.
//
// V3.2 is V3.1 without its two provisions for a round in which MetaLeX is the
// Company: "Unless MetaLeX is the Company, " in the preamble, and the Exhibit D
// paragraph "If and to the extent the Company is itself an instance of MetaLeX
// …". No other word changes, except the version label.
//
// The instruments do not change, so there is no instrument v2.2: a
// certificate of a v2.2 round names the published v2.1 instrument, and its
// legends and terms are read as in v2.1.

export const cyberFormsV22 = cyberFormsEdition("v2.2", purchaseAgreement, {
  safe,
  warrant: tokenWarrant,
  saft,
  safte,
});
