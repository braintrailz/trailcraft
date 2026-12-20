---
name: rejoin
description: Step back onto a paused trail, branch, PR, or repo — verify live state and conceptual drift, deliver a 15-second re-entry brief, and get confirmation before modernizing or retiring obsolete work. Use when the user says "/rejoin", "rejoin this", "rejoin the trail", "rejoin this branch", "where did I leave off", "is this branch still needed", or wants to pick up stalled work across tools or sessions.
license: MIT
metadata:
  author: Marc J. Greenberg
  version: "1.0.0"
  homepage: https://braintrailz.com/trailcraft
---

# Rejoin

Step back onto a paused trail without paying the full re-orientation tax — or retire dead work cleanly without losing what it taught you.

A [BrainTrailz](https://braintrailz.com) composition by [codemarc](https://github.com/codemarc), adapted from `catch-up` and `modernize` in Theo Browne's [`t3dotgg/tstack`](https://github.com/t3dotgg/tstack) (MIT).

## When this triggers

Launch words stay distinct from `tstack`'s `"catch up"` / `"catch me up"` and `"modernize"`, so both kits can live side by side without collision:

- `/rejoin`
- "rejoin this"
- "rejoin the trail"
- "rejoin this branch"
- "where did I leave off"
- "is this branch still needed"

## Authority boundary (inspect first, mutate only on yes)

Capability is not authority. By default, invoking `rejoin` authorizes **read-only inspection and diagnosis only**:

- **Allowed immediately:** `git fetch` (read-only remote refresh), checking `git status`, branches, divergence, logs/diffs, reading PR/issue/CI status (e.g. via `gh` if available), inspecting local project docs (`1-PROJECT.md`–`5-DESIGN.md`, `DECISION.md`, `trailcard`s), and reading matching `~/.trailz/` marks if accessible.
- **Requires explicit confirmation (unless an active Trailcard or the user's message already granted it):** closing PRs or issues, posting GitHub comments, rebasing branches, force-pushing, deleting branches or files, or stopping running processes.
- **Never:** merge or close someone else's PR, touch uncommitted user-owned dirty worktree files, or kill processes by port, process name, or wildcard pattern.

## Step 1 — Read live reality (not just the last chat)

Check the actual state of the work rather than trusting stale summaries from an earlier session or another AI tool:

1. **Git & remote state (when in a git repo):**
   - Fetch latest `origin` (if a remote exists) and record the current branch, pre-rebase head SHA, dirty worktree state, and divergence from the default branch.
   - If GitHub CLI (`gh`) or repository context is available, check whether an associated PR or issue was already merged, closed, superseded, or reviewed.
2. **Trail artifacts (when present):**
   - Check for a Trailcard, `flint` project docs (`1-PROJECT.md`–`5-DESIGN.md`, `DECISION.md`), recent plans, or a matching `~/.trailz/<project>.md` trail file so original intent and prior decisions stay visible.
3. **Conceptual drift check — modernize the idea, not just the branch:**
   - Inspect commits and merged PRs on the default branch since divergence:
     - Does the original problem still exist, or was it solved, removed, or obsoleted by newer architecture?
     - Did APIs, types, schemas, file paths, or ownership boundaries change underneath this work?
     - Is someone else's merged or further-along PR already covering it?
     - Would landing this restore old behavior or create two ways to do the same thing?
     - Is it still worth the user's attention?

A clean git rebase does not prove the work still belongs.

## Step 2 — Choose a disposition

Pick one clear disposition before proposing any action:

- **`CONTINUE`** — The goal still matters and the design still fits. Ready to resume (and rebase/modernize if behind base). Use `CONTINUE` whenever dropping is a borderline call.
- **`REWORK`** — The goal still holds, but base-branch or architectural drift means a mechanical rebase would preserve the wrong design. Name the smallest credible rewrite instead of pushing stale code.
- **`DROP`** — Clear evidence that the work is merged, superseded, fixed elsewhere, or obsolete. Choose `DROP` only when the evidence is unambiguous.

## Step 3 — Deliver the 15-second re-entry brief

Lead with the disposition and a plain-English brief the user can scan in 15 seconds. No commit-log dumps, no diff play-by-play:

- **Disposition:** `CONTINUE` | `REWORK` | `DROP` — one-line reason grounded in observed evidence.
- **What this is:** One sentence on the problem and why it still matters (or why it no longer does).
- **Where it's at:** Branch/PR/issue link (if any), local dirty state, trail artifacts found (`flint`, `trailcard`, `~/.trailz/`), conceptual drift against base, and live CI/check/review state.
- **What's left:** 1–3 bullets on real blockers or remaining slices (for `DROP`: what lesson should be conserved and what stale artifacts would be cleared).
- **Next step:** One concrete recommendation first — plus the exact list of mutations waiting for the user's go-ahead.

Stop here and wait for confirmation before executing Step 4A or Step 4B (unless the user already authorized execution up front).

## Step 4A — If the user approves `DROP` (conserve, close, clean up)

1. **Conserve before you cull:** Distill the 1–2 line reason the trail ended or what the experiment proved. Offer to save that note to `~/.trailz/` (via **Trailmark**, if used) or include it in the closing receipt so the lesson survives the cleanup.
2. **Close own PRs/issues (if applicable):** Close only PRs and obsolete issues opened for this work, with a concise one-line reason. If closing in favor of a teammate's *open* PR, leave the shared issue open for their PR to close and offer/post a short handoff comment linking ours and asking them to flag the user if theirs stalls. Never merge or close a teammate's PR.
3. **Clean up by explicit handle only:** Delete obsolete local/remote branches or stop task-started processes/resources (dev servers, watchers, tunnels, temp DBs) strictly by recorded handle (exact branch name, task ID, or PID after verifying its command line) — never by port, process name, or pattern. Leave shared data, unhandled items, and dirty user worktree files untouched and note them plainly.
4. **Leave a receipt:** Report every action taken and anything left untouched or blocked.

## Step 4B — If the user approves `CONTINUE` or `REWORK`

- **On `CONTINUE` (modernize):**
  - If the active checkout has uncommitted user edits, use a **disposable worktree** so user files stay untouched.
  - Rebase onto the freshly fetched default branch, resolving conflicts to preserve both original intent and newer base invariants (stop and switch to `REWORK` if a conflict reveals an architecture clash).
  - Verify preserved intent with `git range-diff` and run focused checks/tests for the touched area.
  - If there is a remote PR branch and pushing was approved, push with `--force-with-lease` against the recorded pre-rebase head SHA. With no PR yet, leave the clean local branch ready to work on.
  - Report check results and the single next coding/review step.
- **On `REWORK`:**
  - Do not push a mechanical rebase. Outline the smallest credible rewrite (or offer to rescope with **Flint** if the project boundary itself shifted) and confirm the slice before editing.

## Principles

- Read live evidence before trusting an old chat summary.
- Modernize the idea, not just the branch.
- Conserve the lesson before culling the dead end.
- Inspect freely; mutate only with explicit authority.
- Keep the brief scannable in 15 seconds.

## Design notes

Why Rejoin adapts `tstack`'s `catch-up` and `modernize` this way — and how it sits alongside `Repack`, `Trailcard`, `Flint`, and `Trailmark` — is documented in `references/braintrailz.md`.
