import {
  editions as localEditions,
  photos as localPhotos,
} from "@/data/archive-data";
import { ArchiveEdition, ArchivePhoto } from "@/lib/schemas/community";
import { assertLocalSource, hideSamples } from "./shared";

/*
  src/lib/repo/archive.ts
  Pages call these functions only.
*/

function loadEditions(): ArchiveEdition[] {
  assertLocalSource();
  const parsed = ArchiveEdition.array().parse(localEditions);

  const seen = new Set<number>();
  for (const edition of parsed) {
    if (seen.has(edition.year))
      throw new Error(`Duplicate edition year: ${edition.year}`);
    seen.add(edition.year);
  }
  return hideSamples(parsed);
}

function loadPhotos(): ArchivePhoto[] {
  assertLocalSource();
  return hideSamples(ArchivePhoto.array().parse(localPhotos));
}

/** Newest edition first. */
export async function getEditions(): Promise<ArchiveEdition[]> {
  return loadEditions().sort((a, b) => b.year - a.year);
}

export async function getEditionByYear(
  year: number,
): Promise<ArchiveEdition | null> {
  return loadEditions().find((edition) => edition.year === year) ?? null;
}

/** For generateStaticParams on /archive/[edition]. */
export async function getEditionYears(): Promise<number[]> {
  return loadEditions().map((edition) => edition.year);
}

export async function getPhotos(year: number): Promise<ArchivePhoto[]> {
  return loadPhotos()
    .filter((photo) => photo.year === year)
    .sort((a, b) => a.order - b.order);
}
