import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-5xl">That page is not in the studio.</h1>
      <p className="mt-4 text-muted">The link may be old, or the project name may have changed.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 text-sm text-foam">
        Back home
      </Link>
    </div>
  );
}
