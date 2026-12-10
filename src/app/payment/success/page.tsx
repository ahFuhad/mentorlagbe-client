"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

type VerifyResponse = {
  success: boolean;
  paid: boolean;
  plan?: string;
};

export default function Success() {
  const [status, setStatus] = useState<
    "checking" | "paid" | "unpaid" | "error"
  >("checking");
  const [message, setMessage] = useState(
    "Please wait while we verify your Stripe payment.",
  );

  useEffect(() => {
    let cancelled = false;

    async function verifyPayment() {
      const sessionId = new URLSearchParams(window.location.search).get(
        "session_id",
      );

      if (!sessionId) {
        setStatus("error");
        setMessage("Stripe checkout session ID is missing.");
        return;
      }

      try {
        const result = await api<VerifyResponse>(
          `/api/payments/verify/${encodeURIComponent(sessionId)}`,
        );

        if (cancelled) return;

        if (result.paid && result.plan === "pro") {
          setStatus("paid");
          setMessage(
            "Your payment is verified and your Pro membership is active.",
          );
        } else {
          setStatus("unpaid");
          setMessage(
            "Stripe has not confirmed your payment yet. Please wait a moment and try again.",
          );
        }
      } catch (error) {
        if (cancelled) return;

        setStatus("error");
        setMessage(
          error instanceof Error
            ? error.message
            : "Unable to verify your payment.",
        );
      }
    }

    verifyPayment();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="status-page">
      <div className="status-icon success">
        {status === "checking" ? (
          <Loader2 className="animate-spin" />
        ) : (
          <CheckCircle2 />
        )}
      </div>

      <span className="kicker">
        {status === "checking"
          ? "VERIFYING PAYMENT"
          : status === "paid"
            ? "PAYMENT VERIFIED"
            : "PAYMENT NOT CONFIRMED"}
      </span>

      <h1>
        {status === "checking"
          ? "Checking your payment."
          : status === "paid"
            ? "You're now Pro!"
            : "Let's check your payment."}
      </h1>

      <p>{message}</p>

      {status === "unpaid" && (
        <button
          className="button button-dark"
          onClick={() => window.location.reload()}
        >
          Try verification again
        </button>
      )}

      <Link href="/dashboard" className="button button-dark">
        Go to dashboard <ArrowUpRight />
      </Link>
    </div>
  );
}
