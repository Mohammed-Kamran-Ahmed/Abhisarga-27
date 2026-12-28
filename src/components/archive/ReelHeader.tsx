/*
  ReelHeader: dark film-strip header for the archive pages.
  TODO: the plan puts the "Retro Film Reel" video here (silent, 960px, lazy
  loaded with a poster, paused off-screen). Add it when the asset is
  processed; this version is the no-video fallback.
*/

type Props = { eyebrow: string; title: string; children?: React.ReactNode };

export function ReelHeader({ eyebrow, title, children }: Props) {
  return (
    <header className="surface-theatre">
      <div className="film-holes" aria-hidden="true" />
      <div className="container-page flex flex-col items-center gap-4 py-16 text-center">
        <p className="font-ticket text-sm tracking-widest text-gold">
          {eyebrow}
        </p>
        <h1 className="text-display">{title}</h1>
        {children}
      </div>
      <div className="film-holes" aria-hidden="true" />
    </header>
  );
}
