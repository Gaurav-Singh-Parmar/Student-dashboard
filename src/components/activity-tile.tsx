export default function ActivityTile() {
  return (
    <article className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="mb-4 text-xl font-semibold">
        Activity
      </h2>

      <section className="grid grid-cols-7 gap-2">
        {Array.from({ length: 35 }).map((_, i) => (
          <span
            key={i}
            className="h-4 w-4 rounded bg-zinc-700"
          />
        ))}
      </section>
    </article>
  );
}
