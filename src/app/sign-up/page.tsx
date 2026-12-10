"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  ArrowUpRight,
  Eye,
  EyeOff,
  GraduationCap as StudentIcon,
  BriefcaseBusiness,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/components/auth-provider";
import { toast } from "sonner";
import { errorMessage } from "@/lib/api";
export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "tutor">("student");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const router = useRouter();
  const { refresh } = useAuth();
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Use at least 8 characters for your password.");
      return;
    }
    setBusy(true);
    try {
      const signUpWithRole = authClient.signUp.email as unknown as (input: {
        name: string;
        email: string;
        password: string;
        role: "student" | "tutor";
      }) => Promise<{ error?: { message?: string } | null }>;
      const r = await signUpWithRole({ name, email, password, role });
      if (r?.error) throw new Error(r.error.message || "Registration failed");
      await refresh();
      toast.success("Account created. Welcome!");
      router.push("/dashboard");
    } catch (e: unknown) {
      toast.error(errorMessage(e, "Sign up failed"));
    } finally {
      setBusy(false);
    }
  }
  async function signUpWithGoogle() {
  setGoogleBusy(true);

  try {
    const result = await authClient.signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}/dashboard`,
      additionalData: { role },
    });

    if (result?.error) {
      throw new Error(result.error.message || "Google sign-up failed");
    }
  } catch (e: unknown) {
    toast.error(errorMessage(e, "Google sign-up failed"));
    setGoogleBusy(false);
  }
}
  return (
    <div className="auth-page">
      <div className="auth-aside signup-aside">
        <div className="auth-aside-content">
          <span className="kicker kicker-light">YOUR JOURNEY, YOUR WAY</span>
          <h1>
            Learning is
            <br />
            better <em>together.</em>
          </h1>
          <p>
            Join a community built around the people who teach, learn and grow.
          </p>
          <div className="auth-perks">
            <span>✓ Find the right learning fit</span>
            <span>✓ Connect with trusted tutors</span>
            <span>✓ Keep your progress in view</span>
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
          <span className="kicker">GET STARTED</span>
          <h2>Create your account.</h2>
          <p>First, tell us how you&apos;ll use MentorLagbe.</p>
          <div className="role-picker">
            <button
              type="button"
              className={role === "student" ? "selected" : ""}
              onClick={() => setRole("student")}
            >
              <StudentIcon />
              <b>I&apos;m a student</b>
              <small>Find a tutor</small>
            </button>
            <button
              type="button"
              className={role === "tutor" ? "selected" : ""}
              onClick={() => setRole("tutor")}
            >
              <BriefcaseBusiness />
              <b>I&apos;m a tutor</b>
              <small>Teach & mentor</small>
            </button>
          </div>
          <label>
            Full name
            <input
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
            />
          </label>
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
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
              />
              <button type="button" onClick={() => setShow(!show)}>
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>
          <button className="button button-dark full-button" disabled={busy}>
            {busy ? "Creating account…" : "Create free account"}{" "}
            <ArrowUpRight size={16} />
          </button>
          <button
            type="button"
            className="button full-button google-button"
            onClick={signUpWithGoogle}
            disabled={googleBusy || busy}
          >
            {googleBusy
              ? "Connecting to Google..."
              : `Continue with Google as ${role}`}
          </button>
          <div className="auth-switch">
            Already a member? <Link href="/sign-in">Sign in</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
