# ProjectUpdate Lite

ProjectUpdate Lite is a free starter for founders and small teams that need one daily project control loop instead of scattered repo checks, Slack messages, and manual status updates.

It produces a local project brief, flags approval-needed work, and gives you a simple queue format you can extend into Jira, Slack, Notion, or Google Workspace.

## What It Does

- Reads the current git branch and working tree status.
- Creates a markdown project brief.
- Separates changed files from approval-needed actions.
- Writes a local `projectupdate-output/summary.md`.
- Keeps execution approval-gated by default.

## Quick Start

```bash
npm install
npm run demo
node ./bin/projectupdate-lite.mjs --repo .
```

## Paid Implementation Support

Need this installed around your real repos, Slack, Jira, Notion, calendar, and owner approval flow?

Book an ArtMetrics ProjectUpdate install:

https://artmetricsco.com/github-tools/projectupdate-lite

## Good Fit

- founders with multiple active products or client builds
- agencies that need cleaner delivery visibility
- small teams that live across GitHub, Slack, Jira, and docs

## Guardrail

ProjectUpdate Lite prepares summaries and approval queues. It does not execute sensitive actions unless your team explicitly wires and authorizes that behavior.
