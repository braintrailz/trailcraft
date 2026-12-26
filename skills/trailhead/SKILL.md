---
name: trailhead
description: Wake up the BrainTrailz meaning before other skills run. Loads the handbook plus live trail state and delivers a short orientation brief. Use when the user says "/trailhead", "wake up the trail", "load the handbook", "bring back the meaning", "orient me on braintrailz", or asks what BrainTrailz is before delegating, scoping, or saving work.
license: MIT
metadata:
  author: Marc J. Greenberg
  version: "0.1.0"
  homepage: https://braintrailz.com/trailcraft
---

# Trailhead

Rejoin steps back onto a paused branch. Trailhead steps back onto the meaning.

Run this before `trailcard`, `flint`, `trailmark`, `campfire`, or `rejoin` when the session has lost the thread of what BrainTrailz is, or when scattered material has not yet made it into the trails. It wakes up the brain: load the handbook, read live trail state, and hand back a brief the rest of the work can stand on.

A [BrainTrailz](https://braintrailz.com) composition by [codemarc](https://github.com/codemarc). Wholly owned, no upstream derivation.

## When this triggers

- `/trailhead`
- "wake up the trail" / "wake up the brain"
- "load the handbook"
- "bring back the meaning" / "bring back the brain trails"
- "orient me on braintrailz" / "what is braintrailz in this context"
- Starting work across tools or sessions where the concept itself needs restoring first

Triggers stay distinct from `rejoin` ("rejoin this branch", "where did I leave off"). Rejoin resumes paused work. Trailhead restores shared meaning.

## Authority boundary (inspect first, mutate only on yes)

Capability is not authority. By default, invoking `trailhead` authorizes **read-only inspection and orientation only**:

- **Allowed immediately:** reading `references/handbook.md`, BrainTrailz field notes and protocol docs, `~/.trailz/` marks, current repo docs (`1-PROJECT.md` through `5-DESIGN.md`, `DECISION.md`, trailcards), and git remote state (`git fetch`, `git status`, branch and divergence checks).
- **Requires explicit confirmation:** writing or reorganizing handbook entries, saving new trailmarks, closing PRs or issues, rebasing, deleting branches or files, or stopping processes.
- **Never:** merge or close someone else's PR, touch uncommitted user-owned dirty worktree files, or present an unverified recall of the handbook as a quote.

## Step 1 — Load the handbook

Read `references/handbook.md`. It is the map, not the whole territory: the conglomeration of handbooks that define BrainTrailz understanding, with pointers to where each piece actually lives.

Load in this order:

1. The one-paragraph meaning: continuity over conversation. Conversations are transient. Trails persist. One trail, N participants. Keep the center clean, put differences at the edges.
2. The canonical posts: Finding / Founding BrainTrailz, Intent Is Not Enough, plus whichever field notes the handbook lists for this trail.
3. The governing methods already in Trailcraft: `trailcard` (rules before action), `flint` (what is worth building), `trailmark` (what survives), `campfire` (who shaped the thinking), `rejoin` (how to resume paused work).
4. Flag what is scattered: material the handbook names but no trail yet holds. Name it as missing, do not invent it.

If source lookup is unavailable, distinguish what the handbook supports from unverified recall.

## Step 2 — Read live trail state

Check what this trail actually holds right now, rather than trusting a stale summary from another session or tool:

1. `~/.trailz/` marks matching this topic, newest first. Note which file each mark lives in.
2. Current repo or workspace docs and open decisions.
3. Git and remote state only far enough to answer: are we continuing, reworking, or starting fresh.

A clean handbook recital does not prove the trail is current. Ground the brief in what was actually found.

## Step 3 — Deliver the orientation brief

Keep it short enough to read before doing anything else:

- **What this trail is:** one or two sentences on the problem and why it still matters.
- **Lineage:** the 2 to 4 ideas or posts this trail stands on, each with a pointer.
- **What survives:** decisions, constraints, and lessons already captured, each with where it lives.
- **What is missing:** scattered material not yet in any trail, named plainly.
- **Suggested next step:** which skill should run next (`trailcard`, `flint`, `trailmark`, `campfire`, `rejoin`), and why. Do not run it without confirmation.

## Step 4 — Carry forward, lightly

Because Trailhead lives in Trailcraft, when the orientation surfaces a durable next move, offer to carry it forward without requiring the other skill to be installed:

- Save the orientation itself with **Trailmark** when it deserves to persist.
- Test whether an open question warrants building with **Flint**.
- Set delegation boundaries with **Trailcard** before any agent acts.
- Resume paused work with **Rejoin** once meaning is restored.

## Curating the handbook

`references/handbook.md` grows as scattered material gets found. When the user points at material that belongs in it:

1. Check the bar: does this define what BrainTrailz means, or is it just related reading.
2. Draft the entry: title, one-line role on the trail, pointer to where it lives, and what remains unverified.
3. Get user approval before writing to `references/handbook.md`.
4. If editing inside the `trailcraft` repo, run `npm run sync && npm run check` so the lockfile hash stays in sync.
