export default function Loading() {
  return (
    <main className="flex min-h-screen bg-black p-6">
      <section className="grid flex-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <article
            key={index}
            className="h-48 animate-pulse rounded-3xl bg-zinc-900"
          />
        ))}
      </section>
    </main>
  );
}