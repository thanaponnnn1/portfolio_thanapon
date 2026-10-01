import { afterEach, describe, expect, it, vi } from "vitest";

async function loadSiteUrl() {
  vi.resetModules();
  return (await import("./site")).siteUrl;
}

afterEach(() => vi.unstubAllEnvs());

describe("siteUrl", () => {
  it("uses NEXT_PUBLIC_SITE_URL without a trailing slash", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com/");
    expect(await loadSiteUrl()).toBe("https://example.com");
  });

  it("treats an empty NEXT_PUBLIC_SITE_URL as unset (an empty Docker build arg must not give new URL(\"\"))", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    expect(await loadSiteUrl()).toBe("http://localhost:3000");
  });

  it("falls back to the Vercel production URL", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "demo.vercel.app");
    expect(await loadSiteUrl()).toBe("https://demo.vercel.app");
  });
});
