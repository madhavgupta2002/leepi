// Server-side alphabet loader. Imports every language's alphabet statically;
// only import this from server components (pages / layouts) and pass the one
// language's data down, so client bundles never include the other alphabets.
import type { AlphabetData } from "@/lib/alphabet-types";
import type { LangCode } from "@/lib/languages";
import { ALPHABET as te } from "@/data/langs/te/alphabet";
import { ALPHABET as hi } from "@/data/langs/hi/alphabet";
import { ALPHABET as mr } from "@/data/langs/mr/alphabet";
import { ALPHABET as gu } from "@/data/langs/gu/alphabet";
import { ALPHABET as bn } from "@/data/langs/bn/alphabet";
import { ALPHABET as pa } from "@/data/langs/pa/alphabet";
import { ALPHABET as ta } from "@/data/langs/ta/alphabet";
import { ALPHABET as kn } from "@/data/langs/kn/alphabet";
import { ALPHABET as ml } from "@/data/langs/ml/alphabet";

const ALPHABETS: Record<LangCode, AlphabetData> = { te, hi, mr, gu, bn, pa, ta, kn, ml };

export function getAlphabet(lang: LangCode): AlphabetData {
    return ALPHABETS[lang];
}
