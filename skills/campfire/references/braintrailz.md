# BrainTrailz Composition Notes: Campfire

Why this skill exists and how it diverges from `codemarc/aristotle-skill`. Not a changelog.

## The lineage: from Aristotle to Campfire

`codemarc/aristotle-skill` was built around Steve Jobs' 1985 wish: capture a great historical thinker's worldview in a computer so a student can read their words and ask them a question. It works well as a standalone general-purpose skill — open roster, classical tutoring, deceased thinkers only.

Putting `aristotle` inside Trailcraft created two quiet tensions:

1. **Wrong scope.** Trailcraft is the BrainTrailz method kit — deciding what's worth building (`flint`), governing agent action (`trailcard`), keeping what survives (`trailmark`). A general-purpose historical tutoring pantheon stood slightly off to the side of the trail.
2. **Missing half the minds on the trail.** BrainTrailz doesn't just lean on Brooks, Dijkstra, Drucker, and Adams. It also leans heavily on living builders and thinkers carried right in the Backpack (*Thinking aHead*) — people like Theo Browne, Lenny Rachitsky, and Addy Osmani — whose public work actively shapes how Marc builds and advises.

Campfire resolves both tensions cleanly. `aristotle` stays standalone under `codemarc/aristotle-skill`; `campfire` takes its seat inside `trailcraft` with its own motif, rules, and non-conflicting launch words.

## Why BrainTrailz curates the circle

In `aristotle`, the roster is a memory aid, not a gate — any deceased thinker with published work fits.

In `campfire`, **curation is the point**. A thinker earns a seat around the fire because they actually play a part in BrainTrailz: cited in field notes, carried in the Backpack, foundational to a Trailcraft skill, or deliberately added by BrainTrailz curation. Each entry therefore adds a fifth layer — **`Role on the trail`** — on top of Aristotle's four (`Core works`, `Method of thought`, `Core commitments`, `Signature moves & voice`).

That turns the roster from a generic list of famous names into an inspectable intellectual lineage of the trail itself.

## Why living thinkers stay in Lens mode

`aristotle`'s guardrail against channeling living people was never legal boilerplate — it was an integrity rule:

> Living people can speak for themselves; putting first-person words in their mouth is ventriloquism, and their views still evolve.

Campfire keeps that integrity rule intact instead of weakening it. Living thinkers are welcome at the campfire, **strictly in Grounded Lens mode**:

- Third-person analysis applying their documented method and public work — never first-person roleplay.
- An explicit `As of` date on every living entry so corpus drift stays visible on fast-moving topics like AI tooling.
- Pointers back to their live channels so the user can hear what they actually say today.

Historical thinkers keep optional first-person dialogue (the Jobs 1985 pattern), while **mixed circles default to Lens mode** so a conversation between Fred Brooks and Theo Browne compares two real reasoning engines cleanly without tonal whiplash.

## Why Campfire lives inline in Trailcraft

`flint`, `trailcard`, and `trailmark` each keep their own repo because they are standalone, domain-general methods. Campfire's roster *is* BrainTrailz's curated bench — it evolves alongside BrainTrailz essays, Backpack updates, and Trailcraft methods.

Authoring it inline (`"source": "inline"` in `trailcraft.sources.json`) keeps the center clean and avoids premature repo sprawl. If Campfire ever earns its own independent community or release cadence, promoting `skills/campfire/` to its own repo and switching `"inline"` to `"git"` takes minutes.

## Distinct launch words, zero collision

Someone who likes BrainTrailz may reasonably install both `trailcraft` and `codemarc/aristotle-skill`. Campfire therefore avoids Aristotle's triggers (`channel`, `/aristotle`, `what would [thinker] say`) and anchors cleanly in its own motif (`/campfire`, `bring this to the campfire`, `around the campfire`, `ask the campfire`, `sit down with [thinker]`, `ask the circle of knowledge`).

Flint sparks the fire. Campfire gathers the minds around it. Trailcard sets the rules before acting. Trailmark keeps what survives.

Conversations are transient. Trails persist.
