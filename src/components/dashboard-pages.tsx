"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  BookOpen,
  Users,
  Clock,
  CheckCircle2,
  Plus,
  Wallet,
  Trash2,
  Power,
  Check,
  X,
} from "lucide-react";
import { api, money, dateLabel, errorMessage } from "@/lib/api";
import { toast } from "sonner";
import type {
  Tuition,
  Application,
  User,
  DashboardStats,
  TuitionFormValues,
  ProfileFormValues,
  PaymentRecord,
  ApiListResponse,
} from "@/lib/types";
import { useAuth } from "./auth-provider";

function Head({
  kicker,
  title,
  desc,
  action,
}: {
  kicker: string;
  title: string;
  desc: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="dash-page-head">
      <div>
        <span className="kicker">{kicker}</span>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
      {action}
    </div>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
  detail,
}: {
  label: string;
  value: string | number | null | undefined;
  icon: LucideIcon;
  detail: string;
}) {
  return (
    <div className="stat-card">
      <span className="stat-icon">
        <Icon size={19} />
      </span>
      <small>{label}</small>
      <strong>{value ?? "—"}</strong>
      <p>{detail}</p>
    </div>
  );
}

export function RoleOverview({
  role,
}: {
  role: "student" | "tutor" | "admin";
}) {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardStats>({});

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      try {
        const result = await api<{
          success: boolean;
          data: DashboardStats;
        }>("/api/dashboard/stats");

        if (active && result.success) {
          setData(result.data);
        }
      } catch (error) {
        console.error("Failed to load dashboard statistics:", error);
      }
    };

    loadStats();

    const handleFocus = () => {
      loadStats();
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        loadStats();
      }
    };

    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      active = false;
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [role]);

  const stats: {
    label: string;
    value: string | number | undefined;
    icon: LucideIcon;
    detail: string;
  }[] =
    role === "student"
      ? [
          {
            label: "Applications",
            value: data.totalApplied ?? 0,
            icon: BookOpen,
            detail: "Your submitted applications",
          },
          {
            label: "Accepted",
            value: data.accepted ?? 0,
            icon: CheckCircle2,
            detail: "Ready to move forward",
          },
          {
            label: "Pending",
            value: data.pending ?? 0,
            icon: Clock,
            detail: "Awaiting tutor response",
          },
          {
            label: "Current plan",
            value: user?.plan === "pro" ? "Pro" : "Free",
            icon: Wallet,
            detail: "Your membership",
          },
        ]
      : role === "tutor"
        ? [
            {
              label: "Tuition posts",
              value: data.totalTuitions ?? 0,
              icon: BookOpen,
              detail: "Your learning listings",
            },
            {
              label: "Approved",
              value: data.activeApproved ?? 0,
              icon: CheckCircle2,
              detail: "Visible to students",
            },
            {
              label: "Applicants",
              value: data.applicants ?? 0,
              icon: Users,
              detail: "Students interested",
            },
            {
              label: "Current plan",
              value: user?.plan === "pro" ? "Pro" : "Free",
              icon: Wallet,
              detail: "Your membership",
            },
          ]
        : [
            {
              label: "Total users",
              value: data.users ?? 0,
              icon: Users,
              detail: "Registered members",
            },
            {
              label: "Tutors",
              value: data.tutors ?? 0,
              icon: BookOpen,
              detail: "Teaching members",
            },
            {
              label: "Pending tuitions",
              value: data.pendingTuitions ?? 0,
              icon: Clock,
              detail: "Awaiting review",
            },
            {
              label: "Revenue",
              value: data.revenue !== undefined ? `$${data.revenue}` : "—",
              icon: Wallet,
              detail: "Stripe payments",
            },
          ];

  return (
    <>
      <Head
        kicker={`${role.toUpperCase()} WORKSPACE`}
        title={`Good to see you, ${user?.name?.split(" ")[0] || "there"}.`}
        desc="Here's what's happening in your MentorLagbe workspace."
        action={
          <Link href="/pricing" className="button button-dark">
            Explore Pro <ArrowUpRight size={16} />
          </Link>
        }
      />

      <div className="stats-cards">
        {stats.map(({ label, value, icon, detail }) => (
          <Stat
            key={label}
            label={label}
            value={value}
            icon={icon}
            detail={detail}
          />
        ))}
      </div>

      <div className="dash-welcome">
        <div>
          <span className="kicker">A LITTLE PROGRESS ADDS UP</span>
          <h2>Keep your momentum going.</h2>
          <p>
            Explore your workspace and take the next step in your learning
            journey.
          </p>

          <Link
            href={
              role === "tutor"
                ? "/dashboard/tutor/post-tuition"
                : role === "student"
                  ? "/tuitions"
                  : "/dashboard/admin/tuitions"
            }
            className="button button-lime"
          >
            {role === "tutor"
              ? "Post a tuition"
              : role === "student"
                ? "Explore tuitions"
                : "Review listings"}{" "}
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="welcome-graphic">
          <GraduationGraphic />
        </div>
      </div>
    </>
  );
}

function GraduationGraphic() {
  return (
    <div className="graphic-circle">
      <BookOpen size={58} />
      <span>
        LEARN
        <br />
        MORE
      </span>
    </div>
  );
}

export function MyTuitions() {
  const [items, setItems] = useState<Tuition[]>([]);

  const load = useCallback(async () => {
    try {
      const r = await api<ApiListResponse<Tuition>>("/api/tuitions/mine");
      setItems(r.data || []);
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function fetchTuitions() {
      try {
        const r = await api<ApiListResponse<Tuition>>("/api/tuitions/mine");

        if (!cancelled) {
          setItems(r.data || []);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          toast.error(errorMessage(e));
        }
      }
    }

    void fetchTuitions();

    return () => {
      cancelled = true;
    };
  }, []);

  async function toggle(id: string) {
    try {
      await api(`/api/tuitions/${id}/toggle`, { method: "PATCH" });
      toast.success("Listing status updated");
      load();
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this tuition and its applications?")) return;

    try {
      await api(`/api/tuitions/${id}`, { method: "DELETE" });
      toast.success("Tuition deleted");
      load();
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    }
  }

  return (
    <>
      <Head
        kicker="YOUR LISTINGS"
        title="My tuitions"
        desc="Manage your tuition posts, visibility and approval status."
        action={
          <Link
            href="/dashboard/tutor/post-tuition"
            className="button button-dark"
          >
            <Plus size={16} /> Post tuition
          </Link>
        }
      />

      <div className="data-list">
        {items.map((x) => (
          <article className="data-row" key={x._id}>
            <Image
              src={
                x.bannerImage ||
                "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=200"
              }
              alt={x.title}
              width={96}
              height={72}
              unoptimized
            />

            <div className="data-main">
              <b>{x.title}</b>
              <small>
                {x.subject} · {x.classLevel} · {money(x.monthlyFee)}
              </small>
            </div>

            <span className={`status status-${x.approvalStatus}`}>
              {x.approvalStatus}
            </span>

            <span
              className={
                x.isActive ? "status status-approved" : "status status-rejected"
              }
            >
              {x.isActive ? "Active" : "Closed"}
            </span>

            <div className="row-actions">
              <button onClick={() => toggle(x._id)} title="Toggle active">
                <Power size={16} />
              </button>
              <button onClick={() => remove(x._id)} title="Delete">
                <Trash2 size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {!items.length && (
        <div className="empty-state">
          <BookOpen />
          <h3>No tuition posts yet</h3>
          <p>Create your first listing and connect with students.</p>
          <Link
            className="button button-dark"
            href="/dashboard/tutor/post-tuition"
          >
            Post a tuition
          </Link>
        </div>
      )}
    </>
  );
}

export function PostTuition() {
  const [busy, setBusy] = useState(false);
  const [image, setImage] = useState("");
  const router = useRouter();

  const [form, setForm] = useState<TuitionFormValues>({
    title: "",
    subject: "",
    classLevel: "",
    mode: "Online",
    location: "",
    monthlyFee: "",
    daysPerWeek: "3",
    description: "",
  });

  const update = <K extends keyof TuitionFormValues>(
    key: K,
    value: TuitionFormValues[K],
  ) => setForm((current) => ({ ...current, [key]: value }));

  async function upload(file: File) {
    const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

    if (!key) {
      toast.error("Add NEXT_PUBLIC_IMGBB_API_KEY to .env.local first.");
      return;
    }

    const body = new FormData();
    body.append("image", file);

    try {
      const r = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
        method: "POST",
        body,
      });

      const j = await r.json();

      if (!j.success) throw new Error("Image upload failed");

      setImage(j.data.url);
      toast.success("Banner uploaded");
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);

    try {
      await api("/api/tuitions", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          monthlyFee: Number(form.monthlyFee),
          daysPerWeek: Number(form.daysPerWeek),
          bannerImage: image,
        }),
      });

      toast.success("Tuition submitted for admin approval");
      router.push("/dashboard/tutor/my-tuitions");
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Head
        kicker="CREATE AN OPPORTUNITY"
        title="Post a tuition"
        desc="Share the details students need to find the right learning fit."
      />

      <form className="dash-form" onSubmit={submit}>
        <div className="form-grid">
          <label>
            Tuition title
            <input
              required
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. HSC Mathematics preparation"
            />
          </label>

          <label>
            Subject
            <input
              required
              value={form.subject}
              onChange={(e) => update("subject", e.target.value)}
              placeholder="Mathematics"
            />
          </label>

          <label>
            Class level
            <input
              required
              value={form.classLevel}
              onChange={(e) => update("classLevel", e.target.value)}
              placeholder="Class 11-12"
            />
          </label>

          <label>
            Learning mode
            <select
              value={form.mode}
              onChange={(e) =>
                update("mode", e.target.value as TuitionFormValues["mode"])
              }
            >
              <option>Online</option>
              <option>Offline</option>
            </select>
          </label>

          <label>
            Location
            <input
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder="Dhanmondi, Dhaka"
            />
          </label>

          <label>
            Monthly fee (BDT)
            <input
              required
              type="number"
              min="1"
              value={form.monthlyFee}
              onChange={(e) => update("monthlyFee", e.target.value)}
            />
          </label>

          <label>
            Days per week
            <input
              required
              type="number"
              min="1"
              max="7"
              value={form.daysPerWeek}
              onChange={(e) => update("daysPerWeek", e.target.value)}
            />
          </label>

          <label className="full-field">
            Description
            <textarea
              required
              rows={5}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Describe the topics, approach and learning outcomes…"
            />
          </label>

          <label className="full-field">
            Banner image
            <input
              type="file"
              accept="image/*"
              onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
            />
            {image && (
              <Image
                className="upload-preview"
                src={image}
                alt="Uploaded banner"
                width={640}
                height={360}
                unoptimized
              />
            )}
          </label>
        </div>

        <button className="button button-dark" disabled={busy}>
          {busy ? "Submitting…" : "Submit for approval"}{" "}
          <ArrowUpRight size={16} />
        </button>
      </form>
    </>
  );
}

export function ApplicationsList({ kind }: { kind: "student" | "tutor" }) {
  const [items, setItems] = useState<Application[]>([]);

  const load = useCallback(async () => {
    try {
      const r = await api<ApiListResponse<Application>>(
        kind === "student"
          ? "/api/applications/mine"
          : "/api/applications/tutor",
      );

      setItems(r.data || []);
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    }
  }, [kind]);

  useEffect(() => {
    let cancelled = false;

    async function fetchApplications() {
      try {
        const r = await api<ApiListResponse<Application>>(
          kind === "student"
            ? "/api/applications/mine"
            : "/api/applications/tutor",
        );

        if (!cancelled) {
          setItems(r.data || []);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          toast.error(errorMessage(e));
        }
      }
    }

    void fetchApplications();

    return () => {
      cancelled = true;
    };
  }, [kind]);

  async function act(id: string, status: string) {
    try {
      await api(`/api/applications/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      toast.success("Application updated");
      load();
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    }
  }

  async function remove(id: string) {
    if (!confirm("Cancel this application?")) return;

    try {
      await api(`/api/applications/${id}`, { method: "DELETE" });
      toast.success("Application cancelled");
      load();
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    }
  }

  return (
    <>
      <Head
        kicker={
          kind === "student" ? "YOUR LEARNING JOURNEY" : "STUDENT CONNECTIONS"
        }
        title={kind === "student" ? "My applications" : "Manage applicants"}
        desc={
          kind === "student"
            ? "Track the status of every tuition you've applied for."
            : "Review student applications and respond to interested learners."
        }
      />

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{kind === "student" ? "Tuition" : "Student"}</th>
              <th>Details</th>
              <th>Schedule</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {items.map((x) => (
              <tr key={x._id}>
                <td>
                  <b>{kind === "student" ? x.tuitionTitle : x.studentName}</b>
                  <small>
                    {kind === "student" ? x.tutorEmail : x.studentEmail}
                  </small>
                </td>

                <td>
                  {kind === "student" ? money(x.monthlyFee) : x.tuitionTitle}
                </td>

                <td>{x.preferredSchedule || "—"}</td>

                <td>
                  <span className={`status status-${x.status}`}>
                    {x.status}
                  </span>
                </td>

                <td>
                  {kind === "student" ? (
                    x.status === "pending" ? (
                      <button
                        className="table-action danger"
                        onClick={() => remove(x._id)}
                      >
                        Cancel
                      </button>
                    ) : (
                      "—"
                    )
                  ) : (
                    <div className="row-actions">
                      <button
                        onClick={() => act(x._id, "accepted")}
                        title="Accept"
                      >
                        <Check />
                      </button>

                      <button
                        onClick={() => act(x._id, "rejected")}
                        title="Reject"
                      >
                        <X />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!items.length && (
        <div className="empty-state">
          <ClipboardIcon />
          <h3>No applications to show</h3>
          <p>New activity will appear here.</p>
        </div>
      )}
    </>
  );
}

function ClipboardIcon() {
  return <BookOpen />;
}

export function AdminTuitions() {
  const [items, setItems] = useState<Tuition[]>([]);

  const load = useCallback(async () => {
    try {
      const r = await api<ApiListResponse<Tuition>>(
        "/api/tuitions/admin/pending",
      );

      setItems(r.data || []);
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function fetchPendingTuitions() {
      try {
        const r = await api<ApiListResponse<Tuition>>(
          "/api/tuitions/admin/pending",
        );

        if (!cancelled) {
          setItems(r.data || []);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          toast.error(errorMessage(e));
        }
      }
    }

    void fetchPendingTuitions();

    return () => {
      cancelled = true;
    };
  }, []);

  async function review(id: string, status: string) {
    try {
      await api(`/api/tuitions/admin/${id}/review`, {
        method: "PATCH",
        body: JSON.stringify({ approvalStatus: status }),
      });

      toast.success(`Tuition ${status}`);
      load();
    } catch (e: unknown) {
      toast.error(errorMessage(e));
    }
  }

  return (
    <>
      <Head
        kicker="MODERATION"
        title="Tuition approvals"
        desc="Review submitted tuition listings before they become public."
      />

      <div className="data-list">
        {items.map((x) => (
          <article className="data-row" key={x._id}>
            {x.bannerImage ? (
              <Image
                src={x.bannerImage}
                alt={x.title}
                width={96}
                height={72}
                unoptimized
              />
            ) : null}

            <div className="data-main">
              <b>{x.title}</b>
              <small>
                {x.tutorName} · {x.tutorEmail} · {x.subject}
              </small>
            </div>

            <span className="status status-pending">Pending</span>

            <div className="row-actions">
              <button onClick={() => review(x._id, "approved")} title="Approve">
                <Check />
              </button>

              <button onClick={() => review(x._id, "rejected")} title="Reject">
                <X />
              </button>
            </div>
          </article>
        ))}
      </div>

      {!items.length && (
        <div className="empty-state">
          <CheckCircle2 />
          <h3>You&apos;re all caught up</h3>
          <p>No tuition posts are waiting for review.</p>
        </div>
      )}
    </>
  );
}

export function AdminUsers() {
  const [items, setItems] = useState<User[]>([]);

  useEffect(() => {
    api<ApiListResponse<User>>("/api/admin/users")
      .then((r: ApiListResponse<User>) => setItems(r.data || []))
      .catch((error: unknown) => toast.error(errorMessage(error)));
  }, []);

  return (
    <>
      <Head
        kicker="PEOPLE & PERMISSIONS"
        title="Manage users"
        desc="Review the members and roles across MentorLagbe."
      />

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th>Email</th>
              <th>Role</th>
              <th>Plan</th>
            </tr>
          </thead>

          <tbody>
            {items.map((u) => (
              <tr key={u._id || u.email}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.plan || "free"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function AdminTransactions() {
  const [items, setItems] = useState<PaymentRecord[]>([]);

  useEffect(() => {
    api<ApiListResponse<PaymentRecord>>("/api/admin/payments")
      .then((r: ApiListResponse<PaymentRecord>) => setItems(r.data || []))
      .catch((error: unknown) => toast.error(errorMessage(error)));
  }, []);

  return (
    <>
      <Head
        kicker="PAYMENT ACTIVITY"
        title="Transactions"
        desc="A record of Pro plan payments across the platform."
      />

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th>Plan</th>
              <th>Amount</th>
              <th>Transaction</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {items.map((x) => (
              <tr key={x._id}>
                <td>
                  {x.userName}
                  <small>{x.userEmail}</small>
                </td>

                <td>{x.planName}</td>

                <td>
                  {x.currency || "USD"} {x.amount}
                </td>

                <td>{x.transactionId}</td>
                <td>{dateLabel(x.paidAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function Bookmarks() {
  const [items, setItems] = useState<Tuition[]>([]);

  useEffect(() => {
    api<ApiListResponse<Tuition>>("/api/bookmarks")
      .then((r: ApiListResponse<Tuition>) => setItems(r.data || []))
      .catch((error: unknown) => toast.error(errorMessage(error)));
  }, []);

  return (
    <>
      <Head
        kicker="YOUR SHORTLIST"
        title="Saved tuitions"
        desc="Keep promising learning opportunities close at hand."
      />

      <div className="tuition-grid">
        {items.map((x) => (
          <div key={x._id}>
            <TuitionCardLocal item={x} />
          </div>
        ))}
      </div>
    </>
  );
}

function TuitionCardLocal({ item }: { item: Tuition }) {
  return (
    <Link href={`/tuitions/${item._id}`} className="data-row">
      <b>{item.title}</b>
      <span>{money(item.monthlyFee)}</span>
    </Link>
  );
}

export function ProfilePage() {
  const { user, refresh } = useAuth();

  if (!user) return null;

  return (
    <ProfileForm key={user.id || user.email} user={user} refresh={refresh} />
  );
}

function ProfileForm({
  user,
  refresh,
}: {
  user: User;
  refresh: () => Promise<void>;
}) {
  const [form, setForm] = useState<ProfileFormValues>({
    name: user.name || "",
    phone: user.phone || "",
    bio: user.bio || "",
    image: user.image || "",
  });

  const [busy, setBusy] = useState(false);

  async function upload(file: File) {
    const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

    if (!key) {
      toast.error("Set the ImgBB key in .env.local.");
      return;
    }

    const data = new FormData();
    data.append("image", file);

    try {
      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${key}`,
        {
          method: "POST",
          body: data,
        },
      );

      const result: { success: boolean; data?: { url: string } } =
        await response.json();

      if (!result.success || !result.data?.url) {
        throw new Error("Upload failed");
      }

      setForm((current) => ({
        ...current,
        image: result.data!.url,
      }));

      toast.success("Profile image uploaded");
    } catch (error: unknown) {
      toast.error(errorMessage(error));
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);

    try {
      await api("/api/auth-tools/profile", {
        method: "PATCH",
        body: JSON.stringify(form),
      });

      await refresh();
      toast.success("Profile updated");
    } catch (error: unknown) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Head
        kicker="YOUR ACCOUNT"
        title="Profile settings"
        desc="Keep your profile information up to date."
      />

      <form className="dash-form" onSubmit={submit}>
        <div className="profile-edit-head">
          {form.image ? (
            <Image
              src={form.image}
              alt="Profile"
              width={88}
              height={88}
              unoptimized
            />
          ) : (
            <span>{form.name?.[0]}</span>
          )}

          <label className="button button-outline">
            Upload photo
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(event) =>
                event.target.files?.[0] && upload(event.target.files[0])
              }
            />
          </label>
        </div>

        <div className="form-grid">
          <label>
            Full name
            <input
              required
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
            />
          </label>

          <label>
            Email address
            <input disabled value={user.email || ""} />
          </label>

          <label>
            Phone
            <input
              value={form.phone}
              onChange={(event) =>
                setForm({ ...form, phone: event.target.value })
              }
            />
          </label>

          <label className="full-field">
            Bio
            <textarea
              rows={4}
              value={form.bio}
              onChange={(event) =>
                setForm({ ...form, bio: event.target.value })
              }
            />
          </label>
        </div>

        <button className="button button-dark" disabled={busy}>
          {busy ? "Saving…" : "Save changes"}
        </button>
      </form>
    </>
  );
}
