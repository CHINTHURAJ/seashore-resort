import { describe, expect, it } from "vitest";
import { REELS } from "@/lib/enquiry-catalog";

describe("resort content", () => {
  it("contains the five supplied Reel links in resort-supplied order", () => {
    expect(REELS.map((reel) => reel.url)).toEqual([
      "https://www.instagram.com/reel/DahsZS7yZ3D/",
      "https://www.instagram.com/reel/Da6swS2BcfQ/",
      "https://www.instagram.com/reel/Da26j9JyYgT/",
      "https://www.instagram.com/reel/DaTQTIszdfE/",
      "https://www.instagram.com/reel/DbdQvjqSafH/",
    ]);
  });

  it("keeps every Reel date, title and caption explicit", () => {
    expect(REELS).toHaveLength(5);
    for (const reel of REELS) {
      expect(reel.iso).toMatch(/^2026-0[378]-/);
      expect(reel.description.length).toBeGreaterThan(20);
    }
  });
});
