export const ADMISSIONS_OPEN: boolean = false;

export function getAdmissionsClosedResponse(): { success: false; error: string } | null {
  if (ADMISSIONS_OPEN) return null;

  return {
    success: false,
    error: "Le candidature sono attualmente chiuse.",
  };
}
