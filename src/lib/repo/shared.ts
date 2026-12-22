/*
  src/lib/repo/shared.ts
  Helpers used by every repo file.
  DATA_SOURCE=local (default) reads src/data/. "firestore" arrives in January.
*/

export type DataSource = "local" | "firestore";

export function getDataSource(): DataSource {
  return process.env.DATA_SOURCE === "firestore" ? "firestore" : "local";
}

/** Only the production deployment hides sample data. Previews and dev show it. */
export function isProduction(): boolean {
  return process.env.VERCEL_ENV === "production";
}

/** Records marked sample: true are hidden in production, so pages show "Coming soon". */
export function hideSamples<T extends { sample?: boolean }>(items: T[]): T[] {
  return isProduction() ? items.filter((item) => !item.sample) : items;
}

export function assertLocalSource(): void {
  if (getDataSource() === "firestore") {
    throw new Error(
      "DATA_SOURCE=firestore is not available yet. Use DATA_SOURCE=local until January.",
    );
  }
}
