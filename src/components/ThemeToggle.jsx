
"use client";

import { useSyncExternalStore, useLayoutEffect } from "react";

const subscribe = (callback) => {
  window.addEventListener("theme-change", callback);

  return () => {
    window.removeEventListener("theme-change", callback);
  };
};

const getSnapshot = () => {
  return localStorage.getItem("theme") === "dark";
};

const getServerSnapshot = () => false;

export default function ThemeToggle() {
  const darkMode = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleTheme = () => {
    const newTheme = !getSnapshot();

    localStorage.setItem("theme", newTheme ? "dark" : "light");

    document.documentElement.classList.toggle("dark", newTheme);

    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <button
      onClick={toggleTheme}
      className="rounded-lg border px-3 py-2 text-sm font-medium transition hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
