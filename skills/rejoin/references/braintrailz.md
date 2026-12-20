# BrainTrailz Composition Notes: Rejoin

Why this skill exists and how it adapts `catch-up` and `modernize` from Theo Browne's `t3dotgg/tstack` (MIT). Not a changelog.

## The origin: re-entering paused trails without becoming the integration layer

When you work across multiple repos, branches, experiments, and AI tools (Claude, Codex, Cursor, Grok, Gemini, Muse), returning to paused work after a few days is expensive. You either spend twenty minutes reconstructing context by hand, or you let an agent blindly resume from a stale chat summary that no longer matches `main`.

Theo Browne's `catch-up` and `modernize` skills in `tstack` nailed the core mechanics for that problem: verify against live state first, check for *conceptual* drift rather than trusting a clean git rebase, decide cleanly between dropping and continuing, and hand back a 15-second plain-English brief instead of a commit dump.

## What changed for BrainTrailz

Rejoin keeps those mechanics and reshapes four parts so the skill fits Trailcraft natively:

1. **Works beyond PR-heavy T3 Code teams.** T3-specific calls (`t3_thread_organize`, `unwatch_pull_request`, `leaving-pr-comments`) are removed. Rejoin works equally well on a solo local WIP branch with no PR yet, a stalled repo experiment, or a PR-backed team branch — and it also reads BrainTrailz trail artifacts (`flint` docs, `trailcard`s, `~/.trailz/` marks) when present.
2. **Inspect first, mutate only on yes.** In `tstack`, saying `"catch up"` immediately authorizes closing PRs, force-pushing, and cleaning up resources. BrainTrailz follows *Intent Is Not Enough* (`trailcard`): capability is not authority. Rejoin inspects freely, delivers the 15-second brief and disposition first, and asks before closing PRs, pushing, deleting branches, commenting, or stopping processes.
3. **Conserve before you cull.** On `DROP`, `tstack` clears the deck and settles. BrainTrailz borrows the conservation instinct from **Repack** and **Trailmark**: capture the 1–2 line reason or lesson before retiring obsolete work so dead ends stay part of the trail's learning record.
4. **Non-conflicting triggers.** Rejoin avoids `"catch up"`, `"catch me up"`, and `"modernize"` so anyone who carries both `tstack` and `trailcraft` gets zero trigger collision.

## Rejoin vs. Repack

- **Repack** is macro conservation: periodically stepping back across your whole Backpack, conserving lessons, and pruning tools.
- **Rejoin** is micro re-entry: stepping back onto one paused branch, PR, repo, or thread, checking whether it still belongs, conserving what it taught if you retire it, or getting back into stride in 15 seconds.

Conversations are transient. Trails persist.
