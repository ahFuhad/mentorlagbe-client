import Link from "next/link";
import {
  Search,
  Send,
  GraduationCap,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
export default function HowItWorks() {
  return (
    <div className="page-shell">
      <div className="shell info-page">
        <div className="page-intro">
          <span className="kicker">A CLEARER WAY FORWARD</span>
          <h1>
            Good learning starts
            <br />
            with <em>a good match.</em>
          </h1>
          <p>
            MentorLagbe brings students and tutors together with a
            straightforward, transparent process.
          </p>
        </div>
        <div className="how-grid">
          <article>
            <span>01</span>
            <Search />
            <h2>Explore</h2>
            <p>
              Browse approved tuition opportunities and narrow the search by
              subject, class, learning mode and budget.
            </p>
          </article>
          <article>
            <span>02</span>
            <Send />
            <h2>Apply</h2>
            <p>
              Share your contact details and preferred schedule. Your
              application goes to the tutor managing the listing.
            </p>
          </article>
          <article>
            <span>03</span>
            <GraduationCap />
            <h2>Start learning</h2>
            <p>
              Track your application status and connect with your tutor when
              your application is accepted.
            </p>
          </article>
        </div>
        <div className="trust-panel">
          <ShieldCheck />
          <div>
            <h2>Designed for trust and clarity.</h2>
            <p>
              Every public tuition listing is reviewed by an administrator
              before it appears in the marketplace.
            </p>
          </div>
        </div>
        <Link href="/tuitions" className="button button-dark">
          Find your tuition <ArrowUpRight size={17} />
        </Link>
      </div>
    </div>
  );
}
