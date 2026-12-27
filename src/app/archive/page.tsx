import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ReelHeader } from "@/components/archive/ReelHeader";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { getEditions } from "@/lib/repo/archive";

export const metadata: Metadata = {
  title: "Archive",
  description:
    "Photos and highlights from past editions of Abhisarga, the techno-cultural fest of IIIT Sri City.",
  alternates: { canonical: "/archive" },
};

export default async function ArchivePage() {
  const editions = await getEditions();

  return (
    <>
      <ReelHeader eyebrow="PAST EDITIONS" title="Archive">
        <p className="measure text-body">
          Photos and highlights from earlier editions of Abhisarga.
        </p>
      </ReelHeader>

      <div className="container-page py-16">
        {editions.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {editions.map((edition) => (
              <li key={edition.year}>
                <article className="relative flex h-full flex-col overflow-hidden rounded-sm border border-brown/30 bg-paper-light shadow-[0_2px_0_var(--color-brown)] hover-lift has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-maroon">
                  <div className="img-zoom relative aspect-[4/3] w-full">
                    <Image
                      src={edition.cover.src}
                      alt={edition.cover.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-2 p-5">
                    <h2 className="text-2xl">
                      <Link
                        href={`/archive/${edition.year}`}
                        className="after:absolute after:inset-0 hover:underline"
                      >
                        {edition.title}
                      </Link>
                    </h2>
                    <p>{edition.summary}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title="The reels are being restored"
            message="Past editions will appear here soon."
          >
            <Button href="/">Back to home</Button>
          </EmptyState>
        )}
      </div>
    </>
  );
}
