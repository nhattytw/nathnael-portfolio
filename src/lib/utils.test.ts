import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { checkReference, checkSiteLive } from "./utils";

describe("checkReference", () => {
  const URL = "https://example.com/projects/1";
  const MATCH = "Desktop HR Management & Attendance";
  const fetchMock = vi.fn<typeof fetch>();
  const page = (title: string, status = 200) =>
    Promise.resolve(new Response(`<html><head><title>${title}</title></head><body></body></html>`, { status }));

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows the link when the page title still names the project", async () => {
    fetchMock.mockImplementationOnce(() => page("Ahaz Solutions - Desktop HR Management &amp; Attendance System"));

    expect(await checkReference(URL, MATCH)).toBe(true);
    expect(fetchMock.mock.calls[0][1]?.redirect).toBe("follow");
  });

  it("ignores case and spacing differences in the title", async () => {
    fetchMock.mockImplementationOnce(() => page("  desktop hr   management &amp; ATTENDANCE\n"));

    expect(await checkReference(URL, MATCH)).toBe(true);
  });

  it("hides the link when the URL now shows a different page", async () => {
    fetchMock.mockImplementationOnce(() => page("Someone Else | Ahaz"));

    expect(await checkReference(URL, MATCH)).toBe(false);
  });

  it("hides the link when the page is gone", async () => {
    fetchMock.mockImplementationOnce(() => page("Not found", 404));

    expect(await checkReference(URL, MATCH)).toBe(false);
  });

  it("hides the link on a network error", async () => {
    fetchMock.mockImplementationOnce(() => Promise.reject(new TypeError("fetch failed")));

    expect(await checkReference(URL, MATCH)).toBe(false);
  });

  it("hides the link when the page has no title", async () => {
    fetchMock.mockImplementationOnce(() => Promise.resolve(new Response("<html></html>")));

    expect(await checkReference(URL, MATCH)).toBe(false);
  });

  it("returns false without a URL or match, without touching the network", async () => {
    expect(await checkReference("", MATCH)).toBe(false);
    expect(await checkReference(URL, "")).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("checkSiteLive", () => {
  const URL = "https://example.com/";
  const fetchMock = vi.fn<typeof fetch>();
  const page = (title: string, status = 200) =>
    Promise.resolve(new Response(`<html><head><title>${title}</title></head><body></body></html>`, { status }));

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("counts the site as live when it answers with the project's page", async () => {
    fetchMock.mockImplementationOnce(() => page("Dantel Creatives"));

    expect(await checkSiteLive(URL, "Dantel Creatives")).toBe(true);
  });

  it("treats a parked or for-sale domain as down even though it answers 200", async () => {
    fetchMock.mockImplementationOnce(() => page("example.com is for sale"));

    expect(await checkSiteLive(URL, "Dantel Creatives")).toBe(false);
  });

  it("treats a Cloudflare origin error as down", async () => {
    fetchMock.mockImplementationOnce(() => page("example.com | 521: Web server is down", 521));

    expect(await checkSiteLive(URL, "example.com")).toBe(false);
  });
});
