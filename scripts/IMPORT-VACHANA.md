# Importing vachana words

`npx tsx scripts/import-vachana.ts` reads `../vachana/src/data/languages/<lang>.ts` (set `VACHANA_DIR` to point somewhere else) and writes:

- `src/data/langs/{hi,mr,gu,bn,pa,ta,kn,ml}/words.json`, ids `w-<vachanaId>`
- `src/data/langs/te/words-vachana.json`, ids `w-<1000 + vachanaId>`. This file holds only the Telugu words leepi doesn't already have.

The ids depend only on vachana's id, so they stay the same on every re-run. The script is deterministic and checks its output at the end (`--check` runs only the check; `--report <file>` writes every dropped entry with its reason). Vachana's files are parsed with a regex and never imported or executed.

## What it does

1. **Clean**: NFC-normalises, trims and collapses spaces, and strips zero-width characters (gu 941) and the elision apostrophe (pa 432). It fixes the Telugu typo ముళ్ళచెంఛా → ముళ్ళచెంచా (id 894). English is trimmed and lowercased except for proper nouns. `EN_FIX` fixes typos (accomodation, cobler, centeped, hallow, cummin, assafoetida, cardomum, pandarus, tippusultan, …), non-ASCII text (Lord Viṣṇu, śivāji, vēdās), the season names (518 autumn, 519 early winter, 520 late winter) and a few unclear glosses (fly (insect) / to fly, bear (animal), date (fruit), split-pulse "dal" ids 931–934).
2. **Exclude** the culture-heavy sections: year names 521–580, lunar days 581–610, zodiac 630–641, lunar stars 662–688 and sages 689–695.
3. **Drop wrong-script entries**: any letter outside the language's Unicode block. That covers gu 117, 133, 855, 858, 938; bn 17 (a Punjabi word, from the shifted CSV row); ta 945; kn 810; ml 418. Bengali id 18 is missing in vachana, and no replacement is guessed.
   Entries with ASCII digits are dropped too (`ascii-digits`: id 510 "12 വർഷം" twelve-year period in mr, gu, bn, pa, ml), and `--check` fails on any character outside the block other than space and hyphen.
4. **Dedupe** each language:
   - Keep one entry per native word. The winner is a hand-picked id from `PREFER` if there is one, otherwise the theme-section entry (id ≥ 494). "X" beats "X tree", and after that the lowest id wins. For Telugu, the kept entry takes the lowest primer level in its group.
   - Then, among entries with identical English, drop spelling variants: edit distance ≤ 1 or ≤ 25%, the same word plus an extra word, or Telugu `-ము`/`-ం`.
5. **Telugu overlap**: skip any word leepi already has. A word matches if the text is the same, or the same after treating literary `-ము` as spoken `-ం`, or it is a spelling variant with the same English. Where meanings differ, leepi's wins (పసుపు, అరటి, మనిషి, …).
6. **Romanize** (the code lives in `src/lib/romanize.ts`, shared with `scripts/build-data.ts` through `src/lib/translit.ts`, so leepi's original 190 Telugu words and the Telugu sentences use the same phonetic rules):
   - `iso` comes from Sanscript `<script> → iso`, with fixes for Sanscript's gaps:
     - nukta letters are recomposed (ढ़ → ṛh); Marathi ॲ and Gujarati ઍ/ઑ are handled (Gujarati goes through Devanagari).
     - Gurmukhi addak becomes gemination; Bengali ৎ is handled and ব → b.
     - Malayalam chillus are expanded and a word-final ് becomes ŭ.
     - Tamil uses its own table, because Sanscript's maps க to "gh".
     - Hindi, Marathi, Gujarati, Punjabi and Bengali get word-final schwa deletion (ghara → ghar). The schwa is kept in one-syllable words and after conjuncts: always in mr and bn, and in hi/gu/pa when the cluster ends in r/y/v (mitra, but dharm).
     - Telugu keeps raw Sanscript output (ṁ, r̥), the same as leepi's existing words.
   - `phonetic` is ASCII learner spelling built from iso:
     - ā→aa, ī→ee, ū→oo, ē→e, ō→o; c→ch, ch→chh; retroflex letters → plain; ś/ṣ→sh; r̥→ri (Indo-Aryan) or ru (Dravidian); ḻ→zh.
     - Anusvara becomes m before labials, n before other consonants, m at the end of a Dravidian word and n at the end of an Indo-Aryan one. In Malayalam it is always m.
     - Hindi, Marathi, Gujarati and Punjabi also get word-medial schwa deletion (Ohala's rule, left to right: machlee, arjun, janvaree).
     - Bengali: inherent a → o, ā → a, স → sh (except st/sn/sp/…), য → j, য-phala doubles the consonant.
     - Malayalam: റ്റ → tt, ന്റ → nt.
     - Tamil: the voicing rules (k→g, c→s/j, ṭ/t→d, p→b between vowels or after a nasal; ṟṟ→tr, ṉṟ→ndr). Vachana's own romanization is used instead when it is clean ASCII-foldable and the same word.
7. **Category and level**: categories come from the primer map. Ids 1–493 are `general`; colours use leepi's spelling `colors`. Telugu ids 1–51, 52–365 and 366–493 get levels 1, 2 and 3. Everything else is levelled by code-point length (≤3 → 1, ≤6 → 2, otherwise 3), the same rule as leepi's `build-data.ts`.

## Known limits

- Medial schwa deletion sometimes cuts too much from Sanskrit loans (अनुमति → anumti, औषधि → aushdhi).
- Bengali final-o words without an o-kar (বড়) come out as "bor".
- Bengali phonetic writes both the inherent vowel and ও as "o" (ঘর = ghor, ভালো = bhalo), so ক and কো are both "ko" in phonetic; ISO keeps them apart (ka / kō). The quiz never offers two options that share either romanization.
- Some synonyms keep the same English (sky ×2, tree ×2, …). The quiz generator never offers a card with the same English meaning (ignoring parenthetical qualifiers) as a distractor.
