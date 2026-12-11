"use client";

import { useShowScript } from "@/lib/lesson-script";

/** "Show Tamil script" switch (off by default; persisted). */
export function ScriptToggle({ className = "" }: { className?: string }) {
    const [show, setShow] = useShowScript();
    return (
        <button
            type="button"
            role="switch"
            aria-checked={show}
            onClick={() => setShow(!show)}
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition ${show ? "border-accent bg-accent/10" : "border-border hover:bg-accent/10"} ${className}`}
        >
            <span
                aria-hidden
                className={`relative inline-block h-4 w-7 shrink-0 rounded-full transition ${show ? "bg-accent" : "bg-muted/40"}`}
            >
                <span
                    className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${show ? "left-3.5" : "left-0.5"}`}
                />
            </span>
            Show Tamil script
        </button>
    );
}
