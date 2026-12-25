import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoBoard } from "@/components/archive/PhotoBoard";
import { ReelHeader } from "@/components/archive/ReelHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { StampStat } from "@/components/ui/StampStat";
import {
  getEditionByYear,
  getEditionYears,
  getPhotos,
} from "@/lib/repo/archive";

/*
  /archive/[edition]: one past edition, e.g. /archive/2026.
  Only four-digit years that exist in the data are valid; anything else
  shows the themed 404 ("That reel was never archived").
*/

type Props = { params: Promise<{ edition: string }> };

async function loadEdition(param: string) {
  if (!/^\d{4}$/.test(param)) return null;
  return getEditionByYear(Number(param));
}

export async function generateStaticParams() {
  const years = await getEditionYears();
  return years.map((year) => ({ edition: String(year) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { edition: param } = await params;
  const edition = await loadEdition(param);
  if (!edition) return { title: "Edition not found" };

  return {
    title: edition.title,
    description: edition.summary,
    alternates: { canonical: `/archive/${edition.year}` },
  };
}

export default async function EditionPage({ params }: Props) {
  const { edition: param } = await params;
  const edition = await loadEdition(param);
  if (!edition) notFound();

  const photos = await getPhotos(edition.year);

  return (
    <>
      <ReelHeader eyebrow="ARCHIVE" title={edition.title}>
        <p className="measure text-body">{edition.summary}</p>
      </ReelHeader>

      <div className="container-page flex flex-col gap-12 py-16">
        <p>
          <Link href="/archive">← All editions</Link>
        </p>

        {edition.stats.length > 0 ? (
          <section aria-label="Reach figures">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {edition.stats.map((stat) => (
                <StampStat
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                />
              ))}
            </div>
          </section>
        ) : null}

        <section
          aria-labelledby="archive-photos"
          className="flex flex-col gap-8"
        >
          <h2 id="archive-photos" className="text-h2">
            Photos
          </h2>
          {photos.length > 0 ? (
            <PhotoBoard photos={photos} />
          ) : (
            <EmptyState
              title="Photos coming soon"
              message="We are sorting through the reels. Photos from this edition will appear here."
            />
          )}
        </section>
      </div>
    </>
  );
}
