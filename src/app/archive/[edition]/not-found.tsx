import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

/* Shown when notFound() is called for an unknown edition. */

export default function EditionNotFound() {
  return (
    <div className="container-page py-16">
      <EmptyState
        as="h1"
        title="That reel was never archived"
        message="We could not find that edition. Try the archive to see the editions we have."
      >
        <Button href="/archive">Archive</Button>
      </EmptyState>
    </div>
  );
}
