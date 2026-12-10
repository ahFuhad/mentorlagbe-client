import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";
export default function Cancel() {
  return (
    <div className="status-page">
      <div className="status-icon">
        <RefreshCw />
      </div>
      <span className="kicker">CHECKOUT CANCELLED</span>
      <h1>No worries.</h1>
      <p>
        Your checkout was cancelled and no subscription was started. You can
        come back whenever you&apos;re ready.
      </p>
      <Link href="/pricing" className="button button-dark">
        <ArrowLeft /> Back to plans
      </Link>
    </div>
  );
}
