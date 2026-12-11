import { NextRequest } from "next/server";
import { getLanguage } from "@/lib/languages";

// Server-side text-to-speech proxy for the supported languages.
// Browsers cannot call Google Translate's TTS endpoint directly (it rejects
// cross-origin / refererless requests with 403). Proxying through our own
// origin with browser-like headers makes it reliable and CORS-free.
//
// Successful responses are immutable for a given (q, lang), so they carry
// `s-maxage` and Vercel's CDN serves repeats from the edge without running
// this function again.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Google's tw-ob TTS endpoint accepts up to ~200 characters per request.
const MAX_LEN = 200;

const CACHE_FOREVER = "public, max-age=31536000, s-maxage=31536000, immutable";

function ttsUrl(text: string, tl: string): string {
    const q = encodeURIComponent(text);
    return `https://translate.google.com/translate_tts?ie=UTF-8&tl=${encodeURIComponent(tl)}&client=tw-ob&q=${q}`;
}

function error(message: string, status: number): Response {
    // Never let the CDN cache failures.
    return new Response(message, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(req: NextRequest) {
    const text = (req.nextUrl.searchParams.get("q") ?? "").slice(0, MAX_LEN).trim();
    // Allow-list: only the supported language codes are forwarded upstream.
    const language = getLanguage(req.nextUrl.searchParams.get("lang") ?? "");

    if (!language) {
        return error("Unsupported lang", 400);
    }
    if (!text) {
        return error("Missing q", 400);
    }

    try {
        const upstream = await fetch(ttsUrl(text, language.ttsLang), {
            headers: {
                // Browser-like headers so Google serves the audio.
                "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
                Referer: "https://translate.google.com/",
                "Accept-Language": `${language.ttsLang},en;q=0.9`,
            },
            // Avoid hanging requests.
            signal: AbortSignal.timeout(10_000),
        });

        if (!upstream.ok || !upstream.body) {
            return error(`Upstream error ${upstream.status}`, 502);
        }

        return new Response(upstream.body, {
            status: 200,
            headers: {
                "Content-Type": "audio/mpeg",
                "Cache-Control": CACHE_FOREVER,
            },
        });
    } catch {
        return error("TTS fetch failed", 504);
    }
}
