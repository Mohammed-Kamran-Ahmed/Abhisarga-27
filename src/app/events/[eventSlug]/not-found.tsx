import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

/* Shown when notFound() is called for an unknown event slug. */

export default function EventNotFound() {
  return (
    <div className="container-page py-16">
      <EmptyState
        as="h1"
        title="This show is not on the bill"
        message="We could not find that event. It may have moved, or it may not be announced yet."
      >
        <Button href="/events">All events</Button>
      </EmptyState>
    </div>
  );
}
