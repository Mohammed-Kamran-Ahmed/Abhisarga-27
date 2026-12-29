import Image from "next/image";
import type { Guest } from "@/lib/schemas/community";

/*
  GuestRow: previous guest talk speakers, each in a box with a circle for
  their photo. Five in a single row from 1024px up; wraps on smaller screens.
  Without a photo the circle shows the speaker's initials. Add a photo only
  with the speaker's permission (Guest.photo in src/data/guest-data.ts).
*/

function initials(name: string): string {
  const parts = name
    .replace(/\b(Dr|Mr|Ms|Mrs|Prof)\.?\s/gi, "")
    .split(/\s+/)
    .filter(Boolean);
  return parts
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export function GuestRow({ guests }: { guests: Guest[] }) {
  return (
    <ul className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {guests.map((guest) => (
        <li
          key={guest.id}
          className="flex flex-col items-center gap-3 rounded-sm border border-cream/20 p-4 text-center"
        >
          {guest.photo ? (
            <Image
              src={guest.photo.src}
              alt={guest.photo.alt}
              width={guest.photo.width}
              height={guest.photo.height}
              className="size-24 rounded-full object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex size-24 items-center justify-center rounded-full bg-brown font-heading text-2xl text-cream"
            >
              {initials(guest.name)}
            </div>
          )}
          <p className="font-heading text-lg leading-tight text-cream">
            {guest.name}
          </p>
          <p className="text-sm">{guest.title}</p>
        </li>
      ))}
    </ul>
  );
}
