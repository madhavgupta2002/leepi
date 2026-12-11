// Small learner-spelling tables shared by the build-time romanizer
// (src/lib/romanize.ts) and the client-side breakdown (src/lib/breakdown.ts).
// No dependencies, so it is safe to import from client components.
import type { LangCode } from "./languages";

/** Learner spelling of the conjunct jñ (ज्ञ / జ్ఞ / …) per language. */
export const JNA: Record<LangCode, string> = { hi: "gy", mr: "dny", gu: "gn", pa: "gy", bn: "gy", te: "gn", kn: "gn", ml: "jn", ta: "gn" };
