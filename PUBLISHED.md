# Published versions

Keep the verifier that came with your evidence. Each IPFS address identifies
one fixed version. New releases can also appear here before an IPFS pin exists.

To find which version you hold, compute the SHA-256 of your copy and look for
it in this table.

| Version | IPFS address | SHA-256 | Bytes | Source |
| --- | --- | --- | --- | --- |
| 2026-12-29 | No IPFS pin | `afbed6b2dbe023674fb0aa9eaacfe2d7d951d782e17262deeb0438582aaaf4b3` | 2,436,961 | This repository (webapp commit in `SOURCE_COMMIT`) |
| [2026-12-26](https://raw.githubusercontent.com/MetaLex-Tech/agreement-verifier/f3eee02d5c5c36fcfa2ba51975364c8831b70600/packages/encryption/formats/verifier.html) | No IPFS pin | `2ae7e9232d9b949d0fdae8b79358a905caa5d9889bf0d9319753599b0c90e635` | 2,411,094 | Commit `f3eee02` (webapp commit `b27247354478423c69cff1206075f80fdb86f7ad`) |
| 2026-12-16 | No IPFS pin | `051371ac27cd186c4d44f244b9e95e63c5636fb2eb5b371668fb6ec52b67939e` | 1,375,341 | Commit `8c6c45b` (webapp commit `d21674a935511e26fbac311e20d2e88ab99607b9`) |
| 2026-12-14 | `bafybeigabytuv72qr54rooyich5desueh53etwlhg32w4crcajnumgejna` | `51d5e49d4ebdafaa5609297d968ff48389dcfc5d673d482eda43d6ac7ed92e05` | 1,374,360 | Commit `2d413f4` (webapp commit `d905b33bead2f2cd25082dea4e9bc75c619b21fa`) |
| 2026-11-26 | `bafybeiex23hgyskt6eksjk2unllsxi33ltoih6apapweo627evscb45zcm` | `7642910d47a47ffcd1fc9380d728f1355d9383d0809943f8de7179bfe70bb4ad` | 1,352,778 | Commit `a498824` (webapp commit `7761eadbfdebf73b9e7c9642255c2a2319ae412f`) |
| 2026-11-22 | `bafybeiaooetyjbptkzxrffkyzqn2ugcvudir6sugsfjvnalqqlvl77gbqy` | `fb8cb67b8190b8cbbcd5eef2e0ad5bfb617d7d757c53f05bfcd79c25dc017b0f` | 1,323,016 | Earlier commit `2726feb` in this repository (webapp commit `1101ca4925d6c86823a298ed7c31b9b2aafd0968`) |
| 2026-11-21 | `bafybeignlglnphx477zx6xq5fv36avwcukq3qlcncp5xt32vfgeizr2lvy` | `b25e351d799c38771df2fd1d2fda673f9245eb8eae8fac86125d09c7fc0d15f4` | 1,418,934 | Not in this repository. That build also read the application's full template library. |

On 2026-11-22 both versions received the same inputs offline: the three
commitment test vectors with a correct and a changed value, 78 template PDFs
plus 4 PDFs with one byte added, and two sample agreement readings. All 92
results were identical.
