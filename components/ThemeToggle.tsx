"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const [mounted, setMounted] =
    useState(false);

  const {
    theme,
    setTheme,
    resolvedTheme,
  } = useTheme();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  if (!mounted) {
    return null;
  }

  const currentTheme =
    theme === "system"
      ? resolvedTheme
      : theme;

  return (
    <button
      type="button"
      aria-label="Toggle Theme"
      onClick={() =>
        setTheme(
          currentTheme === "dark"
            ? "light"
            : "dark"
        )
      }
      className="
        flex
        items-center
        justify-center
        p-2
        rounded-lg
        border
        hover:bg-gray-100
        dark:hover:bg-zinc-800
        transition
      "
    >
      {currentTheme === "dark" ? (
        <Sun
          size={18}
          className="text-yellow-500"
        />
      ) : (
        <Moon
          size={18}
          className="text-gray-700 dark:text-gray-300"
        />
      )}
    </button>
  );
}