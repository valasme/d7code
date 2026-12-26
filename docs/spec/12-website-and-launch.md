# Website, docs and launch

1.0 is a full product: the app, its packages, the website and the docs arrive together.

## What 1.0 means

| # | Topic | Rule |
|---|---|---|
| Q1519* | Features left out of 1.0 | They stay there. 1.0 is complete without them, and they follow as 1.1, 1.2 and so on |
| Q1520* | What 1.0 includes | The desktop app with all three agents, packages for Arch, Ubuntu, Debian, Fedora and an AppImage, the one-line install, updates, the website, the docs and the changelog |
| Q1521* | Proof that it's complete | Three people who have never seen d7code get from the website to a first agent reply without help |
| Q1522* | Public announcement | Announce at 1.0 |
| Q1523* | Between stage 3 and 1.0 | An open beta on GitHub, not advertised |
| Q1524* | Version numbers | 0.1 to 0.4 for stages 1 to 4, then 1.0. After that 1.1 for features and 1.1.1 for fixes |
| Q1525* | The last two weeks before 1.0 | Only fixes |

## The website

| # | Topic | Rule |
|---|---|---|
| Q1526* | Pages | Home, Download, Docs, Changelog, Privacy |
| Q1527* | Look | Your theme: square, quiet, light or dark like your system |
| Q1528* | Top of Home | The name, one sentence, the install command with Copy, and one real screenshot |
| Q1529* | The sentence | "Run Claude, Codex and Antigravity on Linux, and stay in charge." |
| Q1530* | Below it | Four short parts with a picture each: work in parallel, approve, review, go back |
| Q1531* | Bottom of Home | Free, MIT, no account, no tracking, and the link to GitHub |
| Q1532* | Never on it | Testimonials, counters, pop-ups, a newsletter, a cookie banner |
| Q1533* | Screenshots | Made automatically by our tests with the fake AI, in light and dark, so they always match the latest release |
| Q1534* | Moving pictures | One 20-second recording that plays only when clicked |
| Q1535* | Download page | Tabs for Arch, Ubuntu and Debian, Fedora, and Other. The command first, the files below it |
| Q1536* | Also on that page | What your computer needs, checksums, nightly, older versions, and how to uninstall |
| Q1537* | Changelog | Written for people: New, Better, Fixed. The app shows the same text after an update |
| Q1538* | Privacy page | What d7code and the website contact, and that GitHub and Cloudflare see your address when you visit or download |
| Q1539* | Link previews | The name, the sentence and a screenshot |
| Q1540* | Speed | Under 200 KB without pictures, and it works without JavaScript |
| Q1541* | Accessibility | The same promise as the app: WCAG AA |
| Q514 | Comparing with rivals | Not on the website |

## The docs

| # | Topic | Rule |
|---|---|---|
| Q1542* | Built with | Starlight, the docs tool made for Astro. Search runs in your browser, without an outside service |
| Q1543* | Order | Start here, Everyday use, Agents, Projects and git, Safety, Customising, Linux, Reference, Problems, Contributing |
| Q1544* | First page | "Your first session in five minutes" |
| Q1545* | Reference: shortcuts, settings, `d7code.json`, the `d7code` command, error messages | Made from the code, so they can't go out of date |
| Q1546* | Every page | One task, short, with a picture only when it helps |
| Q1547* | From the app to the docs | Every error message links to its own page |
| Q1548* | For AI agents | Every page also as plain Markdown, plus an `llms.txt` list |
| Q1549* | Which version | The latest stable. Nightly-only features are marked |
| Q1550* | Mistakes | "Edit this page" opens it on GitHub |
| Q1551* | Checked automatically | Broken links, and that every command and setting mentioned really exists |
| Q184 | Docs | Written in the repo, published to the website |

## The install script

| # | Topic | Rule |
|---|---|---|
| Q1552* | What it does | Finds your system, shows what it will do, asks, then installs |
| Q1553* | Arch | Uses yay or paru. Without them, it shows the commands for the AUR |
| Q1554* | Your password | Only asked by `sudo`, only for the package steps |
| Q1555* | Options | `--nightly`, `--appimage`, `--uninstall`, and `--yes` to skip the question |
| Q1556* | Testing | On every supported system, on every change |
| Q1557* | Software centres | Name, icon, description and screenshots show up in KDE Discover and GNOME Software |

## Hosting and domain

| # | Topic | Rule |
|---|---|---|
| Q966 | Website and docs | A static Astro site on GitHub Pages, at used7code.com |
| Q1558* | Website code | `apps/website`, in the same repo |
| Q1559* | Going online | Docs fixes at once. Download page and changelog with each release |
| Q1560* | The domain | used7code.com, with `www` leading to it. Its DNS must be at Cloudflare, because our package source needs that |
| Q1561* | If the domain ever runs out | The app keeps working, because it checks GitHub for updates. The website and the deb and rpm source stop. So renewal is automatic |
| Q1562* | Until stage 4 | One plain page with the name, the sentence and a link to GitHub |
| Q1563* | Old packages on our source | The last five stable and five nightly versions, which fits in the 10 GB Cloudflare gives for free. Older ones stay on GitHub |
| Q1564* | Counting visitors | No. GitHub already shows download numbers |

## Launch

| # | Topic | Rule |
|---|---|---|
| Q1565* | Announcing | Texts are prepared for GitHub, Hacker News and Reddit. You decide where to post, and you post |
| Q1566* | First two weeks after 1.0 | Only fixes |
| Q1567* | Bug reports | The form asks for the output of `d7code doctor` |
| Q1568* | README at 1.0 | The same sentence, screenshot and install command as the website |
| Q1569* | Icon, screenshots and description for articles | One folder in the repo |
