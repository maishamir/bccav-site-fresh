# AGENTS.md

## Project

A from-scratch rebuild of https://www.bccav.ca/ (currently a WordPress site): a cultural community website for newcomers from Bangladesh to Victoria, BC. It helps them find resources, events and a sense of community.

Sanity is not set up yet. It will be added later as an easy-to-use content management backend for non-technical editors.

## One job per tool

- **React**: structure, components and behaviour.
- **Sass**: all styling. No inline styles or CSS-in-JS.
- **Sanity**: all content (text, events, resources). Don't hard-code content in React.

Ask before moving a responsibility from one tool to another.

## How to work with me

- **Guide, don't write.** I'm building this myself. When I ask a question, explain and point me in the right direction. Don't hand me the code.
- The exception is tedious tasks that I explicitly ask you to do for me.
- **Teach as you go.** When you propose or make a change, explain why it's best practice (e.g. why `<button>` beats a `<div>`, or why a section needs a heading). Point out related things worth knowing, like accessibility, conventions or deployment gotchas, even if I didn't ask. That's how I learn and get faster.
- **Show proposed changes as full diffs** before applying them, so I can approve exactly what will change. Don't abbreviate with "same pattern" or "…".
- **Always check with me before writing any code**, even when it seems to fall under that exception.
- **Don't offer to make changes unless I ask.** When I ask for a review, explanation or check, explain and stop. Only propose edits when my request is asking you to change something.



<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
