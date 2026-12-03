import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <p className="text-xs tracking-[0.18em] text-muted uppercase">404</p>
        <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight">This page is not on the site.</h1>
        <Link href="/" className="mt-8 inline-flex text-sm text-red hover:underline">
          Back home
        </Link>
      </div>
    </main>
  );
}
