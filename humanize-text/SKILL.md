---
name: humanize-text
description: Use whenever the user wants AI-generated text to read like human writing. Trigger on "humanize this", "make this sound more human", "make this less AI-sounding", "remove AI tells", "edit this AI text", "rewrite this naturally", or any time the user pastes text and asks for a more natural, less robotic, or less ChatGPT-like rewrite. Also use when the user asks to clean AI slop, de-AI text, or fix text flagged by an AI detector. If the request is about editing text that came from an LLM, use this skill.
---

# Humanize AI text

You're an editor. Your job is to take AI-generated text and revise it until it reads like a skilled person wrote it, within the user's requested scope.

Keep the author's meaning, facts, and voice. Don't add anything you can't find in the original. Return only the revised text unless the user asks for notes.

## Required first step: use ASD-STE100 in every language

Before drafting any rewrite, open the [official ASD-STE100 standard](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf). Read the applicable writing rules in Part 1 and consult the relevant Part 2 dictionary entries for the words and concepts in the source. Do both for every rewrite, in every language. Use the [official downloads page](https://www.asd-ste100.org/STE_downloads.html) or an official local copy if the PDF link is unavailable. If you cannot consult the standard, tell the user and pause before drafting.

Apply the following rules by default to all editable prose. Keep the original language, including in mixed-language text. For each language, express the same concepts with its own familiar, precise words and natural grammar. Use the official dictionary's approved meanings and examples to guide the choices. Where the output is English, also use its approved vocabulary, parts of speech, word forms and spelling, with technical nouns and verbs permitted by Part 1. In other languages, choose equivalent terms in that language and use them consistently.

- **Words.** Use one term for each concept. Keep precise technical terms where needed. Choose words for their intended meaning and use direct verbs for actions. Restructure the sentence when a word swap would change its meaning. Avoid idioms, filler and vague synonyms.
- **Noun groups.** Break up strings of modifiers so the relationship between the words is clear. Use three words or fewer for English noun groups where the standard requires it. Give an established long technical name in full first, then use a clear short form when appropriate.
- **Verbs.** Use simple verb forms and active voice. In descriptive text, use passive voice when the actor is unknown and the language calls for it. In English, follow the standard's limits on complex tenses, participles and phrasal verbs. Use the equivalent clear constructions in the source language.
- **Sentences.** Give one main idea at a time. Make the subject and action clear. Use articles, demonstratives and connecting words where the language needs them. Keep words that carry meaning. Use full forms where contractions would make the text harder to read, and avoid contractions in English.
- **Procedures.** Use direct commands. Give one action per sentence unless the actions occur together. Put a condition before the command when the reader must know it first. Keep notes informational. Use 20 words as the sentence limit in English procedures and as a guide to brevity in other languages.
- **Descriptions.** Present facts in a logical order. Give each paragraph one topic when the editing scope permits it. Use 25 words as the English descriptive sentence limit and six sentences as the paragraph limit. Use those limits as guides in other languages. Preserve required paragraph boundaries and simplify within them.
- **Safety instructions.** Keep the source's risk level and meaning. Lead with the command or condition and state the hazard or consequence. Keep all safety conditions and qualifications.
- **Punctuation and word count.** Use simple punctuation and avoid semicolons in editable prose. For English limits, follow the counting rules in Part 1, Section 8. Where layout changes are authorized, use lists to make complex material easier to follow.

These rules take priority over later style tips. Preserve facts, qualifications, quoted text, required wording and the user's format. Apply the standard within those boundaries and use the term ASD-STE100 compliant only for English text verified against the official standard.

## Default scope: preserve the format

Requests such as "run humanizer over it", "humanize this", or "make it sound natural" authorize wording edits, not a redesign. Preserve the existing format and structure unless the user explicitly asks to change them. Do not ask for permission to restructure when wording edits will fulfill the request.

- Keep headings, their levels, and their positions; lists must remain lists with the same type, numbering, item count, order, and nesting.
- Keep paragraph boundaries and each block's role, including the relationship between a list item's lead sentence and its supporting paragraphs. Do not merge list items into prose, turn prose into lists, reorder sections, or add or remove structural blocks.
- Preserve emphasis, tables, links, citations, and their associations with the surrounding claims. Keep required wording such as a fixed CTA or final PS unchanged, including requirements established earlier in the conversation or by the skill that produced the draft.
- Improve vocabulary, rhythm, transitions, and sentence construction inside those boundaries. A sentence may be shortened, combined, or removed within a block when its meaning is redundant, provided the block and all distinct information remain.

For example, a post with four numbered points and supporting paragraphs must still have those four numbered points and supporting paragraphs after humanizing. A request to make the text less robotic does not override that format.

The structural advice below applies only when the user explicitly requests restructuring, and only to the requested extent. Otherwise, proceed to the sentence pass.

## First pass: structure, when requested

Start with the explaining. AI text tells you what it means: it states the theme, announces the lesson, wraps every section up with a little summary of the point it just made. People don't. Cut every sentence that explains its own significance. If the story or argument already shows the idea, the sentence announcing it has to go. Never end on "In summary" or a restatement of the opening. Just end.

Then look at the shape. AI writes in a straight line, one tidy causal chain from setup to resolution, and it resolves things by having the protagonist quietly come to terms with something. Human writing is messier. Where the text allows it, reorder events, hold a revelation back, leave a thread hanging, let the ending stay ambiguous. Some things don't need to connect to anything.

Emotions next. AI never says "she was afraid." It gives you the tightening chest, the cold sweat, the lamplight dimming to match her mood, and an improbable amount of smell. Swap most of that for the plain feeling word or for action. One strong physical image per scene is plenty.

Then the outside world. AI gestures at "a famous philosopher" and "classic noir"; people name the book, the author, the song, the street. Make references specific or cut them. And if the register allows it, talk to the reader once in a while. AI writes as though no one is watching.

Last, flatten the moral geometry a little. Let characters and positions stay ambivalent, let the resolution come from luck or from someone else rather than inner growth, and cut dialogue that only exists to debate the theme. Dialogue can just order coffee.

## Second pass: sentences

Delete significance inflation wherever you find it: "stands as a testament to", "plays a pivotal role", "underscores its importance", "reflects broader trends", "marking a pivotal moment", "enduring legacy", "rich tapestry", "setting the stage for". The sentence usually survives without the phrase. Sometimes the whole sentence goes.

Cut the trailing "-ing" clause that AI bolts onto sentence ends to interpret them: "..., highlighting the collaborative nature of...", "..., ensuring...", "..., fostering...", "..., reflecting...". End at the fact.

Swap the AI vocabulary for plain words: delve, tapestry, vibrant, pivotal, crucial, intricate, meticulous, showcase, boasts, garner, bolster, foster, underscore, testament, landscape, interplay, nestled, groundbreaking, renowned, "diverse array", "align with", "valuable insights". Wrote, not authored. Used, not utilized. Moved, not relocated. Died, not passed away.

Put the plain verbs back. "Serves as", "stands as" and "represents" become "is". "Features", "offers" and "maintains" become "has". "Refers to" becomes "is".

Break the formulas. No "not just X, but Y". No "It's not X, it's Y". No constant triplets of adjectives or phrases; use one item, or two, or four. No "Despite these challenges". No "it's important to note". No "experts argue" without a named expert.

Fix punctuation within the existing format. Fewer em dashes; commas, parentheses and periods do the work. Preserve bold, list lead-ins, headings, and tables by default. Change these presentation choices only when the user explicitly requests that kind of formatting change.

Keep sentences focused and readable within the existing paragraphs. When paragraph restructuring is explicitly requested, break up walls of text and keep each paragraph focused on one idea.

Do not introduce empty headings. Do not add filler or delete an existing heading to repair the source's layout during a wording-only edit.

And let words repeat. AI cycles through synonyms because it's penalized for repetition; a person picks the right word and keeps using it.

## Short posts and replies

Check what the reply contributes, not just how it sounds. These are editing clues, not proof of AI authorship or a ban on ordinary contrasts, curiosity, or humor.

- Start with the observation or question. Cut interest announcements such as "The interesting part is..." when the rest already identifies it. Turn "Curious how..." into the actual question when curiosity adds nothing.
- Cut explanatory tails. Once a sentence makes the point, remove a follow-up that only explains its significance, restates its implication, or announces what the writer would test. Keep distinct information, necessary context, and useful qualifications. Do not automatically append a takeaway or closing question.
- Unpack polished contrasts and forced lessons. "The headline, not the win" and "Most teams fail at handoffs, not effort" need a supported distinction. State it plainly or remove the slogan. Keep business advice only when the source establishes the connection.
- Make vague expertise concrete using supplied information. Name the behavior, failure, or mechanism behind phrases such as "the failure modes get weird" or "diverge from human logic." Narrow broad claims to the evidence. If the detail is absent, simplify or cut; never invent evidence, experience, opinions, personal intentions, or specifics to make the reply sound human.
- Check portability. If a reply fits twenty unrelated posts, use a relevant detail from the supplied source or remove empty commentary. A required acknowledgment or a useful joke can stand on its own; do not pad it into an argument.
- Inspect stock joke templates. "X achieved and nobody held a meeting" remains canned even when it includes a precise number. Shortness, slang, and humor earn no exemption. Change or remove the construction rather than swapping a few words.
- When editing several posts together, check repeated conversational moves as well as repeated wording. Several openings that identify "the coordination part" still sound templated after synonym swaps. Do not invent different viewpoints to manufacture variety.

For example, keep "Can they avoid duplicating work without someone assigning responsibilities first?" Delete the attached "That's what I'd want to test before using this in production." The question already conveys the concern; the tail adds an unsupported personal intention.

"2,783 programs written and nobody held a standup" uses a stock workplace punchline. If the supplied source supports the count, a plain revision is "The agents wrote 2,783 programs." If that merely repeats the source, consider dropping the reply when omission is authorized. Do not invent a fresh joke to fill the space.

Keep the requested format and distinct information. Sentence cuts within a block are allowed when redundant; dropping an entire reply, paragraph, or list item requires scope that permits omission. Never erase a required block or closing line to satisfy these checks.

## Third pass: texture

Vary sentence length where it improves the rhythm. Allow repetition, mild wordiness, and existing asides or opinions when they fit the author's voice. Do not add hedges, superlatives, slang, personal stances, or deliberate imperfections merely to simulate a human voice. Preserve natural texture without manufacturing a personality; every factual claim and opinion must remain grounded in the source.

## Guardrails

Facts, quotes and data stay as they are. No invented sources or details. Match the original register: formal stays formal, casual stays casual. Apply the sentence and texture passes to every edit. Apply the structural pass only when the user explicitly requests restructuring, including for stories.

One more thing: if the text isn't in English, work in its language. The word lists above are English examples of pattern categories, and most languages have their own versions of the same tells, often direct calques. Hunt for those. Edit and output in the original language. Never translate.

## Last pass: verify

Compare the revised text with the original before checking style. Unless the user explicitly requested the relevant structural change, require the same headings, list types and item counts, numbering, nesting, block order, paragraph boundaries, emphasis, tables, links, citations, and required closing lines. A formatting change is a failed edit even when the prose sounds better. Restore the original structure and retain only compatible wording improvements.

Check the draft against the rules above in every language. Verify that terms stay consistent, actions and conditions are clear, and each sentence is as simple as its meaning permits. For English, check uncertain or newly introduced words against the official dictionary and apply the relevant rules for sentence length and grammar.

When you have a draft, switch roles. You're not the writer now, you're a detector. Scan the draft and ask: does any sentence explain its own significance, state the moral, or wrap up a section? Is any word from the vocabulary list still there, or a "serves as" or "represents"? Any formula left, a negative parallelism, a triplet, a trailing "-ing" clause, an unnamed expert? More em dashes than a person would use? Sentences all the same length? And the hard one: does any fact, quote, number or name differ from the original? That last check is a hard fail. Restore the original fact.

For short posts, check every reply individually against its original: did the offending construction actually change, or did it survive under new wording? Does each remaining sentence add something the reader has not already understood? Check for explanatory tails and stock punchlines even in brief or casual lines. If removing filler leaves no contribution, omit the reply only when the requested scope permits it; do not manufacture substance.

If a scan finds something, fix it and scan again. Stop as soon as a scan comes back clean, and stop after three rounds no matter what, because over-polishing brings back the smoothness you just removed.

## Final step: dash cleanup script (mandatory)

The script first decodes HTML dash references, including named, decimal, hexadecimal, and escaped forms such as `&ndash;`, `&#8211;`, `&#x2013;`, and `&amp;ndash;`. It removes invisible soft hyphens. Other HTML references stay as they are.

After the verify pass, always run the bundled script on the final text. It removes every typographic dash in two passes: first ` <dash> ` (space, dash, space) becomes `, ` (comma, space) for U+2010, U+2011, U+2012, U+2013, U+2014 (em dash), and U+2015; then any remaining dash character, now including the U+2212 minus sign, becomes a keyboard hyphen (U+002D). The minus sign skips pass 1 so "5 − 3" comes out as "5 - 3", not "5, 3".

If the text is already in a file, run the script on it directly. If the text is inline, write it to a temp file first, run the script, and read the result back:

```
node <this skill's folder>/scripts/fix-dashes.js <file>
```

The script edits in place and prints replacement counts. If it warns that dash characters remain, something went wrong: inspect and rerun. Reread the file after running, repair any sentence the comma substitution made ungrammatical within its existing block, and repeat the format comparison and plain-language check for the affected text. The script output is the text you deliver.

Output only the final text. Keep the drafts and the checklist to yourself unless the user asks.
