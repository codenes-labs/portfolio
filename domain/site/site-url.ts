const DEFAULT_SITE_URL = "http://localhost:3000";
const FORBIDDEN_HOST = /(^|\.)codeness\.com\.br$/i;

export function normalizeSiteUrl(url: string): string {
  return url.replace(/\/$/, "");
}

export function hostFromSiteUrl(url: string): string {
  return new URL(normalizeSiteUrl(url)).hostname;
}

export function assertCanonicalSiteHost(url: string): string {
  const normalized = normalizeSiteUrl(url);
  const host = hostFromSiteUrl(normalized);
  if (FORBIDDEN_HOST.test(host)) {
    throw new Error(
      `Site URL must not use the Codeness typosquat host (${host})`,
    );
  }
  return normalized;
}

export function getSiteUrl(envUrl?: string): string {
  const raw = envUrl ?? DEFAULT_SITE_URL;
  return assertCanonicalSiteHost(raw);
}
