// Supported languages and their script / speech / font configuration.
// Safe to import from both server and client code (no data imports).

export type LangCode = "te" | "hi" | "mr" | "gu" | "bn" | "pa" | "ta" | "kn" | "ml";

export type ScriptName =
    | "telugu"
    | "devanagari"
    | "gujarati"
    | "bengali"
    | "gurmukhi"
    | "tamil"
    | "kannada"
    | "malayalam";

export interface LanguageConfig {
    code: LangCode;
    /** English name, e.g. "Hindi". */
    name: string;
    /** Name in its own script, e.g. "हिन्दी". */
    nativeName: string;
    /** Sanscript scheme name of the script. */
    script: ScriptName;
    /** BCP-47 tag for speechSynthesis voices and `lang` attributes, e.g. "hi-IN". */
    bcp47: string;
    /** Google Translate TTS `tl` code, e.g. "hi". */
    ttsLang: string;
    /** First code point of the script's Unicode block, e.g. 0x0900. */
    unicodeBase: number;
    /** CSS variable holding the Noto Sans font for the script, e.g. "--font-devanagari". */
    fontVar: string;
    hasSentences: boolean;
}

export const LANGUAGES: LanguageConfig[] = [
    { code: "te", name: "Telugu", nativeName: "తెలుగు", script: "telugu", bcp47: "te-IN", ttsLang: "te", unicodeBase: 0x0c00, fontVar: "--font-telugu", hasSentences: true },
    { code: "hi", name: "Hindi", nativeName: "हिन्दी", script: "devanagari", bcp47: "hi-IN", ttsLang: "hi", unicodeBase: 0x0900, fontVar: "--font-devanagari", hasSentences: false },
    { code: "mr", name: "Marathi", nativeName: "मराठी", script: "devanagari", bcp47: "mr-IN", ttsLang: "mr", unicodeBase: 0x0900, fontVar: "--font-devanagari", hasSentences: false },
    { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", script: "gujarati", bcp47: "gu-IN", ttsLang: "gu", unicodeBase: 0x0a80, fontVar: "--font-gujarati", hasSentences: false },
    { code: "bn", name: "Bengali", nativeName: "বাংলা", script: "bengali", bcp47: "bn-IN", ttsLang: "bn", unicodeBase: 0x0980, fontVar: "--font-bengali", hasSentences: false },
    { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", script: "gurmukhi", bcp47: "pa-IN", ttsLang: "pa", unicodeBase: 0x0a00, fontVar: "--font-gurmukhi", hasSentences: false },
    { code: "ta", name: "Tamil", nativeName: "தமிழ்", script: "tamil", bcp47: "ta-IN", ttsLang: "ta", unicodeBase: 0x0b80, fontVar: "--font-tamil", hasSentences: false },
    { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", script: "kannada", bcp47: "kn-IN", ttsLang: "kn", unicodeBase: 0x0c80, fontVar: "--font-kannada", hasSentences: false },
    { code: "ml", name: "Malayalam", nativeName: "മലയാളം", script: "malayalam", bcp47: "ml-IN", ttsLang: "ml", unicodeBase: 0x0d00, fontVar: "--font-malayalam", hasSentences: false },
];

export const LANG_CODES: LangCode[] = LANGUAGES.map((l) => l.code);

const BY_CODE = new Map<string, LanguageConfig>(LANGUAGES.map((l) => [l.code, l]));

export function getLanguage(code: string): LanguageConfig | undefined {
    return BY_CODE.get(code);
}

export function isLangCode(code: string): code is LangCode {
    return BY_CODE.has(code);
}

/** Small brand mark in the language's own script: "li" = la + vowel sign i (e.g. లి, लि, லி). */
export function logoGlyph(lang: LanguageConfig): string {
    return String.fromCodePoint(lang.unicodeBase + 0x32, lang.unicodeBase + 0x3f);
}

/** Indo-Aryan scripts have a single e / o (no short-long contrast as in the Dravidian scripts). */
export function isIndoAryan(lang: LanguageConfig): boolean {
    return lang.script === "devanagari" || lang.script === "gujarati" || lang.script === "bengali" || lang.script === "gurmukhi";
}
