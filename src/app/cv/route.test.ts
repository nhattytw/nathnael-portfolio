import { afterEach, describe, expect, it, vi } from "vitest";
import { generalData } from "@/lib/generalData";
import { GET } from "./route";

const DISPOSITION = `attachment; filename="CV.pdf"; filename*=UTF-8''Software%20Engineer%20Nathnael.pdf`;

function stubFetch(response: Response | Error) {
  const fetchMock = vi.fn(() => (response instanceof Error ? Promise.reject(response) : Promise.resolve(response)));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("GET /cv", () => {
  it("serves the Google Doc's PDF under the doc's name, cached for 15 minutes", async () => {
    const fetchMock = stubFetch(
      new Response("%PDF-1.4 fake", { headers: { "content-type": "application/pdf", "content-disposition": DISPOSITION } })
    );
    const res = await GET();
    expect(fetchMock).toHaveBeenCalledWith(generalData.resume.source, { next: { revalidate: 900 } });
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/pdf");
    expect(res.headers.get("content-disposition")).toBe(DISPOSITION);
    expect(await res.text()).toBe("%PDF-1.4 fake");
  });

  it("sends the visitor to Google when the export fails", async () => {
    stubFetch(new Error("network down"));
    const res = await GET();
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe(generalData.resume.source);
  });

  it("doesn't serve an HTML page, such as a sign-in page, as the CV", async () => {
    stubFetch(new Response("<html>Sign in</html>", { headers: { "content-type": "text/html" } }));
    const res = await GET();
    expect(res.status).toBe(307);
  });
});
