# Agreement verifier

One HTML page that checks MetaLeX agreement evidence without MetaLeX. It runs
in your browser. Your files stay on your computer.

## What it checks

- **A signed document.** Select a PDF. The page looks in the onchain agreement
  registry, through a blockchain RPC endpoint that you choose, for agreements
  that refer to exactly those bytes. It shows each agreement ID, the signing
  wallets, the signing times and the status. Offline, it identifies MetaLeX's
  standard registered templates.
- **A name or field.** Load an opening file (`mtlxc1` value, random salt and
  field context, or an `mtxe1` entry key or scope root-key backup) to decrypt
  or compare it against a commitment recorded onchain. This works offline.
- **A completed agreement.** Select the evidence attached to a completed PDF.
  The page rebuilds the reading of the agreement and checks it against the
  original template. This covers standard secondary sales, stock purchases and
  standard SAFE, SAFT, SAFTE, ACE SAFE and SAFE with token warrant financings.
  If a buy bid names the buyer first but uses the sell-only
  form, the page flags the conflict and leaves the terms unconfirmed.

The page never signs or sends transactions. Decryption runs locally in your
browser when you supply an `mtxe1` entry key or root-key backup.

## Get the page

Save [the current verifier](packages/encryption/formats/verifier.html) with
your evidence. Check its SHA-256 before you open it in your browser.

- Version 2026-12-29
- SHA-256 `afbed6b2dbe023674fb0aa9eaacfe2d7d951d782e17262deeb0438582aaaf4b3`
- Size 2,436,961 bytes

If the current verifier rejects evidence from an earlier stock purchase or
financing, [download the 26 December verifier](https://raw.githubusercontent.com/MetaLex-Tech/agreement-verifier/f3eee02d5c5c36fcfa2ba51975364c8831b70600/packages/encryption/formats/verifier.html)
and compare its SHA-256 with the entry for 2026-12-26.

See [the release history](PUBLISHED.md) for earlier versions and their IPFS
addresses. An older verifier can reject a newer agreement or registry.
Use the version that came with the agreement and compare its digest with
the release history. A digest match identifies the verifier only.

## Rebuild the page

You need [Bun](https://bun.sh) 1.3 and Node.js 20 or later.

```bash
bun install --frozen-lockfile
bun run check
sha256sum -c checksums.txt
```

`bun run check` rebuilds the page from the sources in this repository and
stops if the result differs from the committed `verifier.html` by one byte.
`sha256sum -c` confirms that the committed file is the listed version. A
GitHub Actions job runs the same three commands on each push.

## Formats

- [Encrypted commitment format v1](packages/encryption/formats/encrypted-commitment-v1.md)
  and its [test vectors](packages/encryption/formats/encrypted-commitment-v1-vectors.json)
- [Commitment format v1](packages/encryption/formats/commitment-v1.md) and its
  [test vectors](packages/encryption/formats/commitment-v1-vectors.json)
- [Document references](packages/encryption/formats/document-references.md)
- [Conformed reading v1](packages/encryption/formats/conformed-reading-v1.md)

## Where the files come from

The files are an export of the MetaLeX webapp at the commit in `SOURCE_COMMIT`.
`exported-files.txt` lists them. The export holds only the files that the build
reads. `scripts/signing-verifier/build.mjs` is the bundle step of the webapp
build, without its revision fingerprint step and its import check: the
committed revision files stand in for the fingerprints.

## License

The source code is under the [MIT License](LICENSE). See [NOTICE](NOTICE) for
the legal template text and the third-party packages.
