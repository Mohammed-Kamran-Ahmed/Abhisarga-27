/*
  src/app/template.tsx
  Owner: D2 (foundation).
  250ms projector-flicker fade on route changes (under 300ms, disabled on reduced motion).
*/

export default function RootTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="animate-flicker-in motion-reduce:animate-none">
      {children}
    </div>
  );
}
