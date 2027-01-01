/** "Nunes" plus the orange square. Put it inside a link or element with the `marca` class. */
export function Wordmark({ name }: { name: string }) {
  return (
    <>
      {name}
      <i aria-hidden="true" />
    </>
  );
}
