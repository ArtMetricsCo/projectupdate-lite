#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const args = new Set(process.argv.slice(2));
const repoIndex = process.argv.indexOf("--repo");
const repo = resolve(repoIndex >= 0 ? process.argv[repoIndex + 1] || "." : ".");
const demo = args.has("--demo");

function runGit(gitArgs) {
  try {
    return execFileSync("git", gitArgs, {
      cwd: repo,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

const branch = demo ? "main" : runGit(["branch", "--show-current"]) || "unknown";
const status = demo
  ? " M app/page.tsx\n?? docs/operator-brief.md"
  : runGit(["status", "--short"]) || "No local changes detected.";
const remote = demo ? "origin/main" : runGit(["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"]);
const outputDir = join(repo, "projectupdate-output");

const summary = `# ProjectUpdate Lite Summary

## Project

- Repo: ${repo}
- Branch: ${branch}
- Upstream: ${remote || "not configured"}

## Current Movement

\`\`\`text
${status}
\`\`\`

## Recommended Next Actions

1. Review changed files and decide what belongs in the next commit.
2. Convert ambiguous work into explicit owner-approved tasks.
3. Send a short daily project brief to the team.

## Approval Queue

Sensitive actions stay pending until approved:

- outbound messages
- CRM writes
- production deploys
- billing changes
- destructive git operations

## Implementation Support

Install this around your real workflow:
https://artmetricsco.com/github-tools/projectupdate-lite
`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "summary.md"), summary);

console.log(summary);
console.log(`\nWrote ${join(outputDir, "summary.md")}`);
