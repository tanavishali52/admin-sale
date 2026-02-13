"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { paths } from "@/path";

const ADMIN_AUTH_KEY = "sales_admin_auth";
const SALESMAN_AUTH_KEY = "sales_salesman_auth";

type GuardType = "admin" | "salesman";

function isAuthenticated(type: GuardType): boolean {
  if (typeof window === "undefined") return false;
  const key = type === "admin" ? ADMIN_AUTH_KEY : SALESMAN_AUTH_KEY;
  return localStorage.getItem(key) === "1";
}

export function AuthGuard({ type, children }: { type: GuardType; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isAuthenticated(type)) return;
    const redirectTo = type === "admin" ? paths.admin.base : paths.salesman.base;
    if (pathname?.startsWith(redirectTo)) return; // let panel show its own login
    router.replace(redirectTo);
  }, [type, pathname, router]);

  return <>{children}</>;
}
