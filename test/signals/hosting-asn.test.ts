import { describe, expect, it } from "vitest";
import { HOSTING_ASNS } from "../../src/index.js";
import { fired } from "../helpers.js";

describe("hosting-asn", () => {
  it("fires for known ASNs in any notation", () => {
    expect(fired({ asn: 16509 }, "hosting-asn")?.evidence).toBe("AS16509 (Amazon AWS)");
    expect(fired({ asn: "AS14061" }, "hosting-asn")?.evidence).toBe("AS14061 (DigitalOcean)");
    expect(fired({ asn: " as24940 " }, "hosting-asn")?.weight).toBe(25);
  });

  it("fires for hosting / VPN organisation names", () => {
    expect(fired({ ipOrg: "Hetzner Online GmbH" }, "hosting-asn")?.evidence).toContain(
      'matched "hetzner"',
    );
    expect(fired({ ipOrg: "Example VPN Ltd" }, "hosting-asn")).toBeDefined();
    expect(fired({ ipOrg: "Some Hosting Company" }, "hosting-asn")).toBeDefined();
  });

  it("accepts a custom ASN list", () => {
    expect(fired({ asn: 64500 }, "hosting-asn")).toBeUndefined();
    expect(
      fired({ asn: 64500 }, "hosting-asn", { extraHostingAsns: ["AS64500", "junk", 16509] })
        ?.evidence,
    ).toBe("AS64500 (custom list)");
  });

  it("does not fire for residential or unknown networks", () => {
    expect(
      fired({ asn: 64496, ipOrg: "Example Telecom Residential" }, "hosting-asn"),
    ).toBeUndefined();
    expect(fired({ asn: "not-an-asn" }, "hosting-asn")).toBeUndefined();
    expect(fired({ asn: -3 }, "hosting-asn")).toBeUndefined();
    expect(fired({ asn: {} as unknown as number }, "hosting-asn")).toBeUndefined();
    expect(fired({ ipOrg: "Observer Networks" }, "hosting-asn")).toBeUndefined();
    expect(fired({}, "hosting-asn")).toBeUndefined();
  });

  it("bundled ASNs are positive integers", () => {
    for (const asn of HOSTING_ASNS.keys()) expect(Number.isInteger(asn) && asn > 0).toBe(true);
  });
});
