"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function PageLoader() {
  return (
    <div className="aviorr-loader-overlay" role="status" aria-label="Loading">
      <div className="aviorr-loader-circle" />
    </div>
  );
}

function GlobalNavLoaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentKey = `${pathname}?${searchParams?.toString() || ""}`;
  const [navFromKey, setNavFromKey] = useState(null);

  useEffect(() => {
    const handleNavStart = () => {
      setNavFromKey(`${window.location.pathname}?${window.location.search.replace(/^\?/, "")}`);
    };

    const handleDocClick = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target.closest?.("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (
        (href.startsWith("/products/") || href.startsWith("/checkout")) &&
        href !== window.location.pathname + window.location.search
      ) {
        handleNavStart();
      }
    };

    window.addEventListener("aviorr:nav-start", handleNavStart);
    document.addEventListener("click", handleDocClick);
    return () => {
      window.removeEventListener("aviorr:nav-start", handleNavStart);
      document.removeEventListener("click", handleDocClick);
    };
  }, []);

  if (!navFromKey || navFromKey !== currentKey) return null;
  return <PageLoader />;
}

export default function GlobalNavLoader() {
  return (
    <Suspense fallback={null}>
      <GlobalNavLoaderInner />
    </Suspense>
  );
}
