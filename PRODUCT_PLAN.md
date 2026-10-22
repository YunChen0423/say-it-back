# Reply Arena — Product Plan

## Product thesis

People often know enough English to understand a topic but lack the motivation and pressure to express a real opinion. Reply Arena turns the urge to respond to a provocative online take into active English practice.

The differentiator is not AI debate. It is a simulated comment section that teaches pragmatic internet English: disagreement, clarification, humor, tone, and graceful exits.

## Target user

Chinese-speaking intermediate English learners who can read English but freeze when asked to respond spontaneously. They already browse social media and have opinions, but conventional lessons do not create enough emotional involvement.

## Primary job

“When I see a take that annoys or interests me, help me say what I actually think in natural English—and make me want to keep responding.”

## MVP loop

1. Paste a real hot take or choose a starter drama.
2. Select how spicy the simulated thread should be.
3. Enter a fictional comment section with multiple AI personas.
4. Reply in English for up to three rounds.
5. Receive private feedback on clarity, naturalness, tone, and persuasion.
6. Save one reusable phrase and encounter it again later.

## Import beta

- Link or text: accepts Xiaohongshu copied share text and extracts the human-readable portion before the URL. Link-only imports attempt a public-page read and fail transparently when Xiaohongshu blocks access.
- Screenshots: accepts up to 12 images with drag/drop, preview, and removal. OCR runs in the visitor's browser with Chinese and English recognition; screenshots are not stored by Reply Arena.
- Review step: imported text becomes a short, editable “take you want to challenge” before it enters the arena. This keeps imperfect OCR or noisy social posts from silently becoming the exercise prompt.

## MVP boundaries

- Simulated characters only; no real-user social graph.
- No politics, protected-class attacks, targeted harassment, or real-person pile-ons.
- Reward clear disagreement and wit, not insults.
- No account, payments, streaks, or public posting in the first validation build.
- The first prototype uses deterministic local responses so the experience can be tested without credentials. An AI runtime is the next implementation step.

## Success metrics

- Reply Start Rate: percentage of opened arenas that receive a first reply.
- Time to First Reply: median time from viewing a take to submitting.
- Three-Round Completion: percentage that finish the practice loop.
- Voluntary Rematch: percentage that start another arena without prompting.
- Phrase Reuse: percentage that correctly reuse a learned phrase later.

## Validation questions

1. Is a provocative feed more motivating than a neutral roleplay prompt?
2. Do users prefer bringing their own drama or choosing curated prompts?
3. Which persona creates productive pressure without making users quit?
4. Should correction happen after every turn or only after the match?
5. Do users value language feedback, persuasion feedback, or social reaction most?

## Roadmap

### Phase 1 — Playable prototype

Validate the comment-section interaction, topic framing, and private-coach pattern.

### Phase 2 — AI runtime

Add topic rewriting, level adaptation, multi-persona replies, structured scoring, and safety moderation.

### Phase 3 — Learning memory

Store learner mistakes, useful phrases, preferred topics, and spaced rematches.

### Phase 4 — Shareable growth loop

Generate anonymized match cards, daily hot takes, friend challenges, and creator topic packs.
