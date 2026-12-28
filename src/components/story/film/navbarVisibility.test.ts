import { describe, expect, it } from "vitest";
import { nextStoryNavbarHidden } from "./navbarVisibility";

describe("story navbar boundary", () => {
  const state = (overrides: Partial<Parameters<typeof nextStoryNavbarHidden>[0]> = {}) => nextStoryNavbarHidden({
    hidden: true,
    storyTop: -100,
    storyBottom: 1000,
    storyDocumentTop: 0,
    headerHeight: 64,
    viewportHeight: 900,
    atMaxScroll: false,
    ...overrides,
  });

  it("stays hidden through the film and restores when its bottom passes the 50% boundary", () => {
    expect(state({ hidden: false, storyBottom: 5000 })).toBe(true);
    expect(state({ storyBottom: 442 })).toBe(true); // hidden state holds within 8px
    expect(state({ storyBottom: 441 })).toBe(false);
    expect(state({ hidden: false, storyBottom: 458 })).toBe(false); // visible state holds within 8px
    expect(state({ hidden: false, storyBottom: 458.1 })).toBe(true); // scrolling up hides again
  });

  it("shows at maximum scroll even if the credits have not reached mid-screen", () => {
    expect(state({ atMaxScroll: true, storyBottom: 700 })).toBe(false);
    expect(state({ hidden: false, atMaxScroll: true, storyBottom: 700 })).toBe(false);
  });

  it("hides before a story that starts the page and does not hide before a later story", () => {
    expect(state({ hidden: false, storyTop: 80, storyBottom: 2080, storyDocumentTop: 0 })).toBe(true);
    expect(state({ hidden: false, storyTop: 500, storyBottom: 2500, storyDocumentTop: 500 })).toBe(false);
  });

  for (const viewportHeight of [900, 1080]) {
    it(`uses the midpoint of a ${viewportHeight}px viewport`, () => {
      const midpoint = viewportHeight / 2;
      expect(state({ viewportHeight, storyBottom: midpoint - 9 })).toBe(false);
      expect(state({ viewportHeight, storyBottom: midpoint + 9 })).toBe(true);
    });
  }
});
