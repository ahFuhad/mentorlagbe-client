import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  Users,
  ShieldCheck,
  Sparkles,
  Search,
} from "lucide-react";
import TuitionCard from "@/components/tuition-card";
import SectionHeading from "@/components/section-heading";
import type { Tuition } from "@/lib/types";
const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
async function featured(): Promise<Tuition[]> {
  try {
    const r = await fetch(`${BASE}/api/tuitions?limit=6&page=1`, {
      next: { revalidate: 60 },
    });
    const j = await r.json();
    return (j.data || []).slice(0, 6);
  } catch {
    return [];
  }
}
export default async function Home() {
  const items = await featured();
  return (
    <>
      <section className="hero">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="hero-pill">
              <span className="pulse-dot" /> A smarter way to learn in
              Bangladesh
            </div>
            <h1>
              Find the right mentor.
              <br />
              <em>Become more.</em>
            </h1>
            <p className="hero-lead">
              Great learning begins with the right connection. Discover trusted
              tutors and mentorship that move you forward.
            </p>
            <div className="hero-actions">
              <Link href="/tuitions" className="button button-lime">
                Explore tuitions <ArrowUpRight size={17} />
              </Link>
              <Link href="/how-it-works" className="text-link">
                See how it works <ArrowRight size={16} />
              </Link>
            </div>
            <div className="hero-trust">
              <div className="avatar-stack">
                <span>R</span>
                <span>A</span>
                <span>S</span>
                <span>M</span>
              </div>
              <div>
                <div className="stars">★★★★★</div>
                <small>Built around better learning</small>
              </div>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-photo">
              <Image
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1100"
                alt="Students learning together"
                width={1100}
                height={800}
                priority
                unoptimized
              />
            </div>
            <div className="floating-note note-top">
              <span className="note-icon">
                <ShieldCheck size={18} />
              </span>
              <div>
                <b>Trusted connections</b>
                <small>Learn with confidence</small>
              </div>
            </div>
            <div className="floating-note note-bottom">
              <div className="note-number">01</div>
              <div>
                <b>Your next chapter</b>
                <small>Starts with one search</small>
              </div>
            </div>
            <div className="hero-stamp">
              <span>LEARN</span>
              <span>WITH</span>
              <b>PURPOSE</b>
            </div>
          </div>
        </div>
        <div className="shell hero-bottom">
          <span>FIND SUPPORT IN</span>
          <b>Mathematics</b>
          <b>Science</b>
          <b>Languages</b>
          <b>Technology</b>
          <b>Admission prep</b>
        </div>
      </section>
      <section className="stats-strip">
        <div className="shell stats-grid">
          <div>
            <strong>01</strong>
            <span>One place to find your mentor</span>
          </div>
          <div>
            <strong>02</strong>
            <span>Flexible online & offline learning</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Clear plans, no hidden steps</span>
          </div>
          <div>
            <strong>04</strong>
            <span>Learning built around you</span>
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="section-top">
          <SectionHeading
            kicker="A GOOD PLACE TO START"
            title="Learning opportunities, picked for you."
            description="Explore active tuition listings from tutors ready to help you make progress."
          />
          {/* server section */}
          <Link className="text-link desktop-only" href="/tuitions">
            Browse all tuitions <ArrowUpRight size={16} />
          </Link>
        </div>
        {items.length ? (
          <div className="tuition-grid">
            {items.map((item) => (
              <TuitionCard key={item._id} item={item} />
            ))}
          </div>
        ) : (
          <div className="empty-inline">
            <BookOpen size={24} />
            <p>New learning opportunities are on their way.</p>
            <Link href="/tuitions">
              Explore all listings <ArrowRight size={15} />
            </Link>
          </div>
        )}
        <div className="mobile-center">
          <Link className="button button-outline" href="/tuitions">
            Browse all tuitions <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="section section-soft">
        <div className="shell">
          <SectionHeading
            kicker="SIMPLE BY DESIGN"
            title="Your next learning chapter, in three steps."
            description="From discovery to your first session, MentorLagbe keeps the journey clear."
            align="center"
          />
          <div className="steps-grid">
            <div className="step-card">
              <span className="step-index">01 / DISCOVER</span>
              <div className="step-icon">
                <Search />
              </div>
              <h3>Find your fit</h3>
              <p>
                Search by subject, class, learning mode and monthly budget to
                find a tuition that feels right.
              </p>
            </div>
            <div className="step-card featured-step">
              <span className="step-index">02 / CONNECT</span>
              <div className="step-icon">
                <Users />
              </div>
              <h3>Make the connection</h3>
              <p>
                Explore tutor details and send your application with your
                preferred schedule and goals.
              </p>
            </div>
            <div className="step-card">
              <span className="step-index">03 / GROW</span>
              <div className="step-icon">
                <Sparkles />
              </div>
              <h3>Make progress</h3>
              <p>
                Track your application and get started with focused,
                personalized learning.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="subjects-intro">
          <SectionHeading
            kicker="EXPLORE YOUR INTERESTS"
            title="A subject for every ambition."
            description="Find support for school, exams, new skills and everything in between."
          />
        </div>
        <div className="subject-grid">
          <Link href="/tuitions?subject=Mathematics">
            <span>01</span>
            <b>Mathematics</b>
            <small>Build strong foundations</small>
            <ArrowUpRight />
          </Link>
          <Link href="/tuitions?subject=Physics">
            <span>02</span>
            <b>Physics & Science</b>
            <small>Understand how things work</small>
            <ArrowUpRight />
          </Link>
          <Link href="/tuitions?subject=Programming">
            <span>03</span>
            <b>Programming</b>
            <small>Turn curiosity into skills</small>
            <ArrowUpRight />
          </Link>
          <Link href="/tuitions?subject=IELTS">
            <span>04</span>
            <b>English & IELTS</b>
            <small>Communicate with confidence</small>
            <ArrowUpRight />
          </Link>
        </div>
      </section>
      <section className="pricing-band">
        <div className="shell pricing-band-inner">
          <div>
            <span className="kicker kicker-light">MORE ROOM TO GROW</span>
            <h2>
              Make learning work
              <br />
              better for you.
            </h2>
            <p>
              Start free. Upgrade when you&apos;re ready for more flexibility
              and opportunity.
            </p>
            <Link href="/pricing" className="button button-lime">
              Explore membership <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="pricing-mini">
            <div>
              <span>STUDENT PRO</span>
              <strong>
                $10<small>/ month</small>
              </strong>
              <p>Save more opportunities and stay organized.</p>
            </div>
            <div>
              <span>TUTOR PRO</span>
              <strong>
                $15<small>/ month</small>
              </strong>
              <p>Post without limits and grow your reach.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section shell final-cta">
        <div>
          <span className="kicker">THE NEXT STEP IS YOURS</span>
          <h2>
            Ready to find your
            <br />
            <em>learning match?</em>
          </h2>
        </div>
        <Link href="/sign-up" className="button button-dark">
          Join MentorLagbe <ArrowUpRight size={17} />
        </Link>
      </section>
    </>
  );
}
