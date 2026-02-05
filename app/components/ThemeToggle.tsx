"use client";

import { useEffect, useState } from "react";

const storageKey = "theme";

type Theme = "light" | "dark";

const applyTheme = (theme: Theme) => {
    const root = document.documentElement;

    if (theme === "dark") {
        root.classList.add("dark");
        return;
    }

    root.classList.remove("dark");
};

export default function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>("light");

    useEffect(() => {
        const saved = localStorage.getItem(storageKey);
        const nextTheme: Theme = saved === "dark" ? "dark" : "light";
        setTheme(nextTheme);
        applyTheme(nextTheme);
    }, []);

    const handleToggle = () => {
        const nextTheme: Theme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        localStorage.setItem(storageKey, nextTheme);
        applyTheme(nextTheme);
    };

    return (
        <button
            type="button"
            onClick={handleToggle}
            className="relative inline-flex items-center rounded-full border border-white/30 bg-white/10 p-1 text-white transition hover:bg-white/20 cursor-pointer"
            aria-pressed={theme === "dark"}
            aria-label="Toggle dark mode"
        >
            <span
                aria-hidden="true"
                className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-white shadow transition-all duration-300 ${
                    theme === "dark" ? "translate-x-6" : "translate-x-0"
                }`}
            />
            <span
                aria-hidden="true"
                className={`relative z-10 inline-flex h-6 w-6 items-center justify-center text-[14px] transition-colors ${
                    theme === "light" ? "text-[#ff6c37]" : "text-white/70"
                }`}
            >
                ☀️
            </span>
            <span
                aria-hidden="true"
                className={`relative z-10 inline-flex h-6 w-6 items-center justify-center text-[14px] transition-colors ${
                    theme === "dark" ? "text-[#ff6c37]" : "text-white/70"
                }`}
            >
                🌙
            </span>
            <span className="sr-only">Toggle theme</span>
        </button>
    );
}
