# Website, docs and launch

Product version: **v0.1.0**. Planning only. This document defines production criteria, not a release announcement.

## Release authority

| # | Topic | Rule |
|---|---|---|
| Q1519 | Future scope | Only the explicit future list in Q500 and separately identified proposals fall outside the production plan. No future version numbers are assigned |
| Q1520 | Production scope | The complete integrated stages 1–4, all three agents, Linux packages, verified installation and updates, docs, website and changelog. Required controls and recovery come before convenience |
| Q1521 | Proof that it's complete | Three new users each reach a first real reply from the staged website without help. Record time and blockers with and without prerequisites. Cover all three agents across the trials |
| Q1522 | Public announcement | Announcement is a separate owner action after an approved release. No automatic posts |
| Q1523 | Testing before production | Private, identified test builds only. No scheduled public beta. The owner decides if and when anything becomes public |
| Q1524 | Version authority | The product stays exactly `v0.1.0` until the owner explicitly declares it production-ready and names the next version. Nothing else changes it. No stage-based numbers, automatic bumps, public previews or moving release tags |
| Q1525 | Candidate stabilization | Two weeks of fixes only before a readiness review. A material feature change restarts the window. Time passing is not approval |

## The website

| # | Topic | Rule |
|---|---|---|
| Q1526 | Pages | Home, Download, Docs, Changelog, Privacy |
| Q1527 | Look | Your theme: square, quiet, light or dark like your system |
| Q1528 | Top of Home | Name, approved sentence, verified package instructions with optional Copy and a real release-matched capture. While held, show Q1562 only |
| Q1529 | The sentence | "Run Claude, Codex and Antigravity on Linux, and stay in charge." |
| Q1530 | Below it | Four short parts with a picture each: work in parallel, approve, review, go back |
| Q1531 | Bottom of Home | Free, MIT, no d7code account or tracking, separate vendor requirements and a link to GitHub |
| Q1532 | Never on it | Testimonials, counters, pop-ups, a newsletter, a cookie banner |
| Q1533 | Screenshots | Generate one overview plus parallel work, approval, review and restore in both themes from the actual build with seeded data. Reuse them in store, press and README. No personal data or invented controls |
| Q1534 | Moving pictures | One 20-second click-to-play recording with keyboard controls, poster and descriptive transcript. Captions for meaningful audio. No autoplay or download on page load |
| Q1535 | Download page | Ordinary anchor-linked sections for Arch, Ubuntu/Debian, Fedora and Other. Signed native packages first with matching checksums, requirements and offline verification steps. Tabs and Copy are enhancements |
| Q1536 | Also on that page | Include supported matrix, verification, older builds, uninstall and recovery. Show a channel only after the owner releases it. No dead download buttons |
| Q1537 | Changelog | Written for people: New, Better, Fixed. The app shows the same text after an update |
| Q1538 | Privacy page | Disclose Q170 network flows and recipients, GitHub and Cloudflare request metadata, vendor accounts, private storage, retention, backups and memory controls if adopted |
| Q1539 | Link previews | Static Open Graph metadata, description and alt text. Build the preview from the approved sentence and a real screenshot only after the build exists |
| Q1540 | Speed | Under 200 KB transferred per initial page excluding images. Include HTML, CSS, initial JS and fonts. Defer search and video. Verify navigation, instructions, downloads and copyable text with scripts off |
| Q1541 | Accessibility | WCAG 2.2 AA. Keyboard and screen reader paths, meaningful alternatives, zoom, focus and reduced motion checks on real pages |
| Q514 | Comparing with rivals | Not on the website |

## The docs

| # | Topic | Rule |
|---|---|---|
| Q1542 | Built with | Static Astro and Starlight docs with opt-in local search loading and a regular linked task index usable without JavaScript |
| Q1543 | Order | Start here, Everyday use, Agents, Projects and git, Safety, Customising, Linux, Reference, Problems, Contributing |
| Q1544 | Start here | “Your first session”. Show prerequisites and measured timing, not an unconditional five-minute promise |
| Q1545 | Reference: shortcuts, settings, `d7code.json`, the `d7code` command, error messages | Made from the code, so they can't go out of date |
| Q1546 | Every page | One task, short, with a picture only when it helps |
| Q1547 | From the app to the docs | Each stable error code has a help destination with cause, safe next action and redacted example. Verify anchors, preserve redirects after renames and include an offline explanation |
| Q1548 | For AI agents | Every page also as plain Markdown, plus an `llms.txt` list |
| Q1549 | Which version | Pin docs, site screenshots, commands and release notes to the same approved manifest. Mark channel-only pages. While held, distinguish planning from instructions for a shipped version |
| Q1550 | Mistakes | "Edit this page" opens it on GitHub |
| Q1551 | Checked automatically | Check links, anchors, redirects, settings, examples, CLI flags, asset references and both script-enabled and script-free first-run paths |
| Q184 | Docs | Written in the repo, published to the website |

## The install script

| # | Topic | Rule |
|---|---|---|
| Q1552 | Optional installer | Download and independently verify a pinned version before execution. Preview exact changes and system selection. Require consent through the controlling terminal. Non-interactive execution fails without explicit non-interactive intent |
| Q1553 | Arch | Show the verified recipe, origin and differences. Only use a supported helper after review. Otherwise offer manual instructions |
| Q1554 | Your password | Only system package operations may request elevation through a system-controlled prompt. No app password entry, capture or logging |
| Q1555 | Options | Explicit channel, AppImage, uninstall and non-interactive options. None bypass trust, version, signature, platform or data-protection checks. Uninstall does not delete user work |
| Q1556 | Testing | Run affected installer checks on every relevant change. Full install, abort, repeat, upgrade, rollback, dual-channel and uninstall matrix before promotion |
| Q1557 | Software centres | Validate channel IDs, hicolor icons, desktop actions, AppStream metadata and screenshots. Inspect listings in Discover and GNOME Software with actual package sources, not XML alone. Use [asset checks](../review/assets.md) |

## Hosting and domain

| # | Topic | Rule |
|---|---|---|
| Q966 | Website and docs | A static Astro site on GitHub Pages, at used7code.com |
| Q1558 | Website code | `apps/website`, in the same repo |
| Q1559 | Going online | Docs fixes at once. Download page and changelog with each release |
| Q1560 | The domain | Verify domain control, DNS delegation, HTTPS and package endpoints before publication. Document registrar and DNS recovery. No packaging dependency on a domain before control is verified |
| Q1561 | If the domain ever runs out | Track expiry and backup ownership. If a host fails or changes hands, stop unverified fetches and offer an independently verified fallback. No unsigned redirect |
| Q1562 | Until stage 4 | While held, at most a planning page with name, intended use and repository link. Stage 4 rehearses complete pages privately. No implied download or public launch |
| Q1563 | Old packages on our source | Budget for up to five builds per released channel by actual storage, operations and retention, not a presumed free tier. Before publishing check capacity, alerts and signed fallback access. Retire only verified unreferenced files |
| Q1564 | Counting visitors | No. GitHub already shows download numbers |

## Launch

| # | Topic | Rule |
|---|---|---|
| Q1565 | Announcing | Texts are prepared for GitHub, Hacker News and Reddit. You decide where to post, and you post |
| Q1566 | First two weeks after an owner-approved launch | Fixes only. No automatic version change |
| Q1567 | Bug reports | Issue forms ask for reviewed, redacted excerpts only. Show a private route for sensitive reports. No automatic submission |
| Q1568 | README after authorized release | Reuse the approved sentence, screenshot, verified installation instructions and version manifest from the website |
| Q1569 | Icon, screenshots and description for articles | One folder in the repo |

## Release checklist

The product version remains `v0.1.0` in the app, CLI, site and manifests. Numeric-only fields use `0.1.0`. Do not append a prerelease suffix or assign a new product version for testing. Distinguish internal candidates by a separate immutable build ID, commit, channel, target, package revision and digest. Compare update sequence and data schema independently. Archive tags identifying research are not product releases.

The owner reviews a single candidate record. Each item needs the exact build, test date, platform, responsible tester, result and linked evidence. **All items below are pending.** Unknown, missing, untested or failed means not ready.

- [ ] Complete all required features in stages 1–4. Run their combined workflows on a packaged build. No hidden unfinished production feature, temporary placeholder or blocked required integration.
- [ ] Pass the [risk gates](stage-zero.md) and whole-app tests. No known unresolved security, privacy, data-loss or production-blocking defects. Recheck previously failing cases.
- [ ] Verify real accounts, confirmed distribution and sign-in paths for all three agents. Show exactly what each mode can and cannot do.
- [ ] Pass performance, keyboard, Orca, scaling and recovery checks on the declared systems. Demonstrate offline use, backup recovery, upgrades, rollback and simultaneous channels.
- [ ] Verify installation, signing, metadata, support and security contacts, local help, release notes, links and media for the proposed build. Complete the three unaided user trials and Q594 daily use.
- [ ] Complete stabilization. Record the owner’s explicit production decision and the exact next version separately from permission to publish. A change to the candidate invalidates affected evidence and any previous approval.

A complete checklist only makes the project eligible for review. The owner can keep `v0.1.0` indefinitely. Never infer a version change, publication, announcement or deployment from a commit, date, passing tests or branch cleanup.
