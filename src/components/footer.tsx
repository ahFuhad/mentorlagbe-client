import Link from "next/link";
import { GraduationCap, ArrowUpRight } from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark">
              <GraduationCap size={21} />
            </span>
            <span>
              mentor<span className="brand-accent">lagbe</span>
              <small>LEARN. GROW. ACHIEVE.</small>
            </span>
          </Link>
          <p className="footer-copy">
            A better way to find the right tutor, build confidence and make
            every learning hour count.
          </p>
          <div className="socials">
            <a href="https://www.facebook.com/" aria-label="Facebook">
              f
            </a>
            <a href="https://www.instagram.com/" aria-label="Instagram">
              ig
            </a>
            <a href="https://x.com/" aria-label="X">
              𝕏
            </a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn">
              in
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <Link href="/tuitions">Find a tutor</Link>
          <Link href="/pricing">Pro plans</Link>
          <Link href="/how-it-works">How it works</Link>
        </div>
        <div>
          <h4>For members</h4>
          <Link href="/sign-up">Create account</Link>
          <Link href="/sign-in">Sign in</Link>
          <Link href="/dashboard/profile">Your profile</Link>
        </div>
        <div>
          <h4>Get in touch</h4>
          <p>hello@mentorlagbe.com</p>
          <p>Dhaka, Bangladesh</p>
          <p>Learning starts with the right connection.</p>
          <Link className="footer-cta" href="/tuitions">
            Explore tuitions <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 MentorLagbe. All rights reserved.</span>
        <span>Made for curious minds.</span>
      </div>
    </footer>
  );
}
