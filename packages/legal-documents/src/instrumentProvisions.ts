import { agreementNodes, renderReferences } from "./agreementReferences";
import { negotiatedEdition } from "./negotiatedEdition";

const recordedText = {
  aceExtension:
    "The text stored as the value of the customProvisions variable decoded from extensionData in the Mapping by the applicable extension smart contract or, for a series-level term, from the extension data for the series by that smart contract",
  ace: "The text stored as the value of the customProvisions variable in the CyberCert Mapping",
  mapping:
    "The text stored as the value of the customProvisions variable in the Mapping",
  extension:
    "The text stored as the value of the customProvisions variable decoded from extensionData in the Mapping by the applicable extension smart contract",
} as const;

const headings = {
  SAFE: "6. Custom Provisions",
  "ACE SAFE": "8. Custom Provisions",
  [negotiatedEdition.safe]: "8. Custom Provisions",
  SAFT: "7. Custom Provisions",
  SAFTE: "7. Custom Provisions",
  "token warrant": "9. CUSTOM PROVISIONS",
} as const;

export function isInstrumentProvisionsHeading(value: unknown) {
  return Object.values(headings).some((heading) => heading === value);
}

export function instrumentProvisions(
  source: keyof typeof recordedText,
  instrument: keyof typeof headings,
) {
  const registered = recordedText[source];
  return {
    heading: headings[instrument],
    body: agreementNodes(
      registered +
        ", if any, is hereby incorporated by reference as provisions hereof.",
      [{ start: 0, registered, reference: "certificateProvisions" as const }],
    ),
  };
}

export function readInstrumentProvisions(
  source: keyof typeof recordedText,
  instrument: keyof typeof headings,
  value: string | null,
) {
  if (value !== null && !value.trim()) return [];
  const section = instrumentProvisions(source, instrument);
  return [
    { heading: true, content: [section.heading] },
    {
      heading: false,
      content: [
        value ??
          renderReferences(
            section.body,
            () =>
              "The additional text recorded for this " +
              instrument +
              " certificate",
          ),
      ],
    },
  ];
}
