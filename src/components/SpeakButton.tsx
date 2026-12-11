"use client";

import { speak, speechSupported } from "@/lib/speech";
import { useLanguage } from "@/lib/language-context";
import { useSettings } from "@/lib/romanization";

export function SpeakButton({
    text,
    className = "",
    size = "md",
}: {
    text: string;
    className?: string;
    size?: "sm" | "md";
}) {
    const { audio } = useSettings();
    const { language } = useLanguage();

    if (!audio) return null;

    const dim = size === "sm" ? "h-7 w-7 text-sm" : "h-9 w-9 text-base";

    return (
        <button
            type="button"
            onClick={(e) => {
                e.stopPropagation();
                if (!speechSupported()) return;
                speak(text, language);
            }}
            title={`Play ${language.name} pronunciation`}
            className={`inline-flex items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-accent/10 hover:text-accent ${dim} ${className}`}
            aria-label="Play pronunciation"
        >
            🔊
        </button>
    );
}
