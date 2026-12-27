import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MarqueeTitle } from "./MarqueeTitle";

describe("MarqueeTitle", () => {
  it("renders nine individually hidden letter spans with an accessible name", () => {
    const html = renderToStaticMarkup(<MarqueeTitle />);
    const hiddenSpans = html.match(/<span\b[^>]*aria-hidden="true"[^>]*>/g) ?? [];
    expect(hiddenSpans).toHaveLength(9);
    expect(html).toContain('aria-label="Abhisarga 2027"');
  });
});
