"use client";

import type { ElementType, ReactNode } from "react";
import { useLanguage } from "@/lib/language-context";

/**
 * Native-script text: applies the current language's script font (`.native`)
 * and a `lang` attribute so browsers / screen readers pick the right shaping
 * and voice.
 */
export function NativeText({
    as: Tag = "span",
    className = "",
    children,
    title,
}: {
    as?: ElementType;
    className?: string;
    children: ReactNode;
    title?: string;
}) {
    const { language } = useLanguage();
    return (
        <Tag lang={language.bcp47} className={`native ${className}`} title={title}>
            {children}
        </Tag>
    );
}
