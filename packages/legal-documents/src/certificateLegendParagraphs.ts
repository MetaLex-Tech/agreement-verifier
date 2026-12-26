import type { CertificateLegendRecord } from "./conformedPrimaryRound";

export function certificateLegendParagraphs(
  records: readonly CertificateLegendRecord[] = [],
) {
  return records.flatMap(({ certificate, legends }) => [
    {
      heading: true,
      content: [`Restrictive legends for ${certificate}`],
    },
    ...(legends?.length
      ? legends
      : [
          legends === null
            ? "The legends for this certificate could not be verified."
            : "The certificate record lists no restrictive legends.",
        ]
    ).map((text) => ({
      heading: false,
      content: [
        text.trim()
          ? text
          : "The certificate record contains an empty legend entry.",
      ],
    })),
  ]);
}
