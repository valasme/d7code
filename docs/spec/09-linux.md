# Linux

Linux is the only platform, and Arch with KDE, Hyprland and GNOME is where it is tried first.

## Desktops

| # | Topic | Rule |
|---|---|---|
| Q59 | Tested systems | Ubuntu, Debian, Fedora, Arch. GNOME, KDE, Sway, Hyprland. Wayland first, X11 too. Intel/AMD and ARM |
| Q246 | Oldest supported systems | Ubuntu 24.04, Debian 13, the two newest Fedora versions, current Arch |
| Q909 | KDE Plasma | Everything works: tray, notification buttons, shortcuts, window buttons on your chosen side |
| Q910 | GNOME | Everything except the tray, unless you have the extension |
| Q911 | Hyprland and Sway | Our bar hides the window buttons, because your window manager does that job |
| Q912 | System-wide shortcut on Sway | Bind `d7code --toggle` yourself, with an example in the docs |
| Q913 | Cosmic, XFCE, Cinnamon, LXQt, Budgie | Should work, but not tested before each release |
| Q914 | X11 | Fully supported, and `--x11` forces it |
| Q915 | NVIDIA cards | Tested, with safe mode as the way out |
| Q916 | Monitors with different scaling | Sharp on both when you move the window |
| Q917 | Typing Chinese, Japanese and Korean | Works with fcitx5 and ibus |
| Q918 | Touchpads and touchscreens | Smooth scrolling and pinch to zoom |
| Q919 | File managers | Right-click a folder, "Open in d7code", in Dolphin and Nautilus |
| Q920 | App launcher | Right-click the icon for "New session" |
| Q921 | Fixed systems such as Silverblue and Bazzite | Use the AppImage |
| Q520 | Daily system | Arch Linux with KDE, Hyprland and GNOME. Built and tried there first |
| Q595 | Hyprland and GNOME | Checked by you each stage, along with KDE |
| Q161 | GNOME without a tray | A notification says agents are still running. Relaunching reopens the window |
| Q162 | Keep awake, start at login | Both optional, off by default |
| Q164 | Graphics problems | `d7code --safe-mode`, offered after a graphics crash |
| Q159 | System-wide shortcut | Where the desktop allows, otherwise `d7code --toggle` |
| Q616 | Hyprland without a tray | Same as GNOME: a notification, and relaunching reopens the window |
| Q614 | Screen scaling | Tested at 100%, 125%, 150% and 200% |
| Q746 | Unusual Linux types (Alpine and others without glibc) | Not supported, and the download page says so |
| Q740 | Home folder on a network drive | Warn, because the database can be damaged there |
| Q741 | No standard runtime folder on the system | Use a private one in d7code's own folder |
| Q747 | Reinstalling after "Delete all data" | Starts completely fresh |

## Setup check

| # | Topic | Rule |
|---|---|---|
| Q846 | Where it all lives | One "Setup check" page with a green tick or a fix button per item, open any time |
| Q852 | No git | Nothing works without it, so show the install command for your distribution |
| Q854 | No Node, Python or npm | Not needed by d7code itself |
| Q856 | No internet on first start | Everything except agents works, and it says so |
| Q857 | No notifications, tray or screenshots on this desktop | The setup check names the package to install for your desktop |
| Q988 | `d7code doctor`, the setup check and the Agents page | One checker behind all three, so they never disagree |

## Packages and updates

| # | Topic | Rule |
|---|---|---|
| Q60 | Packages | AppImage, deb, rpm, Arch user repository ([ADR 5](../adr/0005-no-flatpak-or-snap-at-first.md)) |
| Q571 | Packages before stage 4 | Arch, AppImage and deb from stage 1. rpm and the package sources in stage 4 |
| Q78 | Ubuntu | Recommend the deb. The AppImage warns when its window protection is off |
| Q79 | Package updates | Our own package source for deb and rpm. Arch uses its user repository. The AppImage updates itself |
| Q964 | Arch packages | `d7code-bin` and `d7code-nightly-bin`, updated automatically |
| Q965 | Package source for deb and rpm | Cloudflare R2, at packages.used7code.com |
| Q967 | One-line install | `curl -fsSL https://used7code.com/install.sh \| sh`, which picks the right package |
| Q468 | How you're told | A small note in the sidebar, never a pop-up |
| Q469 | Release notes | Shown once after updating |
| Q470 | deb and rpm users | Told to update through their system |
| Q249 | Uninstalling | Leaves the user's data. The app has "Delete all data" |
| Q247 | Download size | Under 150 MB |
| Q567 | A dangerous bug in a release | The update check can show a short warning |

## Places on disk

| # | Topic | Rule |
|---|---|---|
| Q699 | Settings | `~/.config/d7code/settings.json` |
| Q700 | Database | `~/.local/share/d7code/d7code.db` |
| Q701 | Large output and images | `~/.local/share/d7code/files/` |
| Q702 | Worktrees | `~/.local/share/d7code/worktrees/<project>/<session>/` |
| Q703 | Backups | `~/.local/share/d7code/backups/` |
| Q704 | Logs | `~/.local/state/d7code/logs/` |
| Q705 | Socket | `$XDG_RUNTIME_DIR/d7code/engine.sock` |
| Q706 | Nightly | The same places, under `d7code-nightly` |

## The `d7code` command

| # | Topic | Rule |
|---|---|---|
| Q61 | Command line | `d7code .` and `d7code://` links |
| Q691 | `d7code` and `d7code .` | Open the app, or the current folder as a project |
| Q692 | `d7code new "message"` | Start a session. Options for agent, and for mode (Ask, Accept edits or Plan) |
| Q693 | `d7code list` and `d7code status` | Show sessions. `--json` for scripts |
| Q694 | `d7code open <session>` | Show that session |
| Q695 | `d7code stop <session>` | Stop its agent |
| Q696 | `d7code doctor` | Check agents, git, desktop features and versions, and print what's wrong |
| Q697 | `d7code export` | Save everything to one file |
| Q698 | `--toggle`, `--safe-mode`, `--version`, `--help` | As named |
| Q986 | `d7code status` when nothing is running | Says so without starting the engine. `list` and `new` start it |
| Q174 | `d7code://` links | Can fill in a message but never send or run anything |
| Q810 | Waybar and other bars | `d7code status --json --follow` streams the counts, with a ready example |
| Q811 | Hyprland | Example window rules in the docs |

## Limits and trouble

| # | Topic | Rule |
|---|---|---|
| Q165 | Runaway commands | Limit each session's memory so one can't freeze the computer |
| Q325 | Too many files to watch | Check on demand instead, and show how to raise the Linux limit |
| Q341 | Disk full | Pause agents before anything is lost, and say what to free up |
| Q537 | Logging out of Linux | Stops everything, like a crash. Warn first where the desktop allows it |
| Q870 | You start five sessions and go to bed | Offer to keep the computer awake until they finish |
| Q871 | Battery drops below 10% | Start no new turns, and tell you |
| Q872 | You're offline on a train | Reading, reviewing, committing and searching all work |
