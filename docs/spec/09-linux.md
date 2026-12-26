# Linux

Linux is the only platform, and Arch with KDE, Hyprland and GNOME is where it is tried first.

## Desktops

| # | Topic | Rule |
|---|---|---|
| Q59 | Target matrix | Ubuntu, Debian, Fedora and Arch. GNOME, KDE, Sway and Hyprland. Wayland first, X11 where available. Separate x86_64 and arm64 results per package. Only claim tested rows |
| Q246 | Oldest supported systems | Ubuntu 24.04, Debian 13, the two newest Fedora versions, current Arch |
| Q909 | KDE Plasma | Test tray, notifications, shortcuts, scaling and window controls on the actual Plasma version. Provide in-app alternatives when unavailable |
| Q910 | GNOME | Detect tray extensions and portals. Support a tray-less return path under Q161 and check each optional feature separately |
| Q911 | Hyprland and Sway | Follow desktop settings and allow restoring window controls. Do not assume compositor capabilities from its name |
| Q912 | System-wide shortcut on Sway | Bind `d7code --toggle` yourself, with an example in the docs |
| Q913 | Cosmic, XFCE, Cinnamon, LXQt, Budgie | Should work, but not tested before each release |
| Q914 | X11 | Test supported X11 combinations. `--x11` requests the backend, never relaxes protection |
| Q915 | NVIDIA cards | NVIDIA is a test target. Offer safe graphics mode without disabling isolation |
| Q916 | Monitors with different scaling | Sharp on both when you move the window |
| Q917 | Typing Chinese, Japanese and Korean | Works with fcitx5 and ibus |
| Q918 | Touchpads and touchscreens | Smooth scrolling and pinch to zoom |
| Q919 | File managers | Offer a separately tested action for supported file managers and the ordinary folder picker everywhere |
| Q920 | App launcher | A New session desktop action where supported. Match channel icon stem, desktop ID, application identity and AppStream launchable. Verify through [asset checks](../review/assets.md) |
| Q921 | Fixed systems such as Silverblue and Bazzite | Offer only an independently verified package on immutable systems. Never recommend disabling protection |
| Q520 | Daily system | Arch Linux with KDE, Hyprland and GNOME. Built and tried there first |
| Q595 | Hyprland and GNOME | Checked by you each stage, along with KDE |
| Q161 | GNOME without a tray | If possible notify on close. With neither tray nor notification, explain remaining work and relaunch before closing. Provide Quit and status independently |
| Q162 | Keep awake, start at login | Both optional, off by default |
| Q164 | Graphics problems | `d7code --safe-mode`, offered after a graphics crash |
| Q159 | System-wide shortcut | Where the desktop allows, otherwise `d7code --toggle` |
| Q616 | No tray on other desktops | Use the same recovery path as Q161 |
| Q614 | Screen scaling | Tested at 100%, 125%, 150% and 200% |
| Q746 | Unusual Linux types (Alpine and others without glibc) | Not supported, and the download page says so |
| Q740 | Home folder on a network drive | Require a local live database and private runtime. Offer a local override before opening a network home. If none is safe, refuse writes |
| Q741 | No standard runtime folder on the system | Choose an owner-only, verified local runtime directory with per-login cleanup. Never use shared or synchronized paths. Refuse startup if unavailable |
| Q747 | Delete all data | Require explicit scope, ownership, rescue and stopped jobs. Do not remove external projects, installed agents, shared files or another channel. Report all retained, unavailable and failed removals |

## Setup check

| # | Topic | Rule |
|---|---|---|
| Q846 | Where it all lives | One "Setup check" page with a green tick or a fix button per item, open any time |
| Q852 | No git | Offer install instructions. Disable project mutations and agent work, keep setup, help, history and local recovery available |
| Q854 | No Node, Python or npm | Not needed by d7code itself |
| Q856 | No internet on first start | Allow locally available inspection, search and history. Label missing prerequisites, login, remote queries, downloads, sync and provider requests separately |
| Q857 | No notifications, tray or screenshots on this desktop | Report actual missing capabilities and a tested fallback, not an assumed package name |
| Q988 | `d7code doctor`, the setup check and the Agents page | One checker behind all three, so they never disagree |

## Packages and updates

| # | Topic | Rule |
|---|---|---|
| Q60 | Packages | AppImage, deb, rpm, Arch user repository ([ADR 5](../adr/0005-no-flatpak-or-snap-at-first.md)) |
| Q571 | Packages before stage 4 | Stages 1–3 test private Arch, AppImage and deb builds. Add rpm and repository rehearsals in stage 4. No public packages during the version hold |
| Q78 | Ubuntu | Prefer the verified deb. Refuse active use when sandbox protection is missing. Never offer `--no-sandbox` as a fix |
| Q79 | Package updates | After owner release authorization use signed package sources for deb/rpm, reviewed Arch recipes and authenticated AppImage updates. Never update running jobs or overwrite a signed artifact |
| Q964 | Arch packages | Prepare distinct `d7code-bin` and `d7code-nightly-bin` recipes. Publish only under Q1524 after review and verified matching artifacts |
| Q965 | Package source for deb and rpm | Cloudflare R2, at packages.used7code.com |
| Q967 | Installation | Lead with verified native packages. If a helper is offered, download the exact version, verify before running and review the plan. Never pipe a network response into a shell |
| Q468 | How you're told | A small note in the sidebar, never a pop-up |
| Q469 | Release notes | Shown once after updating |
| Q470 | deb and rpm users | Told to update through their system |
| Q249 | Uninstalling | Leaves the user's data. The app has "Delete all data" |
| Q247 | Download size | Measure compressed size per signed artifact and architecture. Target under 150 MB. Report actual size and any owner-reviewed exception |
| Q567 | A dangerous bug in a release | Signed advisory with affected build IDs, offline instructions, safe remediation and explicit restart. Never replace a published version silently |

## Places on disk

| # | Topic | Rule |
|---|---|---|
| Q699 | Settings | `$XDG_CONFIG_HOME/d7code/settings.json`, default `~/.config/d7code/settings.json`. Ignore invalid relative XDG paths |
| Q700 | Database | `$XDG_DATA_HOME/d7code/d7code.db`, default `~/.local/share/d7code/d7code.db`, subject to Q740 |
| Q701 | Large output and images | `files/` and `recovery/` under the local data root. Private object store outside worktrees |
| Q702 | Worktrees | `worktrees/<project>/<session>/` under the data root unless an approved private location is selected |
| Q703 | Backups | `backups/` under the data root by default. A separate verified volume is recommended |
| Q704 | Logs | `$XDG_STATE_HOME/d7code/logs/`, default `~/.local/state/d7code/logs/` |
| Q705 | Socket | `$XDG_RUNTIME_DIR/d7code/engine.sock`, owner-only runtime directory, separate approval channel. Q741 governs fallback |
| Q706 | Nightly | The same places, under `d7code-nightly` |

## The `d7code` command

| # | Topic | Rule |
|---|---|---|
| Q61 | Command line | `d7code .` and `d7code://` links |
| Q691 | `d7code` and `d7code .` | Open the app, or the current folder as a project |
| Q692 | `d7code new "message"` | Open a draft with supported agent and requested Ask, Accept edits or Plan. Confirm in the UI before starting. Warn that shell arguments may be visible; support private local entry |
| Q693 | `d7code list` and `d7code status` | Return minimal, non-sensitive status. `list` discloses no messages or private titles. Versioned JSON and explicit offline state |
| Q694 | `d7code open <session>` | Show that session |
| Q695 | `d7code stop <session>` | Request a focused Stop confirmation from the owner window. Never stop jobs directly from an unauthenticated invocation |
| Q696 | `d7code doctor` | Local, read-only checks for prerequisites, versions, storage, sandbox and desktop features. No project scripts, personal data or automatic submissions |
| Q697 | `d7code export` | Open the scoped export preview in the app. Nothing is written before selection and consent |
| Q698 | `--toggle`, `--safe-mode`, `--version`, `--help` | As named |
| Q986 | Startup effects | Help, version, doctor, list and status never launch the engine. New, open, toggle, export and stop request a trusted UI. Distinguish no jobs, no engine and unreachable engine |
| Q174 | `d7code://` links | Can fill in a message but never send or run anything |
| Q810 | Waybar and other bars | `d7code status --json --follow` streams the counts, with a ready example |
| Q811 | Hyprland | Example window rules in the docs |

## Limits and trouble

| # | Topic | Rule |
|---|---|---|
| Q165 | Runaway commands | Bound aggregate admission and track per-job resource use under Q1145. Expose unavailable controls; never promise an OS limit without verification |
| Q325 | Too many files to watch | Check on demand instead, and show how to raise the Linux limit |
| Q341 | Disk full | Monitor state, project and backup volumes. On pressure stop admissions. On write failure show unsaved work, bound emergency buffering and block risky actions until reconciled. Never claim an unconfirmed pause |
| Q537 | Logging out of Linux | Stops everything, like a crash. Warn first where the desktop allows it |
| Q870 | You start five sessions and go to bed | Offer to keep the computer awake until they finish |
| Q871 | Battery drops below 10% | Start no new turns, and tell you |
| Q872 | You're offline on a train | Local reads, indexed search and review remain available. Local commits require trusted hooks and available signing. No remote action is queued silently |

## CLI results

Exit 0 means the documented read completed or a UI request was accepted, not that an agent ran. Use 2 for invalid input, 3 for absent engine, 4 for unreachable or incompatible engine, 5 for refused operations and 1 for other failures. Status while idle reports zero jobs with exit 0 only when a live engine confirms it. JSON includes schema version, engine status, timestamp and counts or a reason code. Follow emits one such record per change. No secrets, message bodies or sensitive paths. Deep links only navigate or prepare reviewed drafts. Never auto-claim the stable handler on Nightly install.
