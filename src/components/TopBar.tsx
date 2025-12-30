export function TitleBar() {
  return (
    <div
      id="titlebar"
      className="h-8 fixed top-0 left-0 w-full bg-secondary text-accent-foreground z-50"
    >
      {/* @ts-ignore */}
      <pear-ctrl></pear-ctrl>
      <div className="flex items-center justify-center h-8 absolute w-full top-0 left-0">
        <h1>Pear Browser</h1>
      </div>
    </div>
  );
}
