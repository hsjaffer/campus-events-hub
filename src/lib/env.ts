/**
 * Server-only environment configuration helper.
 * Never import this file inside a "use client" component.
 */
export function getServerConfig() {
  const campusName =
    process.env.COMSATS_CAMPUS_NAME ?? "COMSATS University Islamabad";
  const editionKey = process.env.EVENTS_EDITION_KEY;

  return {
    campusName,
    hasEditionKey: Boolean(editionKey),
    maskedEditionKey: editionKey
      ? `${editionKey.slice(0, 4)}••••••••${editionKey.slice(-2)}`
      : "NOT_CONFIGURED",
    studentName: process.env.STUDENT_NAME ?? "Full Name",
    studentRegNo: process.env.STUDENT_REG_NO ?? "FA23-BCS-000",
    runtime: process.env.VERCEL_ENV ?? "local-development",
  };
}
