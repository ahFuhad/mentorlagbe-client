"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ArrowUpRight, Sparkles } from "lucide-react";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/components/auth-provider";
import { toast } from "sonner";
import Link from "next/link";
export default function Pricing() {
  const [busy, setBusy] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  async function checkout() {
    if (!user) {
      router.push("/sign-in");
      return;
    }

    setBusy(true);

    try {
      const result = await api<{
        success: boolean;
        url: string;
        sessionId: string;
      }>("/api/payments/checkout", {
        method: "POST",
        body: JSON.stringify({}),
      });

      if (!result.url) {
        throw new Error("Checkout URL was not returned by the server.");
      }

      window.location.assign(result.url);
    } catch (error: unknown) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page-shell">
      <div className="shell pricing-page">
        <div className="page-intro center">
          <span className="kicker">PLANS THAT GROW WITH YOU</span>
          <h1>
            Start free. Go further
            <br />
            <em>when you&apos;re ready.</em>
          </h1>
          <p>
            Simple membership options for students and tutors. No complicated
            tiers.
          </p>
        </div>
        <div className="pricing-cards">
          <article className="plan-card">
            <span className="plan-label">THE STARTING POINT</span>
            <h3>Free</h3>
            <p>Everything you need to get started.</p>
            <div className="plan-price">
              $0 <small>/ forever</small>
            </div>
            <ul>
              <li>
                <Check />
                Create your account
              </li>
              <li>
                <Check />
                Browse all approved tuitions
              </li>
              <li>
                <Check />
                Apply to learning opportunities
              </li>
              <li>
                <Check />
                Up to 5 student bookmarks
              </li>
              <li>
                <Check />
                Up to 2 tutor listings
              </li>
            </ul>
            <Link href="/sign-up" className="button button-outline full-button">
              Get started free
            </Link>
          </article>
          <article className="plan-card plan-pro">
            <div className="popular-tag">
              <Sparkles size={13} /> MORE POSSIBILITIES
            </div>
            <span className="plan-label">FOR YOUR NEXT CHAPTER</span>
            <h3>Pro</h3>
            <p>More flexibility for your learning journey.</p>
            <div className="plan-price">
              $10 <small>/ student / month</small>
            </div>
            <div className="plan-price secondary-price">
              $15 <small>/ tutor / month</small>
            </div>
            <ul>
              <li>
                <Check />
                Unlimited student bookmarks
              </li>
              <li>
                <Check />
                Unlimited tutor tuition posts
              </li>
              <li>
                <Check />
                Pro member status
              </li>
              <li>
                <Check />
                More room to grow
              </li>
            </ul>
            <button
              onClick={checkout}
              disabled={busy}
              className="button button-lime full-button"
            >
              {busy ? "Preparing checkout…" : "Upgrade to Pro"}{" "}
              <ArrowUpRight size={16} />
            </button>
          </article>
        </div>
        <p className="pricing-footnote">
          Secure checkout powered by Stripe. Your plan is upgraded after payment
          confirmation.
        </p>
      </div>
    </div>
  );
}
