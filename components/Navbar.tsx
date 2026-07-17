"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import ThemeToggle from "./ThemeToggle";

import {
  getStoredUser,
  logoutUser,
  User,
} from "@/services/authService";

export default function Navbar() {
  const router = useRouter();

const [user, setUser] =
  useState<User | null>(null);

const [mounted, setMounted] =
  useState(false);

useEffect(() => {

  setMounted(true);

  setUser(getStoredUser());

}, []);
if (!mounted) {
  return null;
}
  const handleLogout =
    async () => {
      await logoutUser();

      setUser(null);

router.replace("/login");
      // router.refresh();
    };

  const dashboardUrl =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "seller"
      ? "/seller/dashboard"
      : "/customer/dashboard";

  return (
    <nav
      className="
      sticky
      top-0
      z-50
      border-b
      border-gray-200
      dark:border-zinc-800
      bg-white
      dark:bg-black
      text-black
      dark:text-white
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        h-16
        flex
        items-center
        justify-between
        "
      >
        <Link
          href="/"
          className="
          text-2xl
          font-bold
          "
        >
          FitCraft
        </Link>

        <div
          className="
          flex
          items-center
          gap-5
          "
        >
          <Link href="/">
            Home
          </Link>

          <Link href="/tailors">
            Tailors
          </Link>

          <Link href="/products">
            Products
          </Link>

          {user ? (
            <>
              <Link
                href={dashboardUrl}
                className="
                font-medium
                hover:text-blue-500
                "
              >
                Dashboard
              </Link>

              <button
                onClick={
                  handleLogout
                }
                className="
                px-4
                py-2
                rounded-lg
                bg-red-500
                text-white
                hover:bg-red-600
                transition
                "
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="
                hover:text-blue-500
                "
              >
                Login
              </Link>

              <Link
                href="/register"
                className="
                px-4
                py-2
                rounded-lg
                bg-black
                text-white
                dark:bg-white
                dark:text-black
                "
              >
                Register
              </Link>
            </>
          )}

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}