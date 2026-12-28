import { faqs as localFaqs } from "@/data/faq-data";
import { FAQ } from "@/lib/schemas/community";
import { assertLocalSource, hideSamples } from "./shared";

/*
  src/lib/repo/faqs.ts
  Pages call these functions only.
*/

function loadFaqs(): FAQ[] {
  assertLocalSource();
  const parsed = FAQ.array().parse(localFaqs);

  const seen = new Set<string>();
  for (const faq of parsed) {
    if (seen.has(faq.id)) throw new Error(`Duplicate FAQ id: ${faq.id}`);
    seen.add(faq.id);
  }
  return hideSamples(parsed);
}

export async function getFaqs(options?: {
  featured?: boolean;
}): Promise<FAQ[]> {
  const all = loadFaqs().sort((a, b) => a.order - b.order);
  return options?.featured ? all.filter((faq) => faq.featured) : all;
}

