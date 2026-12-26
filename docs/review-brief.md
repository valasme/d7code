# Brief for a review of the d7code plan

You are reviewing a plan. No product code exists yet. Your job is to find what is wrong, missing or risky before anyone builds it.

## Read in this order

1. [Glossary](../GLOSSARY.md)
2. [Spec](spec/README.md) and all of its pages
3. [Theme](design/theme.md)
4. [Decision records](adr)
5. [Research](research): what was measured or tried

The [list of answers](plan.md) is history. Open it only to see where a rule came from. Where the two differ, the spec wins.

## What to look for

1. **Contradictions** between rules, or between a rule and a decision record.
2. **Gaps**: a situation a user or an agent can get into that no rule covers.
3. **Safety**: a way an agent, a web page, a repository or a file could get around approvals, reach secrets or lose the user's work.
4. **Things that can't work** on Linux, in Electron, in git, or with the interfaces Claude, Codex and Antigravity really offer. Check the vendors' current documentation, and say which version you looked at.
5. **Scope**: check the build order and dependencies. Stages 1–4 stay in scope for production. Only the owner can authorize a version change from `v0.1.0`.
6. **Stage 0**: whether the risk tests really cover the biggest risks.

## Already decided, please don't reopen

Linux only. Electron, TypeScript and React. Free, MIT, no account, no tracking. The three agents. The name. The owner's theme and its square corners. No mock-ups in the plan. Trademark and legal questions.

If one of these makes something impossible, say so. Otherwise leave it.

## How to report

Sort the findings with the most serious first. For each one:

- **Rule**: the number, such as Q1281, or "missing".
- **Problem**: one or two sentences.
- **Example**: the exact situation in which it goes wrong.
- **Fix**: what you would write instead.
- **Sure or not**: "checked", with a link or how you checked it, or "suspected".

Leave out praise, summaries and style remarks. If a page has no problems, say so in one line.

## Follow-up reviews

Use the [resolution index](review/resolutions.md) to check each earlier finding against the current rule. For an open issue, include the fixture, observable expected result, evidence, affected release requirement and safe fallback. Distinguish a corrected requirement from a passing implementation. Do not treat an archived prototype or the version number as release evidence.
