"use client";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const options = ["light", "dark", "system"];
const emptySubscribe = () => () => {};

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return <div className="h-6 w-[108px]" />;
  }

  return (
    <div
    role="radiogroup"
    arial-label="Theme"
    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-100 p-1 text-sm font-medium text-slate-700 shadow-md shadow-slate-200 transition-colors duration-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:shadow-none"
    >
      {options.map((option) => (
        <button
          key={option}
          type="radio"
          onClick={() => setTheme(option)}
          aria-label={`Switch to ${option.charAt(0).toUpperCase() + option.slice(1)} Mode`}
          className={`flex items-center justify-center rounded-full p-2 text-sm font-medium transition-colors duration-300 ${
            theme === option
              ? "bg-slate-800 text-slate-400 dark:bg-slate-200 dark:text-slate-800"
              : "text-slate-700 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700"
          }`}
        >
          {option.charAt(0).toUpperCase() + option.slice(1)}
        </button>
      ))}

    </div>
  );
}
