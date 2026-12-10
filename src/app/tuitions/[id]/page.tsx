"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Wifi,
  ShieldCheck,
} from "lucide-react";
import { api, money, errorMessage } from "@/lib/api";
import { useAuth } from "@/components/auth-provider";
import type { Tuition } from "@/lib/types";
import { toast } from "sonner";
export default function TuitionDetails() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const [item, setItem] = useState<Tuition | null>(null);
  const [busy, setBusy] = useState(true);
  const [phone, setPhone] = useState("");
  const [schedule, setSchedule] = useState("");
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  useEffect(() => {
    api<{ data: Tuition }>(`/api/tuitions/${id}`, {}, false)
      .then((r) => setItem(r.data))
      .catch(() => setItem(null))
      .finally(() => setBusy(false));
  }, [id]);
  async function apply(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      router.push("/sign-in");
      return;
    }
    if (user.role !== "student") {
      toast.error("Only student accounts can apply.");
      return;
    }
    setSending(true);
    try {
      await api("/api/applications", {
        method: "POST",
        body: JSON.stringify({
          tuitionId: id,
          studentPhone: phone,
          preferredSchedule: schedule,
          studentNote: note,
        }),
      });
      toast.success("Application submitted successfully.");
      setPhone("");
      setSchedule("");
      setNote("");
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    } finally {
      setSending(false);
    }
  }
  if (busy)
    return <div className="shell detail-loading">Loading tuition details…</div>;
  if (!item)
    return (
      <div className="shell empty-state">
        <h2>Tuition not found</h2>
        <Link href="/tuitions">Back to browse</Link>
      </div>
    );
  return (
    <div className="page-shell">
      <div className="shell">
        <Link href="/tuitions" className="back-link">
          <ArrowLeft size={16} /> Back to opportunities
        </Link>
        <div className="detail-grid">
          <div>
            <div className="detail-cover">
              <Image
                src={
                  item.bannerImage ||
                  "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200"
                }
                alt={item.title}
                width={1200}
                height={800}
                unoptimized
              />
              <span className="image-tag">{item.mode} learning</span>
            </div>
            <div className="detail-content">
              <span className="kicker">
                {item.subject} / {item.classLevel}
              </span>
              <h1>{item.title}</h1>
              <p className="detail-description">{item.description}</p>
              <div className="detail-facts">
                <div>
                  <MapPin />
                  <span>
                    <small>Location</small>
                    <b>{item.location || "Flexible"}</b>
                  </span>
                </div>
                <div>
                  <CalendarDays />
                  <span>
                    <small>Weekly schedule</small>
                    <b>{item.daysPerWeek} days per week</b>
                  </span>
                </div>
                <div>
                  <Wifi />
                  <span>
                    <small>Learning mode</small>
                    <b>{item.mode}</b>
                  </span>
                </div>
              </div>
              <div className="tutor-profile">
                <span className="profile-large">{item.tutorName?.[0]}</span>
                <div>
                  <small>YOUR POTENTIAL MENTOR</small>
                  <b>{item.tutorName}</b>
                  <span>Verified tuition listing</span>
                </div>
                <ShieldCheck className="green-icon" />
              </div>
            </div>
          </div>
          <aside className="apply-panel">
            <span className="kicker">INVEST IN YOUR GROWTH</span>
            <div className="apply-price">
              {money(item.monthlyFee)}
              <small> / month</small>
            </div>
            <p>For {item.daysPerWeek} learning days every week.</p>
            {user?.role === "student" ? (
              <form onSubmit={apply} className="form-stack">
                <label>
                  Phone number
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                  />
                </label>
                <label>
                  Preferred schedule
                  <input
                    required
                    value={schedule}
                    onChange={(e) => setSchedule(e.target.value)}
                    placeholder="e.g. Sun–Tue, 5 PM"
                  />
                </label>
                <label>
                  What would you like the tutor to know?
                  <textarea
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share your goals or learning needs…"
                  />
                </label>
                <button
                  disabled={sending}
                  className="button button-dark full-button"
                >
                  {sending ? "Submitting…" : "Apply for tuition"}
                </button>
              </form>
            ) : user ? (
              <div className="notice-box">
                Applications are available to student accounts only.
              </div>
            ) : (
              <div className="notice-box">
                Sign in with a student account to apply.
                <Link href="/sign-in">Sign in to continue →</Link>
              </div>
            )}
            <small className="secure-note">
              Your application is sent directly to the tutor.
            </small>
          </aside>
        </div>
      </div>
    </div>
  );
}
