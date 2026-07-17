"use client";

import {
  useEffect,
  useMemo,
} from "react";

import {
  useRouter,
  usePathname,
} from "next/navigation";

interface User {
  role: string;
}

interface Props {
  children: React.ReactNode;
}

export default function ProtectedRoute({
  children,
}: Props) {
  const router = useRouter();

  const pathname =
    usePathname();

  const authData = useMemo(() => {
    if (typeof window === "undefined") {
      return {
        token: null,
        user: null,
      };
    }

    const token =
      localStorage.getItem("token");

    const userData =
      localStorage.getItem("user");

    return {
      token,
      user: userData
        ? (JSON.parse(userData) as User)
        : null,
    };
  }, []);

  useEffect(() => {
    if (
      !authData.token ||
      !authData.user
    ) {
      router.replace("/login");
      return;
    }

    if (
      pathname.startsWith("/admin") &&
      authData.user.role !== "admin"
    ) {
      router.replace(
        "/customer/dashboard"
      );
      return;
    }

    if (
      pathname.startsWith("/seller") &&
      authData.user.role !== "seller"
    ) {
      router.replace(
        "/customer/dashboard"
      );
    }
  }, [
    authData,
    pathname,
    router,
  ]);

  if (
    !authData.token ||
    !authData.user
  ) {
    return (
      <div
        className="
        flex
        items-center
        justify-center
        h-screen
        "
      >
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}