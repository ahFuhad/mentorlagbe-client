"use client";
import { useEffect } from "react";
import { useAuth } from "@/components/auth-provider";
import { useRouter } from "next/navigation";
export default function DashboardIndex() {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!loading && user) router.replace(`/dashboard/${user.role}`);
  }, [user, loading, router]);
  return <div className="dashboard-loading">Opening your dashboard…</div>;
}
