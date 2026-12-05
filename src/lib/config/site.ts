/**
 * Brand and URLs live here and only here, so the project can be renamed or moved to a new
 * domain by editing one file (plus `render.yaml` and the README).
 */
export const BRAND = {
  name: "AntidoteLens",
  /** Short tagline used in titles and the hero. */
  tagline: "Toxidromes, calculators and cited antidote references",
  developer: "Dr. Nilesh Panchal",
} as const;

export const REPO_URL = "https://github.com/drmedhealth/antidotelens";
/** Production domain. Override with NEXT_PUBLIC_SITE_URL. */
export const DEFAULT_SITE_URL = "https://antidotelens.com";

const LOCAL_HOST = /^https?:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(?::\d+)?(?:\/|$)/i;

/**
 * Public site URL for canonical links, OpenGraph, sitemap and robots. `NEXT_PUBLIC_SITE_URL`
 * overrides the default, except that a production build never points metadata at localhost.
 */
export function resolveSiteUrl(envUrl: string | undefined, nodeEnv: string | undefined): string {
  const candidate = envUrl?.trim();
  if (!candidate) return DEFAULT_SITE_URL;
  if (nodeEnv === "production" && LOCAL_HOST.test(candidate)) return DEFAULT_SITE_URL;
  return candidate.replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL, process.env.NODE_ENV);

export const SITE = {
  name: BRAND.name,
  title: `${BRAND.name}: toxidromes, calculators and cited antidote references`,
  description:
    "Open-source decision support for emergency and critical-care clinicians managing a suspected poisoning: transparent toxidrome matching, cited calculators and an antidote reference quoting FDA labels. Bring your own AI key for optional explanations.",
  url: SITE_URL,
  repoUrl: REPO_URL,
  issuesUrl: `${REPO_URL}/issues`,
  newIssueUrl: `${REPO_URL}/issues/new/choose`,
  developer: BRAND.developer,
} as const;

/** The one-line safety notice shown wherever results or AI output appear. */
export const CLINICIAN_NOTICE =
  "Decision support only, for licensed clinicians and trainees. Not a substitute for a poison center or a medical toxicologist, or for your own clinical judgement.";

/** US Poison Help line (verified in the Acetadote FDA label text; HRSA runs the line). */
export const POISON_CENTER = {
  display: "1-800-222-1222",
  tel: "tel:+18002221222",
  url: "https://poisonhelp.hrsa.gov/",
} as const;

/** Date the curated rules and label data were last checked against the official sources. */
export const DATA_VERIFIED_ON = "2026-12-05";
