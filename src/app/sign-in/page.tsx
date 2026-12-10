"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, GraduationCap, Eye, EyeOff } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/components/auth-provider";
import { toast } from "sonner";
import { errorMessage } from "@/lib/api";
export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const router = useRouter();
  const { refresh } = useAuth();
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await authClient.signIn.email({
        email,
        password,
      });
      if (r?.error) throw new Error(r.error.message || "Unable to sign in");
      await refresh();
      toast.success("Welcome back.");
      router.push("/dashboard");
    } catch (e: unknown) {
      toast.error(errorMessage(e, "Sign in failed"));
    } finally {
      setBusy(false);
    }
  }
  async function signInWithGoogle() {
    setGoogleBusy(true);
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/dashboard`,
      });

      if (result?.error) {
        throw new Error(result.error.message || "Google sign-in failed");
      }
    } catch (e: unknown) {
      toast.error(errorMessage(e, "Google sign-in failed"));
      setGoogleBusy(false);
    }
  }
  return (
    <div className="auth-page">
      <div className="auth-aside">
        <div className="auth-aside-content">
          <span className="kicker kicker-light">WELCOME BACK</span>
          <h1>
            Your next
            <br />
            <em>breakthrough</em>
            <br />
            starts here.
          </h1>
          <p>Pick up where you left off. Your learning journey is waiting.</p>
          <div className="auth-quote">
            “The beautiful thing about learning is that no one can take it away
            from you.”<small>— B.B. King</small>
          </div>
        </div>
      </div>
      <div className="auth-main">
        <form className="auth-form" onSubmit={submit}>
          <Link href="/" className="brand auth-brand">
            <span className="brand-mark">
              <GraduationCap />
            </span>
            <span>
              mentor<span className="brand-accent">lagbe</span>
              <small>LEARN. GROW. ACHIEVE.</small>
            </span>
          </Link>
          <span className="kicker">YOUR LEARNING SPACE</span>
          <h2>Welcome back.</h2>
          <p>Sign in to continue to your account.</p>
          <label>
            Email address
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <div className="password-wrap">
              <input
                type={show ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              <button type="button" onClick={() => setShow(!show)}>
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>

          <button className="button button-dark full-button" disabled={busy}>
            {busy ? "Signing in…" : "Sign in to MentorLagbe"}{" "}
            <ArrowUpRight size={16} />
          </button>

          <button
            type="button"
            className="button full-button google-button"
            onClick={signInWithGoogle}
            disabled={googleBusy}
          >
            {googleBusy ? "Connecting to Google..." : "Continue with Google"}
          </button>

          <div className="auth-switch">
            New to MentorLagbe? <Link href="/sign-up">Create an account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
