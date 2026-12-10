"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import type { Role } from "@/lib/types";
import {
  LayoutDashboard,
  BookOpen,
  Bookmark,
  ClipboardList,
  Users,
  Wallet,
  UserRound,
  PlusCircle,
  Menu,
  LogOut,
  GraduationCap,
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading, logout } = useAuth();
  const path = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const rolePath = path.split("/")[2];
  const isRolePath =
    rolePath === "student" || rolePath === "tutor" || rolePath === "admin";

  const roleMismatch = Boolean(user && isRolePath && rolePath !== user.role);
  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/sign-in");
      return;
    }

    if (isRolePath && rolePath !== user.role) {
      router.replace(`/dashboard/${user.role}`);
    }
  }, [loading, user, rolePath, isRolePath, router]);
  if (loading || !user || roleMismatch) {
    return (
      <div className="shell dashboard-loading">Preparing your workspace…</div>
    );
  }
  type DashboardLink = { label: string; href: string; icon: LucideIcon };
  const groups: Record<Role, DashboardLink[]> = {
    student: [
      { label: "Overview", href: "/dashboard/student", icon: LayoutDashboard },
      {
        label: "My applications",
        href: "/dashboard/student/my-applications",
        icon: ClipboardList,
      },
      {
        label: "Saved tuitions",
        href: "/dashboard/student/bookmarks",
        icon: Bookmark,
      },
    ],
    tutor: [
      { label: "Overview", href: "/dashboard/tutor", icon: LayoutDashboard },
      {
        label: "Post a tuition",
        href: "/dashboard/tutor/post-tuition",
        icon: PlusCircle,
      },
      {
        label: "My tuitions",
        href: "/dashboard/tutor/my-tuitions",
        icon: BookOpen,
      },
      { label: "Applicants", href: "/dashboard/tutor/applicants", icon: Users },
    ],
    admin: [
      { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
      { label: "Manage users", href: "/dashboard/admin/users", icon: Users },
      {
        label: "Tuition approvals",
        href: "/dashboard/admin/tuitions",
        icon: BookOpen,
      },
      {
        label: "Transactions",
        href: "/dashboard/admin/transactions",
        icon: Wallet,
      },
    ],
  };
  const links = groups[user.role];
  return (
    <div className={`dashboard-layout ${collapsed ? "sidebar-collapsed" : ""}`}>
      <aside className="dash-sidebar">
        <Link href="/" className="brand dash-brand">
          <span className="brand-mark">
            <GraduationCap />
          </span>
          <span>
            mentor<span className="brand-accent">lagbe</span>
            <small>WORKSPACE</small>
          </span>
        </Link>
        <div className="dash-user">
          <span className="profile-large">{user.name?.[0]}</span>
          <div>
            <b>{user.name}</b>
            <small>
              {user.role} · {user.plan || "free"}
            </small>
          </div>
        </div>
        <span className="dash-nav-label">WORKSPACE</span>
        <nav>
          {links.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={path === href ? "active" : ""}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <span className="dash-nav-label account-label">ACCOUNT</span>
        <Link
          className={path === "/dashboard/profile" ? "active" : ""}
          href="/dashboard/profile"
        >
          <UserRound size={18} /> <span>Profile settings</span>
        </Link>
        <div className="sidebar-bottom">
          <Link href="/">
            <ArrowBackIcon />
            Back to website
          </Link>
          <button
            onClick={async () => {
              await logout();
              router.push("/");
            }}
          >
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>
      <div className="dash-main">
        <header className="dash-topbar">
          <button
            className="icon-button"
            onClick={() => setCollapsed(!collapsed)}
          >
            <Menu />
          </button>
          <div>
            <span>YOUR WORKSPACE</span>
            <b>
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)} dashboard
            </b>
          </div>
          <Link href="/dashboard/profile" className="dash-top-profile">
            {user.name?.[0]}
          </Link>
        </header>
        <div className="dash-content">{children}</div>
      </div>
    </div>
  );
}
function ArrowBackIcon() {
  return <span aria-hidden>↗</span>;
}
