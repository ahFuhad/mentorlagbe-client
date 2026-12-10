import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function NotFound() {
  return (
    <div className="status-page">
      <span className="kicker">404 / PAGE NOT FOUND</span>
      <h1>
        This page took
        <br />
        <em>a different path.</em>
      </h1>
      <p>
        The page you&apos;re looking for may have moved or no longer exists.
      </p>
      <Link href="/" className="button button-dark">
        <ArrowLeft /> Back to home
      </Link>
    </div>
  );
}
