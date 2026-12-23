import { generalData } from "@/lib/generalData";

export const runtime = "nodejs";

/** How long a fetched copy of the CV is served before it's refreshed, in seconds. */
const REFRESH_SECONDS = 900;

/**
 * Serves the résumé from this site. The PDF comes from the Google Doc's export,
 * cached for 15 minutes, so CV edits show up without a redeploy. If a refresh
 * fails, the last good copy keeps being served; if there's no copy yet, the
 * visitor is sent to Google's export instead. The download keeps the doc's name.
 */
export async function GET() {
  const source = generalData.resume.source;
  try {
    const response = await fetch(source, { next: { revalidate: REFRESH_SECONDS } });
    const type = response.headers.get("content-type") ?? "";
    // A sign-in page or error comes back as HTML, which mustn't be cached as the CV.
    if (!response.ok || !type.includes("application/pdf")) throw new Error(`CV export answered ${response.status} ${type}`);

    return new Response(await response.arrayBuffer(), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": response.headers.get("content-disposition") ?? 'attachment; filename="CV.pdf"',
        "Cache-Control": `public, max-age=0, s-maxage=${REFRESH_SECONDS}, stale-while-revalidate=86400`,
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return Response.redirect(source, 307);
  }
}
