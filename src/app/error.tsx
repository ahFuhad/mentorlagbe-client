"use client";
import { useEffect } from "react";
import Link from "next/link";
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="status-page">
      <span className="kicker">SOMETHING WENT WRONG</span>
      <h1>
        Let&apos;s get you
        <br />
        <em>back on track.</em>
      </h1>
      <p>
        We couldn&apos;t load this page. Try again, or return to the homepage.
      </p>
      <button className="button button-dark" onClick={() => reset()}>
        Try again
      </button>{" "}
      <Link href="/" className="text-link">
        Back home
      </Link>
    </div>
  );
}
