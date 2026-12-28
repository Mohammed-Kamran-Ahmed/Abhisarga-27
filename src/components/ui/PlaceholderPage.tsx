import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";

/*
  PlaceholderPage: themed "Coming soon" page for /members, /faq and /merch.
  One headline, one plain sentence, one action.
*/

type Props = {
  title: string;
  message?: string;
  action?: { label: string; href: string };
};

export function PlaceholderPage({
  title,
  message = "This page is being prepared and will be ready soon.",
  action = { label: "Back to home", href: "/" },
}: Props) {
  return (
    <div className="container-page flex min-h-[60dvh] flex-col items-center justify-center gap-8 py-16 text-center">
      <div className="rounded-sm bg-paper-light p-2" aria-hidden="true">
        <Image src="/media/phoenix-still.webp" alt="" width={160} height={160} className="h-40 w-40 object-contain" />
      </div>
      <MarqueeHeading as="h1">{title}</MarqueeHeading>
      <p className="measure text-body">{message}</p>
      <Button href={action.href}>{action.label}</Button>
    </div>
  );
}
