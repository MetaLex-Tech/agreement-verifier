import { publishedCyberFormsV2Editions } from "../../packages/legal-documents/src/cyberFormsV2Editions";
import { naturalCyberFormsV21Registrations } from "../../packages/legal-documents/src/cyberFormsV21Editions";
import { registeredSaftV13 } from "../../packages/legal-documents/src/registeredSaftV13";
import { standardFinancingEditions } from "../../packages/legal-documents/src/standardFinancingTemplates";

// The application's catalog, `primarySafeRegistration.ts`, also lists
// negotiated agreements. The public verifier reads only the published standard
// editions, so the build puts this module in its place (narrowImports.mjs).
// `financingReading.test.ts` compares the two catalogs.
export function primarySafeRegistration(id: string) {
  const templateId = id.toLowerCase();
  return (
    standardFinancingEditions.find((form) => form.id === templateId) ??
    registeredSaftV13.find((form) => form.id === templateId)
  );
}

export function naturalSafeRegistration(id: string) {
  const templateId = id.toLowerCase();
  return (
    primarySafeRegistration(templateId) ??
    publishedCyberFormsV2Editions().find((form) => form.id === templateId) ??
    naturalCyberFormsV21Registrations().find((form) => form.id === templateId)
  );
}
