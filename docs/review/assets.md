# d7code asset brief

> Asset plan for `v0.1.0`. Public delivery is subject to [owner approval](../spec/12-website-and-launch.md#release-checklist). If the [memory proposal](../spec/13-project-memory.md) is adopted, reuse the existing book, history, pencil, pause and delete controls. Add test captures for suggestion, conflict, stale, revoked and empty states. No new brand artwork is required.

**Draw four designs in Vectorcraft.** Make the stable and Nightly launcher icons first. Add the normal and waiting tray symbols when the tray is built. Derive the small gray 7 for Home from the launcher. Use the chosen Lucide library for controls. Capture the product only when there is a real build.

[Item-by-item checklist](assets.csv) · [Plan review](README.md) · [Interface](../spec/06-interface.md) · [Linux](../spec/09-linux.md) · [Launch](../spec/12-website-and-launch.md)

This is an inventory and production brief, **not** completed artwork, a UI mockup or a requirement to ship every variant. It covers the accepted plan at `91872f0`, including deferred features. Colors and exact sizes not specified in the plan are proposals. Code-generated families such as localized labels, every language grammar, changing error pages and every future screen cannot be enumerated as finished files until the code exists. Their owners and generation rules are included.

## Read the checklist

The CSV contains 508 work items and uses, not 508 unique files. `A001`–`A006` cover the identity; `A007`–`A096` desktop delivery; `A097`–`A105` type and notices; `A106`–`A340` icon choices; `A341`–`A363` themes, states and audio; `A364`–`A435` web, demo, press and screenshots; `A436`–`A468` help; `A469`–`A499` test assets; `A500`–`A508` later families. Stage numbers are suggested first use. Stage 0 is proof work and stage 5 is after production. The Rules column gives context, not a claim that the owner chose that filename or icon.

| Filter | Items | Meaning |
|---|---:|---|
| Core | 102 | Proposed production baseline to serve explicit requirements, including reusable masters and metadata. |
| Suggested | 318 | Recommended exports, mappings or delivery choices. Drop unused variants. |
| Optional | 29 | Only when a platform, guide or audio choice justifies it. |
| Test only | 31 | Reproducible fixtures and baseline families. Do not package them with the app. |
| Later | 28 | References for deferred features, not a production art queue. |

For original artwork, filter **Make or source = Draw**. For the developer, start with Core plus the icons for the current stage. A `Reuse` row is a destination for an existing file; do not redraw it. `Code` means live text, CSS or an accessible view, not an image. `Capture` means an actual application build with controlled test data.

## 1. One Vectorcraft file, four artboards

The reference editor for this plan is Vectorcraft 0.27.0. Its upstream v0.27.0 documentation lists SVG import/export, PNG, JPEG, WebP and Export for Screens.[61] Use `brand/d7code.vectorcraft` for editable paths. Save delivery SVGs separately. Vectorcraft itself was not launched or export-tested in this review.

| Artboard | Brief | Check at actual size |
|---|---|---|
| `stable` | Q733: black square, solid white 7. Keep the horizontal bar and diagonal plain, with enough space around them. Convert the numeral to a path rather than an outlined stroke. | Readable as 7 at 16 and 32 px; still a square on white, gray and black desktops. |
| `nightly` | Q816: visibly different tile color. Suggested addition: a cutout at the top right, away from the numeral. Do not put a tiny N over the 7. Use “d7code Nightly” in launcher text. | Put both launchers side by side, then remove color. The Nightly cue must remain distinct from tray attention. |
| `tray-idle` | Single-ink silhouette of the same 7, transparent surrounding area. Produce dark and light ink. | Recognizable at 16, 22 and 24 px. Check against both panel colors. |
| `tray-waiting` | Q463: add a separated, solid attention mark at the bottom right, with a clear gap. Keep this distinct from the Nightly cutout. | Switch between idle and waiting on a monochrome panel. The mark remains visible without flashing or color. |

Draw launchers on a 128-unit grid and tray symbols on a 24-unit grid. GNOME recommends the 128-pixel design space and a separate small symbolic version.[92] Design space does not limit the exported size. Inspect tiny exports pixel by pixel; create optical corrections on named layers for 16 and 22 px only when necessary. Reuse the stable numeral as `brand/seven.svg` with `currentColor` on Home (Q1489). Use text for the name, not a bitmap wordmark.

**Handoff:** maintain original paths, a tiny-size group, clear layer names, and an export list. Delivery SVGs get a correct viewBox, no scripts, remote resources, embedded fonts, unnecessary metadata or editor-only filters. Export transparent sRGB PNGs with no colored fringe. Keep the intentional black tile opaque. Compare each at normal scale and on fractional-scale panels before accepting it.

## 2. Linux delivery

- **Proposed identities**, conditional on control of the domain: `com.used7code.d7code` and `com.used7code.d7code.nightly`. Use the same stem consistently for desktop entry, icon lookup and matching running-window identity. Do not confuse this with the package name or CLI. Keep one explicit default handler for `d7code://`; Nightly must not silently replace it. The desktop key and icon lookup rules are documented by freedesktop.org.[99][21]
- **Icon set:** install a 48×48 PNG in `hicolor/48x48/apps`. This is the icon specification’s minimum recommendation.[21] Also export scalable SVG plus suggested PNG sizes 16, 22, 24, 32, 64, 96, 128, 256 and 512. Provide a symbolic variant per channel. Test both real desktop themes and application menus. Reuse a PNG for Electron window and notification APIs rather than depending on SVG decoding.[38][67]
- **Tray:** two channels × two states × two inks × seven sizes = 56 potential rasters, not 56 drawings. The 32, 44, 48 and 64 variants help at high density. Only package the sizes the tested backend uses. Electron prefers StatusNotifierItem on Linux with a GtkStatusIcon fallback; a panel may not exist.[11] Check GNOME without a tray, KDE, Sway and Hyprland, a theme switch, desktop restart, a withdrawn request and both channels at once. If panel color is unknown, test a neutral symbol with a contrasting keyline. Do not select ink solely from the app theme.
- **Launcher actions:** derive the New session action from the desktop entry’s Actions list and matching action group. Provide an ordinary menu path too; a launcher may not show actions.[40] Use the channel app icon for OS notifications. Notifications do not require a separate illustration.[100]
- **AppImage:** one matching root desktop file, root icon, `.DirIcon` link and executable AppRun. The first three belong to the asset list. AppRun is packaging code. Keep `Icon=` extensionless for lookup and match the root basename.[24] Reuse the native files for deb, rpm and Arch. Never generate a second visual set by CPU architecture.
- **Store listing:** include an AppStream `.metainfo.xml` file with component ID, matching desktop launchable, developer, summary, description, category, metadata and project license fields, URLs, release details and screenshot captions.[23] Choose one default screenshot. Prefer PNG; the 16:9 target here is a production choice, not a universal requirement.[39] Ensure repository metadata actually reaches each software center. A valid XML file alone does not prove Discover or GNOME Software will list an externally distributed package.

Validate with `desktop-file-validate`, `appstreamcli validate --pedantic` and `appstreamcli validate-tree` against the staged install when available. Then inspect real installed entries after install, update, channel coexistence and uninstall. These are release tests to run later, not passed checks.

## 3. Use existing resources

**Controls.** The CSV maps 235 uses to 234 different exported Lucide components. `Trash` is shared by Delete and cleanup. Of those uses, 216 are suggestions for stages 1–4 and 19 are later. I checked every name against both the icon index and the public exports of `lucide-react` 1.96.0.[60][78] The map is a selection list, not a reason to show 235 icons or add controls. Use individual imports for visible actions, not a whole-library dynamic lookup.[25] Keep the bundled license notices, including inherited notices.[45]

Use one glyph for one meaning. Prefer words for risk, permissions, account ownership, approval scope, unverified results and irreversible changes. At 16–20 CSS px, give the surrounding control at least 24 CSS px of target area where possible; WCAG specifies exceptions. A 32 px row is not a guarantee of a sufficiently wide target.[28] Decorative icons stay out of the accessibility tree; icon-only buttons need a name that describes the action. Test focus, not just hover.

**Type.** Use Inter for labels and copy, JetBrains Mono for code, diffs and terminal. Keep the open font license files with the distributions.[26][27] The CSV font names are local aliases, not a promise about upstream filenames. Fit regular, medium and semibold UI plus italic text, regular/bold and italic terminal output. Use variable fonts where the concrete files support the requested faces; otherwise bundle static faces. Retain system fallback. Check tabular figures, glyph widths, combining marks, Greek, CJK and mixed-direction examples before finalizing. Do not fetch a font on first launch.

**Syntax and math.** I checked the four planned theme IDs against `@shikijs/themes` 4.8.2: `github-light-default`, `github-dark-default`, `github-light-high-contrast`, `github-dark-high-contrast`.[101][103] Keep theme licenses and a generated syntax-grammar manifest. Do not assume palette contrast from a theme’s name.[95] Mermaid diagrams are rendered content, not artwork to draw.

For KaTeX, preserve the CSS font references and lazy-load local assets.[96] The checked 0.19.2 package has these 20 WOFF2 files under `dist/fonts/`; include the exact ones referenced by the final CSS, their notices and any fallback formats that CSS still uses.[102][104] These are the members of A104, not extra work items:

- `KaTeX_AMS-Regular.woff2`
- `KaTeX_Caligraphic-Bold.woff2`
- `KaTeX_Caligraphic-Regular.woff2`
- `KaTeX_Fraktur-Bold.woff2`
- `KaTeX_Fraktur-Regular.woff2`
- `KaTeX_Main-Bold.woff2`
- `KaTeX_Main-BoldItalic.woff2`
- `KaTeX_Main-Italic.woff2`
- `KaTeX_Main-Regular.woff2`
- `KaTeX_Math-BoldItalic.woff2`
- `KaTeX_Math-Italic.woff2`
- `KaTeX_SansSerif-Bold.woff2`
- `KaTeX_SansSerif-Italic.woff2`
- `KaTeX_SansSerif-Regular.woff2`
- `KaTeX_Script-Regular.woff2`
- `KaTeX_Size1-Regular.woff2`
- `KaTeX_Size2-Regular.woff2`
- `KaTeX_Size3-Regular.woff2`
- `KaTeX_Size4-Regular.woff2`
- `KaTeX_Typewriter-Regular.woff2`

The three npm archive checks used the registry integrity metadata and read the package contents without installing or executing them. They establish that the exports and files exist, not that they render correctly in a future release. Rebuild the inventory from the locked dependency versions before shipping.

## 4. Draw with code, not raster images

| Surface | Contract |
|---|---|
| Theme | Light, dark, high contrast, and alternate blue/orange diffs. Test foreground and background pairs for selection, disabled, focus, hover, dangerous and nested states. Keep square corners. See F56 in the review. |
| Session | Working: small ring, static under reduced motion. Needs you: distinct question mark plus amber. Failed: distinct cross plus red. Done: check and label in session; no unnecessary sidebar mark. Archived: archive label. Unread: dot. Settled and Snoozed are overlays, not new session states. |
| Permission | Exact scope and actor, mode label, full-access edge, request changed/withdrawn, unavailable and concurrent decisions. Never communicate a grant by color alone. |
| Git | Added, removed, moved, changed, word-level, selected, commented, checked, outdated, conflict, binary and hidden whitespace. Include text or symbols and correct old/new line numbers. |
| Other | Context fraction or unknown, usage units, elapsed time, badges, terminal ANSI palette, visual bell, progress without invented percentages, small scrollbar marks and labeled charts. Use live text. |
| Empty and error states | A specific cause and safe next action, not a set of illustrations. Cover missing agent, no Git, missing folder, offline, empty history, expired sign-in, interrupted work, no changes and low disk. |

Q236 asks for one quiet sound, off by default. Prefer a single system notification cue where supported. If the system sound cannot satisfy the design, source one original, nonmusical sound and suppress duplicates. Electron offers `silent`, but target support and DND behavior need real desktop checks.[67] No terminal bell audio (Q1075), completion jingle, or custom notification artwork.

## 5. Actual product media

Q1528–Q1534 imply **five scenes in light and dark: ten source images**. Use a synthetic repository, local fake backend, deterministic time and consistent branch names. Never redraw UI in Vectorcraft or manufacture an ability the release lacks. The suggested capture master is a 1600×900 PNG at a reproducible scale. For each scene create `captures/<scene>-light.png` and `captures/<scene>-dark.png`.

| Scene | What the reader should learn | Suggested description, adjust to match the final capture |
|---|---|---|
| `overview` | Where work, attention and changes live | One session shows an edit while another is waiting for permission. |
| `parallel` | Sessions use separate workspaces | Claude, Codex and Antigravity show different work states in one project. |
| `approve` | The person sees the action and can decline | A pending project command shows its folder and the choice to allow once or decline. |
| `review` | Inspect exact changes before accepting them | A file comparison marks additions, deletions and a comment on the changed line. |
| `restore` | Check consequences before going back | The restore preview lists affected work and what cannot be recovered. |

Reuse `overview` for Home, README and the primary software-center image. Use the other four below it and in the press folder. Put the 800 and 1600 px web derivatives behind responsive sources with an `img` fallback.[97] Set dimensions, prioritize only the first image, defer the others and provide the right text alternative for each use.[98] A caption can describe the task while nearby text explains details. Do not use screenshots as the only instructions.

**Twenty-second recording:** 0–4 s show two sessions working; 4–8 s open the request; 8–12 s inspect and answer once; 12–16 s inspect the resulting diff; 16–20 s open the recovery preview. Show real transitions. Do not imply a pending command finished immediately if it did not. Provide a poster, click-to-play controls, a silent WebM, optional MP4 fallback and a descriptive transcript. Add captions for meaningful audio. Video-only guidance calls for a descriptive transcript or audio description.[46] No autoplay or animated GIF.

**Other delivery surfaces:**

- **While the version is held:** name, approved sentence and GitHub link, not a speculative product render (Q1562). Reuse the square mark for browser tabs. An SVG and tiny PNG/ICO fallbacks are suggestions, not new identity designs.[30]
- **Social preview:** compose a 1200×630 PNG from the mark, name, real screenshot and “Run Claude, Codex and Antigravity on Linux, and stay in charge.” This size is a proposed crop. Generate server-visible Open Graph title, URL, type, image, description, dimensions and image alt text from the release manifest.[29] Keep the visible site headline live text.
- **Docs:** A436–A461 itemize optional light/dark pairs for 13 tasks. Reuse crops first. A462–A468 are generated reference and search outputs. One source of truth for each command, setting and error. Require a working no-script path, stable help anchors, and redirects for renamed topics. Use no external search service (Q1542–Q1551).
- **Press and launch:** one stable icon in SVG and high-res PNG, real release screenshots, short and paragraph descriptions, captions, version and usage notes. Derive README, launch text, release notes, download records and package links from the same release. No posts have been made.
- **Not needed:** no portraits, bots, mascot, agent-logo pack, distro badge wall, separate icons for every language, custom cursor pack, onboarding art, stock photos, desktop wallpaper, loading movie, splash screen or celebratory animation. No platform-specific Windows or macOS app icons. Avoid a second decorative icon system (Q332, Q725, Q828, Q829, Q1015, Q1118).

## 6. Acceptance before release

1. Verify every generated file has a source, supported channel and build ID. Fail on missing references, duplicate destinations with different bytes, remote dependencies, sensitive metadata or absent notices.
2. Compare the four original symbols at tiny sizes and on opposite panel backgrounds. Test stable and Nightly together in launchers, window switchers, notifications and trays. Confirm no active session is hidden when the tray is absent.
3. Capture the 21 proposed UI baseline families in light and dark at 480, 1000 and 1440 CSS pixels. That gives 126 base comparisons before extra states. Add high contrast, 200% zoom, reduced motion and widths on both sides of breakpoints. These are test images, not press images (Q957, Q960).
4. Check every screenshot at actual display size. Reject clipped controls, fake capability claims, real names, private paths, missing glyphs and stale version numbers. Inspect alternate text and the demo transcript with the media hidden.
5. Check transfer size with no image downloads, scripts disabled and no cached files. Keep the website under Q1540’s 200 KB limit; defer search and video. Verify the app’s Q247 download and Q1117 startup budgets separately. Publish a matching manifest only after install and upgrade checks pass.

**Bottom line:** start with the two launcher designs. The tray pair is next. Everything else should prove how the app works, so it comes from code, licensed libraries, or the running app.

## Sources

[11] https://www.electronjs.org/docs/latest/api/tray — Electron: tray
[21] https://specifications.freedesktop.org/icon-theme/latest — freedesktop.org: icon theme
[23] https://www.freedesktop.org/software/appstream/docs/sect-Metadata-Application.html — AppStream: desktop apps
[24] https://docs.appimage.org/reference/appdir.html — AppImage: build an AppDir
[25] https://lucide.dev/guide/packages/lucide-react — Lucide: icons
[26] https://github.com/rsms/inter — Inter: upstream
[27] https://www.jetbrains.com/lp/mono — JetBrains Mono: upstream
[28] https://www.w3.org/TR/WCAG22 — W3C: WCAG 2.2
[29] https://ogp.me — Open Graph protocol
[30] https://developer.mozilla.org/en-US/docs/Glossary/Favicon — MDN: favicons
[38] https://www.electronjs.org/docs/latest/api/native-image — Electron: Linux icon formats
[39] https://www.freedesktop.org/software/appstream/docs/chap-Metadata.html — AppStream: shared metadata tags
[40] https://specifications.freedesktop.org/desktop-entry/latest/extra-actions.html — freedesktop.org: application actions
[45] https://lucide.dev/license — Lucide: license
[46] https://www.w3.org/WAI/media/av/transcripts — W3C: descriptive transcripts
[60] https://registry.npmjs.org/lucide-react/latest — Lucide React: release metadata
[61] https://raw.githubusercontent.com/storytold/vectorcraft/v0.27.0/README.md — VectorCraft 0.27.0: README
[67] https://www.electronjs.org/docs/latest/api/notification — Electron: notifications
[78] https://registry.npmjs.org/lucide-react/-/lucide-react-1.96.0.tgz — Lucide React 1.96.0: package file index
[92] https://developer.gnome.org/hig/guidelines/app-icons.html — GNOME: application icon guidance
[95] https://shiki.style/themes — Shiki: bundled themes
[96] https://katex.org/docs/browser.html — KaTeX: browser fonts
[97] https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture — MDN: picture element
[98] https://www.w3.org/WAI/tutorials/images/decision-tree — W3C: alt text decision tree
[99] https://specifications.freedesktop.org/desktop-entry/latest/recognized-keys.html — Freedesktop: desktop entry keys
[100] https://specifications.freedesktop.org/notification-spec/latest/icons-and-images.html — Freedesktop: notifications and icons
[101] https://registry.npmjs.org/@shikijs%2fthemes/latest — Shiki themes: npm metadata
[102] https://registry.npmjs.org/katex/latest — KaTeX: npm metadata
[103] https://registry.npmjs.org/@shikijs/themes/-/themes-4.8.2.tgz — @shikijs/themes 4.8.2 package entries
[104] https://registry.npmjs.org/katex/-/katex-0.19.2.tgz — katex 0.19.2 package entries
