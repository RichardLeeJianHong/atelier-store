import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main
      id="main"
      className="container-page section-y flex flex-1 flex-col items-center justify-center text-center"
    >
      <p className="type-label text-ink-muted">Not found</p>
      <h1 className="type-headline mt-4">This piece is no longer available</h1>
      <p className="mt-4 max-w-md text-ink-muted">
        It may have sold out or moved. Explore the latest arrivals instead.
      </p>
      <Link href="/" className="btn btn-primary mt-10">
        Back to the store
      </Link>
    </main>
  );
}
