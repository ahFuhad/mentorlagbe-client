"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Menu,
  X,
  GraduationCap,
  ArrowUpRight,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { useAuth } from "./auth-provider";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const dash = user ? `/dashboard/${user.role}` : "/sign-in";
  return (
    <header className="nav-wrap">
      <nav className="nav shell">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <GraduationCap size={21} />
          </span>
          <span>
            mentor<span className="brand-accent">lagbe</span>
            <small>LEARN. GROW. ACHIEVE.</small>
          </span>
        </Link>
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link href="/tuitions" onClick={() => setOpen(false)}>
            Find tuition
          </Link>
          <Link href="/pricing" onClick={() => setOpen(false)}>
            Pricing
          </Link>
          <Link href="/how-it-works" onClick={() => setOpen(false)}>
            How it works
          </Link>
          <div className="nav-actions">
            {user ? (
              <>
                <Link className="nav-dashboard" href={dash}>
                  <LayoutDashboard size={16} /> Dashboard
                </Link>
                <Link
                  className="avatar-link"
                  href="/dashboard/profile"
                  title="Profile"
                >
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt=""
                      width={40}
                      height={40}
                      unoptimized
                    />
                  ) : (
                    <span>{user.name?.[0] || "U"}</span>
                  )}
                </Link>
                <button
                  className="icon-button"
                  onClick={logout}
                  title="Sign out"
                >
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <>
                <Link className="login-link" href="/sign-in">
                  Sign in
                </Link>
                <Link
                  className="button button-dark button-small"
                  href="/sign-up"
                >
                  Get started <ArrowUpRight size={15} />
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
