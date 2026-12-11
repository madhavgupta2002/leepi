"use client";

import { useLanguage } from "@/lib/language-context";
import { consonantGroups, consonantRoman } from "@/lib/alphabet";
import { useSettings } from "@/lib/romanization";
import { NativeText } from "@/components/NativeText";

/** Compact reference sheet of vowels + consonants for quick lookup during quizzes. */
export function AlphabetChart() {
    const { scheme, pickRoman } = useSettings();
    const { alphabet } = useLanguage();
    const roman = (iso: string, phonetic: string) => (scheme === "iso" ? iso : phonetic);
    const groups = consonantGroups(alphabet);

    return (
        <div className="space-y-5 text-center">
            <section>
                <h4 className="mb-2 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                    {alphabet.labels.vowels}
                </h4>
                <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-5">
                    {alphabet.vowels.map((v) => (
                        <div key={v.id} className="rounded-lg border border-border bg-card px-1 py-1.5">
                            <NativeText as="div" className="text-2xl leading-none">
                                {v.native}
                            </NativeText>
                            <div className="mt-1 text-[10px] text-muted">{roman(v.iso, v.phonetic)}</div>
                        </div>
                    ))}
                </div>
            </section>

            {groups.map((g) => (
                <section key={g.group}>
                    <h4 className="mb-2 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                        {g.group}
                    </h4>
                    <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-5">
                        {g.items.map((c) => (
                            <div key={c.id} className="rounded-lg border border-border bg-card px-1 py-1.5">
                                <NativeText as="div" className="text-2xl leading-none">
                                    {c.native}
                                </NativeText>
                                <div className="mt-1 text-[10px] text-muted">{pickRoman(consonantRoman(alphabet, c))}</div>
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
