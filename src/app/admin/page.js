"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminRootPage() {
  const router = useRouter();

  useEffect(() => {
    try {
      const ok = localStorage.getItem("aviorr_admin_auth") === "true";
      router.replace(ok ? "/admin/dashboard" : "/admin/login");
    } catch {
      router.replace("/admin/login");
    }
  }, [router]);

  return <div className="admin-loading">Redirecting...</div>;
}
