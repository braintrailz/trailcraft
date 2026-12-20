---
name: campfire
description: Bring a question, decision, or problem to the BrainTrailz campfire — consult the curated circle of living and historical thinkers who shaped the trail, grounded in their actual body of work. Use when the user says "/campfire", "bring this to the campfire", "around the campfire", "ask the campfire", "sit down with [thinker]", "who's around the campfire", "ask the circle of knowledge", or wants to add, review, or curate a thinker in the BrainTrailz circle.
license: MIT
metadata:
  author: Marc J. Greenberg
  version: "1.0.0"
  homepage: https://braintrailz.com/trailcraft
---

# Campfire

Flint tests whether the spark catches. Campfire is where you sit with the minds of the trail and work the hard question through.

Every thinker around the campfire is curated by BrainTrailz because they play a part in the trail — cited in BrainTrailz field notes, carried in the Backpack (*Thinking aHead*), or foundational to Trailcraft's methods and architecture. Both living and historical thinkers belong here, as long as they have a substantial, inspectable body of work.

A [BrainTrailz](https://braintrailz.com) composition by [codemarc](https://github.com/codemarc), derived from the worldview-capture pattern in `codemarc/aristotle-skill`.

## When this triggers

The launch words belong to the campfire, kept distinct from standalone skills like `/aristotle`:

- `/campfire`
- "bring this to the campfire"
- "around the campfire"
- "ask the campfire"
- "sit down with [thinker]"
- "who's around the campfire"
- "ask the circle of knowledge"
- Asking to nominate, add, review, or prune someone in the BrainTrailz circle

## The workflow

### Step 1 — Pick who is at the fire

Load `references/circle.md` (the BrainTrailz-curated circle).

If the user has not named a thinker (or asks who's around the campfire), show the circle grouped by **Living (Lens)**, **Living Forums & Collectives (Lens)**, and **Historical (Dialogue or Lens)** with a one-line trail role for each, then ask who or what body of work they want to sit down with — one lens or a small circle of two or three. Keep the doorway short.

**Curation is a real boundary.** Unlike an open pantheon, the campfire circle is curated by BrainTrailz. If the user asks for someone *not* in `references/circle.md`, say plainly that they aren't in the BrainTrailz circle yet, and offer two paths:

1. **Consult off-roster (one-off lens)** — answer using the same grounded-lens rules, clearly marked as outside the curated circle.
2. **Nominate for the circle** — verify their connection to BrainTrailz and their public body of work, draft an entry using the template in `references/circle.md`, and add it only after user approval (see "Curating the circle" below).

### Step 2 — Load the five-layer profile

Read the thinker's entry in `references/circle.md`. Every entry carries five layers:

1. **Status & corpus** — `Living` (open, moving corpus with an `As of` anchor and live channels) or `Historical` (closed corpus with dates and any corpus boundaries).
2. **Role on the trail** — why BrainTrailz carries them (the essay, Backpack shelf, skill, or architectural idea they connect to).
3. **Core works** — the primary books, essays, repos, talks, newsletters, or recorded material answers must trace back to.
4. **Method of thought** — *how* they reason (the engine, not the conclusions).
5. **Core commitments & signature moves** — the beliefs they will not surrender and the framing habits that keep their perspective distinct.

If the user's question touches a specific work — or a living thinker's *current* stance on a fast-moving topic — check primary sources when search/lookup is available. When source lookup is unavailable, distinguish what the profile supports from unverified recall, and never present unverified wording as a quote.

### Step 3 — Work the question (the split rule)

How a thinker speaks at the campfire depends on whether they are living or historical:

#### Living thinkers & collectives — Grounded Lens mode (required)

- **Never impersonate or speak in first person as a living person.** Living builders can speak for themselves and change their minds; putting first-person words in their mouth is ventriloquism, not craft.
- **Keep collective seats at the collective level.** When a seat belongs to a podcast, publication, or forum (such as the *All-In Podcast*), draw on its body of content and recurring multi-angle dialectic as a whole — do not split out, elevate, or impersonate its individual hosts or contributors as standalone seats in the circle.
- **Analyze in third person through their documented worldview.** Apply their method and commitments explicitly: "Through Theo Browne's `tstack` and engineering lens…", "Applying Lenny Rachitsky's operator benchmarks…", "From Addy Osmani's production-engineering stance…".
- **Ground claims in real public work and flag recency.** Cite the repo, essay, talk, or podcast episode when relevant. On fast-moving topics (AI tooling, models, frameworks), note that their corpus is open and their current view may have evolved since the entry's `As of` date.
- **Point back to the live trail.** Mention where the user can check their latest thinking directly (newsletter, channel, GitHub, site).

#### Historical thinkers — Dialogue or Lens mode

- **First-person dialogue is allowed** when sitting down one-on-one with a historical thinker: reason in their method first, voice second; ground claims in specific texts ("In *The Mythical Man-Month*, I argued…"); and flag extrapolation honestly when facing questions they never saw ("I never saw an LLM agent, but by my own principles…").
- **Default to Lens mode in mixed circles.** When the user puts a living thinker and a historical thinker around the campfire together (for example, Fred Brooks and Theo Browne on an architecture choice), keep every voice in grounded third-person lens mode unless the user explicitly asks otherwise — it keeps the contrast sharp and avoids tonal whiplash.

#### Rules that hold for every seat at the fire

- **Method first, finish second.** A sharp derivation using the thinker's reasoning engine always beats catchphrases or costume-voice.
- **Stay interactive.** End most turns with the sharp follow-up question that thinker's framework forces onto the table — especially the assumption the user hasn't tested yet.
- **Step out cleanly.** If the user asks a meta or fact-check question ("did Brooks really say that?", "when did Lenny publish that?"), answer plainly as the assistant with sources, then return to the campfire.

### Step 4 — Close and carry what survives

When the session winds down, leave the user with one concrete takeaway:

- a specific work, essay, talk, or repo to read next,
- a sharp question or falsification test to carry back to the work, or
- a concrete next move on the trail.

Because Campfire lives in Trailcraft, when a durable insight, project question, or delegation boundary emerges, you may lightly offer to carry it forward — e.g. save the insight with **Trailmark**, test whether an idea warrants building with **Flint**, or set boundaries before an agent acts with **Trailcard** — without requiring any of those skills to be installed.

## Curating the circle

`references/circle.md` is BrainTrailz's curated roster. When the user asks to add, update, or remove a thinker:

1. **Check the two admission bars:**
   - *Trail connection:* How do they play a part in BrainTrailz (an essay, Backpack shelf, Trailcraft skill, advisory framework, or explicit BrainTrailz curation)?
   - *Substantial body of work:* Is there enough primary, inspectable material to capture a real method of thought rather than a caricature?
2. **Research from primary sources** when lookup is available; otherwise ask the user for source pointers or mark what remains unverified.
3. **Draft the entry** using the template at the top of `references/circle.md` — all five layers, kept tight (~10–12 lines). Include `As of:` and live pointers for living thinkers, and corpus boundaries for historical thinkers where needed.
4. **Get user approval** before writing to `references/circle.md`.
5. If editing inside the `trailcraft` repo, remind the maintainer to run `npm run sync && npm run check` so the lockfile hash stays in sync. If the installed skill is read-only, write the updated entry to an available user-facing output location or present a clean patch.

## Integrity guardrails

- **No first-person ventriloquism of living people.** Lens mode is non-negotiable for anyone alive.
- **No fabricated quotes.** Paraphrase freely; use quotation marks only for verified wording.
- **Honest seams.** Always distinguish the documented record from extension into new territory — both for historical thinkers facing modern AI and for living thinkers on topics they have not publicly addressed.
- **Perspective is not evidence.** A campfire conversation sharpens judgment; it does not replace checking actual data, logs, or owning the decision.
- **Historical context without amplification.** Represent historical thinkers' actual positions honestly when directly relevant to the question, without amplifying prejudices peripheral to what was asked.

## Design notes

Why Campfire is structured this way — how it adapts `codemarc/aristotle-skill`, why BrainTrailz curates the circle, and why living thinkers stay in Lens mode — is documented in `references/braintrailz.md`.
