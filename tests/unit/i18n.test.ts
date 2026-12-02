import { describe, expect, it } from "vitest";
import { alternatePath, dirFor, isLocale, localizedPath } from "../../src/i18n/config";

describe("i18n helpers", () => {
  it("sets text direction per locale", () => {
    expect(dirFor("en")).toBe("ltr");
    expect(dirFor("ar")).toBe("rtl");
  });

  it("recognises supported locales only", () => {
    expect(isLocale("ar")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });

  it("puts English at the root and Arabic under /ar/", () => {
    expect(localizedPath("en", "/")).toBe("/");
    expect(localizedPath("en", "about")).toBe("/about");
    expect(localizedPath("ar", "/")).toBe("/ar/");
    expect(localizedPath("ar", "/about/")).toBe("/ar/about");
  });

  it("maps every page to the same page in the other language", () => {
    expect(alternatePath("/")).toEqual({ locale: "ar", path: "/ar/" });
    expect(alternatePath("/contact")).toEqual({ locale: "ar", path: "/ar/contact" });
    expect(alternatePath("/ar/")).toEqual({ locale: "en", path: "/" });
    expect(alternatePath("/ar/contact")).toEqual({ locale: "en", path: "/contact" });
    expect(alternatePath("/arabic-page")).toEqual({ locale: "ar", path: "/ar/arabic-page" });
  });
});
