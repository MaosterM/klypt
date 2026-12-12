// Home page: a plain placeholder until the design direction is set (CLAUDE.md step 2)
export default function Home() {
  return (
    <main id="main" className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">klypt</h1>
      {/* Muted text: foreground at 70% stays above 4.5:1 contrast in light and dark mode */}
      <p className="text-lg text-foreground/70">This site is being built.</p>
    </main>
  );
}
