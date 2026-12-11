"use client";

import { useMemo, useState } from "react";
import { CardBrowser } from "@/components/CardBrowser";
import { NativeText } from "@/components/NativeText";
import { useLanguage } from "@/lib/language-context";
import { useSettings } from "@/lib/romanization";
import {
    conjunctCards,
    consonantCards,
    gunintamFor,
    inherentVowel,
    matraExampleConsonant,
    matraRows,
    modifierCards,
    nativePartOf,
    vowelCards,
} from "@/lib/alphabet";

const TABS = ["Vowels", "Consonants", "Combinations", "Vowel signs", "Special"] as const;
type Tab = (typeof TABS)[number];

export function AlphabetExplorer() {
    const { alphabet, language } = useLanguage();
    const { pickRoman } = useSettings();
    const [tab, setTab] = useState<Tab>("Vowels");
    const vowels = useMemo(() => vowelCards(alphabet), [alphabet]);
    const consonants = useMemo(() => consonantCards(alphabet), [alphabet]);
    const special = useMemo(() => [...modifierCards(alphabet), ...conjunctCards(alphabet)], [alphabet]);

    if (alphabet.vowels.length === 0 && alphabet.consonants.length === 0) {
        return <p className="text-muted">The {language.name} alphabet is coming soon.</p>;
    }

    const firstConsonant = consonants[0];
    const inherent = pickRoman(inherentVowel(alphabet));

    return (
        <div>
            <div className="mb-5 flex flex-wrap gap-1.5">
                {TABS.map((t) => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${tab === t ? "bg-accent text-white" : "border border-border hover:bg-accent/10"
                            }`}
                    >
                        {t}
                    </button>
                ))}
            </div>

            {tab === "Vowels" && (
                <>
                    <SectionNote>
                        <strong>{alphabet.labels.vowels}</strong> — vowels stand alone at the start of a word or
                        syllable.
                    </SectionNote>
                    <CardBrowser cards={vowels} categories={[]} />
                </>
            )}

            {tab === "Consonants" && (
                <>
                    <SectionNote>
                        <strong>{alphabet.labels.consonants}</strong> — each consonant already carries an inherent
                        “{inherent}” sound
                        {firstConsonant && (
                            <>
                                {" "}
                                (<NativeText>{firstConsonant.native}</NativeText> = “{pickRoman(firstConsonant.roman)}”)
                            </>
                        )}
                        .
                    </SectionNote>
                    <CardBrowser cards={consonants} categories={[]} />
                </>
            )}

            {tab === "Combinations" && <Combinations />}

            {tab === "Vowel signs" && <MatraTable />}

            {tab === "Special" && (
                <>
                    <SectionNote>
                        Modifiers change a sound; conjuncts (
                        <NativeText className="font-semibold text-foreground">
                            {nativePartOf(alphabet.labels.conjuncts)}
                        </NativeText>
                        ) join two or more consonants.
                    </SectionNote>
                    {special.length ? (
                        <CardBrowser cards={special} categories={["modifier", "conjunct"]} />
                    ) : (
                        <p className="text-muted">Coming soon.</p>
                    )}
                </>
            )}
        </div>
    );
}

function Combinations() {
    const { alphabet } = useLanguage();
    const initial = alphabet.comboConsonants.find((id) => alphabet.consonants.some((c) => c.id === id)) ?? alphabet.consonants[0]?.id ?? "";
    const [consonantId, setConsonantId] = useState(initial);
    const combos = useMemo(() => gunintamFor(alphabet, consonantId), [alphabet, consonantId]);
    const common = new Set(alphabet.comboConsonants);

    return (
        <div>
            <SectionNote>
                <strong>{alphabet.labels.combinations}</strong> — a consonant combined with each vowel sign.
                Pick a consonant to see its full set (common ones are highlighted).
            </SectionNote>
            <div className="mb-4 flex flex-wrap gap-1.5">
                {alphabet.consonants.map((c) => (
                    <button
                        key={c.id}
                        onClick={() => setConsonantId(c.id)}
                        className={`rounded-lg px-3 py-1 text-lg transition ${consonantId === c.id
                            ? "bg-accent text-white"
                            : common.has(c.id)
                                ? "border border-accent/50 hover:bg-accent/10"
                                : "border border-border hover:bg-accent/10"
                            }`}
                    >
                        <NativeText>{c.native}</NativeText>
                    </button>
                ))}
            </div>
            <CardBrowser key={consonantId} cards={combos} categories={[]} />
        </div>
    );
}

function MatraTable() {
    const { alphabet } = useLanguage();
    const { scheme, pickRoman } = useSettings();
    const inherent = pickRoman(inherentVowel(alphabet));
    const example = matraExampleConsonant(alphabet);
    const rows = matraRows(alphabet);

    return (
        <div>
            <SectionNote>
                Vowel signs (matras) attach to a consonant to change its vowel. The first row is the
                inherent “{inherent}”.
            </SectionNote>
            <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-sm">
                    <thead className="bg-card">
                        <tr>
                            <th className="px-4 py-2">Vowel</th>
                            <th className="px-4 py-2">Sign</th>
                            <th className="px-4 py-2">
                                Example{example && (
                                    <>
                                        {" "}(with <NativeText>{example.native}</NativeText>)
                                    </>
                                )}
                            </th>
                            <th className="px-4 py-2">Reads as</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((m) => (
                            <tr key={m.id} className="border-t border-border">
                                <td className="px-4 py-2 text-xl">
                                    <NativeText>{m.baseVowel}</NativeText>
                                </td>
                                <td className="px-4 py-2 text-xl">
                                    {m.sign ? (
                                        <NativeText>{m.sign}</NativeText>
                                    ) : (
                                        <span className="text-sm text-muted">(none / inherent {inherent})</span>
                                    )}
                                </td>
                                <td className="px-4 py-2 text-xl">
                                    {example && <NativeText>{example.native + m.sign}</NativeText>}
                                </td>
                                <td className="px-4 py-2 text-amber-700 dark:text-amber-300">
                                    {example ? (scheme === "iso" ? example.onsetIso : example.onsetPhonetic) : ""}
                                    {scheme === "iso" ? m.iso : m.phonetic}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function SectionNote({ children }: { children: React.ReactNode }) {
    return (
        <p className="mb-4 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted">
            {children}
        </p>
    );
}
