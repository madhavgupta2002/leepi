import {
    Geist,
    Noto_Sans_Bengali,
    Noto_Sans_Devanagari,
    Noto_Sans_Gujarati,
    Noto_Sans_Gurmukhi,
    Noto_Sans_Kannada,
    Noto_Sans_Malayalam,
    Noto_Sans_Tamil,
    Noto_Sans_Telugu,
} from "next/font/google";

// One Noto Sans per script, exposed as CSS variables (see LanguageConfig.fontVar
// and the [data-lang] rules in globals.css). Script fonts are not preloaded:
// every page declares all eight, and the browser only downloads the one whose
// glyphs actually appear on the page.

export const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const notoTelugu = Noto_Sans_Telugu({ display: "swap", preload: false, variable: "--font-telugu", subsets: ["telugu"] });
export const notoDevanagari = Noto_Sans_Devanagari({ display: "swap", preload: false, variable: "--font-devanagari", subsets: ["devanagari"] });
export const notoGujarati = Noto_Sans_Gujarati({ display: "swap", preload: false, variable: "--font-gujarati", subsets: ["gujarati"] });
export const notoBengali = Noto_Sans_Bengali({ display: "swap", preload: false, variable: "--font-bengali", subsets: ["bengali"] });
export const notoGurmukhi = Noto_Sans_Gurmukhi({ display: "swap", preload: false, variable: "--font-gurmukhi", subsets: ["gurmukhi"] });
export const notoTamil = Noto_Sans_Tamil({ display: "swap", preload: false, variable: "--font-tamil", subsets: ["tamil"] });
export const notoKannada = Noto_Sans_Kannada({ display: "swap", preload: false, variable: "--font-kannada", subsets: ["kannada"] });
export const notoMalayalam = Noto_Sans_Malayalam({ display: "swap", preload: false, variable: "--font-malayalam", subsets: ["malayalam"] });

export const fontVariables = [
    geistSans,
    notoTelugu,
    notoDevanagari,
    notoGujarati,
    notoBengali,
    notoGurmukhi,
    notoTamil,
    notoKannada,
    notoMalayalam,
]
    .map((f) => f.variable)
    .join(" ");
