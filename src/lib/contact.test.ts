import { describe, expect, it } from "vitest";
import { getContactEmail, getEmailContactPoint } from "./contact";

describe("optional public contact email", () => {
  it("does not provide an email when the environment value is missing or empty", () => {
    expect(getContactEmail()).toBeUndefined();
    expect(getContactEmail("")).toBeUndefined();
    expect(getContactEmail("   ")).toBeUndefined();
  });

  it("uses the configured email without inventing a replacement", () => {
    expect(getContactEmail("  apoio@example.org  ")).toBe("apoio@example.org");
  });

  it("omits email contact data from JSON-LD when not configured", () => {
    expect(getEmailContactPoint(" ")).toEqual({});
  });

  it("includes only the configured email in JSON-LD", () => {
    expect(getEmailContactPoint("apoio@example.org")).toEqual({
      contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: "apoio@example.org" },
    });
  });
});