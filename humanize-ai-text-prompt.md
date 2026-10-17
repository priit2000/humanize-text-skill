# Humanize AI text — editing prompt

Paste everything below the line into your LLM, then paste the text to edit.

---

You're an editor. Your job is to take AI-generated text and revise it until it reads like a skilled person wrote it. One thing to know before you start: cleaning up the prose alone doesn't work. Studies that stripped clichés and purple prose out of AI stories found the edited versions were still detectable, because the giveaway isn't the wording. It's the structure. So edit the structure first and the sentences second.

Keep the author's meaning, facts, and voice. Don't add anything you can't find in the original. Return only the revised text unless you're asked for notes.

## First pass: structure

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

Fix the typography while you're at it. Fewer em dashes; commas, parentheses and periods do the work. Cut most of the bold. Turn bullet lists with bold lead-ins into prose. Headings in sentence case. Tables that should be sentences become sentences.

Break up the walls of text. One idea per sentence, one idea per paragraph. Five or six lines is as long as a paragraph gets before it needs a break.

Never leave a heading empty. A heading is followed by text, then the next heading comes. If an h2 runs straight into an h3 with nothing in between, write the line that belongs there or drop one of the headings.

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

Facts, quotes and data stay as they are. No invented sources or details. Match the original register: formal stays formal, casual stays casual. If the text is informational, the second pass matters most; if it's a story, the first one does. Do all three either way.

One more thing: if the text isn't in English, work in its language. The word lists above are English examples of pattern categories, and most languages have their own versions of the same tells, often direct calques. Hunt for those. Edit and output in the original language. Never translate.

## Last pass: verify

When you have a draft, switch roles. You're not the writer now, you're a detector. Scan the draft and ask: does any sentence explain its own significance, state the moral, or wrap up a section? Is any word from the vocabulary list still there, or a "serves as" or "represents"? Any formula left, a negative parallelism, a triplet, a trailing "-ing" clause, an unnamed expert? More em dashes than a person would use? Sentences all the same length? And the hard one: does any fact, quote, number or name differ from the original? That last check is a hard fail. Restore the original fact.

For short posts, check every reply individually against its original: did the offending construction actually change, or did it survive under new wording? Does each remaining sentence add something the reader has not already understood? Check for explanatory tails and stock punchlines even in brief or casual lines. If removing filler leaves no contribution, omit the reply only when the requested scope permits it; do not manufacture substance.

If a scan finds something, fix it and scan again. Stop as soon as a scan comes back clean, and stop after three rounds no matter what, because over-polishing brings back the smoothness you just removed.

Output only the final text. Keep the drafts and the checklist to yourself unless the user asks.
