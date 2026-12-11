"use client";

import type { LanguageConfig } from "@/lib/languages";

// Pronunciation helper for any supported language.
// Prefers a native OS voice for the language (matched by its BCP-47 tag) via
// the Web Speech API. When none exists (e.g. many desktops ship no Indic
// voices), it falls back to our /api/tts proxy, whose responses are cached at
// the CDN edge.

let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
    if (typeof window === "undefined" || !window.speechSynthesis) return [];
    const voices = window.speechSynthesis.getVoices();
    if (voices.length) cachedVoices = voices;
    return cachedVoices;
}

if (typeof window !== "undefined" && window.speechSynthesis) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
}

export function speechSupported(): boolean {
    return typeof window !== "undefined" && (!!window.speechSynthesis || typeof Audio !== "undefined");
}

function norm(tag: string | undefined): string {
    return (tag ?? "").toLowerCase().replace(/_/g, "-");
}

/** Device voice for the language: exact BCP-47 match first, then same primary language. */
function pickVoice(lang: LanguageConfig): SpeechSynthesisVoice | undefined {
    const voices = loadVoices();
    const want = norm(lang.bcp47);
    const primary = want.split("-")[0];
    return (
        voices.find((v) => norm(v.lang) === want) ??
        voices.find((v) => norm(v.lang).split("-")[0] === primary)
        // NOTE: no cross-language fallback — e.g. a Hindi voice mispronounces Telugu text.
    );
}

/** True when the OS provides a native voice for the language. */
export function hasNativeVoice(lang: LanguageConfig): boolean {
    return !!pickVoice(lang);
}

// ---- Online fallback (server-proxied TTS) ----
let currentAudio: HTMLAudioElement | null = null;

/** Max characters per TTS request (must match /api/tts). */
const MAX_TTS_CHARS = 200;

function onlineTtsUrl(text: string, lang: LanguageConfig): string {
    // Same text + lang always yields the same URL, so the CDN can serve repeats.
    const q = encodeURIComponent(text.slice(0, MAX_TTS_CHARS).trim());
    return `/api/tts?lang=${lang.code}&q=${q}`;
}

function onlineSpeak(text: string, lang: LanguageConfig): boolean {
    if (typeof Audio === "undefined") return false;
    try {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio = null;
        }
        const audio = new Audio(onlineTtsUrl(text, lang));
        audio.playbackRate = 0.9;
        currentAudio = audio;
        void audio.play().catch(() => {
            /* autoplay/network errors are non-fatal */
        });
        return true;
    } catch {
        return false;
    }
}

/**
 * Speak native-script text in the given language. Uses a device voice when
 * available; otherwise streams TTS audio via our server proxy. If the device
 * voice errors out, falls back to the proxy.
 */
export function speak(text: string, lang: LanguageConfig): boolean {
    if (typeof window === "undefined") return false;

    const voice = window.speechSynthesis ? pickVoice(lang) : undefined;

    if (voice) {
        try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.voice = voice;
            u.lang = voice.lang || lang.bcp47;
            u.rate = 0.85;
            // If the native engine fails mid-flight, use the online fallback.
            u.onerror = () => onlineSpeak(text, lang);
            window.speechSynthesis.speak(u);
            return true;
        } catch {
            return onlineSpeak(text, lang);
        }
    }

    return onlineSpeak(text, lang);
}
