import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { unstable_cache } from "next/cache";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const GET_TIMEOUT_MS = 8000;

const ENTITIES: Record<string, string> = { amp: "&", quot: '"', apos: "'", "#39": "'", "#x27": "'", nbsp: " " };

/** Lowercased, entities decoded and whitespace collapsed, so titles compare loosely. */
function normalizeText(text: string) {
  return text
    .replace(/&(#?\w+);/g, (m, name: string) => ENTITIES[name.toLowerCase()] ?? m)
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/**
 * Checks that a write-up hosted elsewhere still exists and is still about the
 * same project. A reused URL can answer 200 with someone else's page, so the
 * page's <title> must contain `match`. Redirects are followed, so a page that
 * moved with a redirect still counts. Any failure hides the link.
 */
export async function checkReference(url: string, match: string): Promise<boolean> {
  if (!url || !match) return false;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), GET_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; portfolio-link-check)", Accept: "text/html" },
    });
    if (!response.ok) return false;
    const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(await response.text())?.[1];
    return title !== undefined && normalizeText(title).includes(normalizeText(match));
  } catch {
    return false;
  } finally {
    clearTimeout(timeoutId);
  }
}

/** Cached for 15 minutes; a hidden link reappears within 15 minutes of the page coming back. */
export const isReferenceLive = unstable_cache(checkReference, ["reference-live"], {
  revalidate: 900,
});

/**
 * Checks that a project's site is up and still shows the project. Answering
 * isn't enough: a parked, for-sale or suspended domain answers too, so the
 * page's <title> must contain `match`, exactly like an external write-up.
 */
export const checkSiteLive = checkReference;

/** Cached for 15 minutes so a slow or down site doesn't stall every request. */
export const isSiteLive = unstable_cache(checkSiteLive, ["site-live"], {
  revalidate: 900,
});

/** The live check for a project, or false when it has no public site. */
export function projectLiveCheck(project: { liveUrl?: string; liveMatch?: string }): Promise<boolean> {
  return project.liveUrl && project.liveMatch ? isSiteLive(project.liveUrl, project.liveMatch) : Promise.resolve(false);
}
